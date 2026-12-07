"use server";

import { verifyTurnstile } from "@/lib/turnstile";
import { sendMail } from "@/lib/email/send-mail";
import { demoRequestTemplate } from "@/lib/email/templates/demo-request";
import type { DemoFormState } from "./send-demo-email";

// Demo requests from locator.ae/free-demo, the page behind the GITEX GLOBAL
// 2026 QR code. Same form as /get-a-free-demo; only the inbox, subject and
// email heading differ, so event leads are easy to find and count.
const GITEX_DEMO_RECIPIENT = "info@locator.ae";

export async function sendGitexDemoEmail(
  _prevState: DemoFormState,
  formData: FormData
): Promise<DemoFormState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const date = formData.get("date")?.toString().trim();
  const time = formData.get("time")?.toString().trim();

  if (!name || !email) {
    return { success: false, error: "Name and email are required." };
  }
  if (!date || !time) {
    return { success: false, error: "Please pick a date and time first." };
  }

  const verification = await verifyTurnstile(formData, "gitex_demo");
  if (!verification.success) return verification;

  try {
    await sendMail({
      // GITEX_DEMO_RECIPIENT_EMAIL can redirect these while testing locally.
      to: process.env.GITEX_DEMO_RECIPIENT_EMAIL?.trim() || GITEX_DEMO_RECIPIENT,
      replyTo: email,
      subject: `GITEX GLOBAL 2026 Demo Request from ${name}`,
      fromName: "GITEX GLOBAL 2026 Demo Requests",
      html: demoRequestTemplate({
        heading: "GITEX GLOBAL 2026 Demo Request",
        source: "GITEX GLOBAL 2026 QR code (locator.ae/free-demo)",
        name,
        email,
        phone: formData.get("phone")?.toString(),
        company: formData.get("company")?.toString(),
        vehicles: formData.get("vehicles")?.toString(),
        message: formData.get("message")?.toString(),
        date,
        time,
        timezone: formData.get("timezone")?.toString() || "GMT+04:00",
      }),
    });
    return { success: true, bookedDate: date, bookedTime: time };
  } catch (err) {
    console.error("sendGitexDemoEmail failed:", err);
    return { success: false, error: "Something went wrong. Please try again." };
  }
}
