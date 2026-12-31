"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done">("idle");

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        if (!email.includes("@")) return;
        setStatus("done");
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Work email"
        className="h-11 flex-1 rounded-md border border-line bg-bg px-3 text-sm text-ink outline-none focus:border-brand"
      />
      <Button type="submit" disabled={status === "done"}>
        {status === "done" ? "Saved locally" : "Stay informed"}
      </Button>
      <p className="sr-only" role="status">
        {status === "done"
          ? "Email captured locally. Connect a newsletter provider before launch."
          : ""}
      </p>
    </form>
  );
}
