export type InquiryPayload = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  interest: string;
  projectType?: string;
  timeline?: string;
  budget?: string;
  message: string;
  source?: "contact" | "consultation";
};

export function isMailConfigured() {
  return false;
}

export async function sendInquiryEmail(_data: InquiryPayload) {
  throw new Error("SMTP is not configured.");
}
