import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .refine(
      (val) => !val || /^[+\d\s\-()]{7,20}$/.test(val),
      "Please enter a valid phone number."
    ),
  companyName: z.string().trim().max(160).optional(),
  interest: z.string().trim().min(2, "Please select an interested service or product.").max(160),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CRM_WEBHOOK_URL;

    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          source: "addsoft-website",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!forwardRes.ok) {
        return NextResponse.json(
          {
            error:
              "We validated your enquiry, but the configured CRM endpoint returned an error. Please email addsoft@addsofttech.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        message: "Thank you. Your enquiry has been forwarded to our team.",
      });
    }

    // Honest integration-ready fallback: do not claim an email was sent without SMTP/CRM configured.
    console.info("[ADDsoft Contact API — Integration Ready]", {
      interest: parsed.data.interest,
      hasEmail: Boolean(parsed.data.email),
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      delivered: false,
      message:
        "Your enquiry passed server validation. Because SMTP/CRM_WEBHOOK_URL is not yet configured in this environment, no external email was sent. For immediate assistance, please email addsoft@addsofttech.com or call 18008891980.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
