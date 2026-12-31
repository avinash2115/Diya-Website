import { NextResponse } from "next/server";
import { z } from "zod";
import { isMailConfigured, sendInquiryEmail } from "@/lib/mail";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  interest: z.string().trim().min(2).max(80),
  projectType: z.string().trim().max(80).optional().or(z.literal("")),
  timeline: z.string().trim().max(80).optional().or(z.literal("")),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(12).max(4000),
  source: z.enum(["contact", "consultation"]).optional(),
});

const windowMs = 10 * 60 * 1000;
const maxRequests = 8;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maxRequests) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many inquiries from this network. Please try again later." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the form fields and try again." },
      { status: 422 },
    );
  }

  if (process.env.INQUIRY_WEBHOOK_URL) {
    try {
      await fetch(process.env.INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          receivedAt: new Date().toISOString(),
        }),
      });
    } catch {
      return NextResponse.json(
        { message: "The inquiry could not be delivered. Please email us directly." },
        { status: 502 },
      );
    }
  }

  if (isMailConfigured()) {
    try {
      await sendInquiryEmail(parsed.data);
    } catch {
      return NextResponse.json(
        { message: "The inquiry could not be emailed. Please email us directly." },
        { status: 502 },
      );
    }
  } else if (!process.env.INQUIRY_WEBHOOK_URL) {
    console.info("[inquiry]", {
      ...parsed.data,
      receivedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({
    message: "Thank you. Your inquiry was sent to the Diya Softac team. We will reply soon.",
  });
}
