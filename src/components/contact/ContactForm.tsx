"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";

const INTEREST_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  ...SERVICES.map((s) => s.title),
  "General Corporate Enquiry",
  "Investor Relations / Compliance",
  "Careers & Recruitment",
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  interest?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialInterest = searchParams.get("interest") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [interest, setInterest] = useState(
    INTEREST_OPTIONS.includes(initialInterest) ? initialInterest : ""
  );
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverNote, setServerNote] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (initialInterest && INTEREST_OPTIONS.includes(initialInterest)) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid business email address.";
    }
    if (phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!interest) next.interest = "Please select a service or product.";
    if (message.trim().length < 10) {
      next.message = "Please share a short project description (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setErrorMessage("");

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          companyName: companyName.trim(),
          interest,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setErrorMessage(data.error || "Unable to process your enquiry right now.");
        setStatus("error");
        return;
      }

      setServerNote(data.message);
      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setInterest("");
      setMessage("");
    } catch {
      setErrorMessage("A network error occurred. Please email addsoft@addsofttech.com directly.");
      setStatus("error");
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-card sm:p-10">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-navy">Send an Enquiry</h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Tell us about your project, product interest, or RFP requirement.
        </p>
      </div>

      {/* Honest delivery mode notice */}
      <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-blue-100 bg-electric-50/70 px-4 py-3 text-xs leading-relaxed text-navy/80">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />
        <span>
          <strong>Integration Ready:</strong> This form validates submissions through{" "}
          <code className="font-mono text-[11px]">/api/contact</code>. Live email/CRM dispatch requires configuring SMTP or a CRM webhook in environment variables; until configured, submissions are validated and logged server-side without sending an external email.
        </span>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold">Enquiry Payload Validated</p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800">{serverNote}</p>
          </div>
        </div>
      )}

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold text-navy">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              className="w-full rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-navy">
              Work Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              className="w-full rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-navy">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              aria-invalid={Boolean(errors.phone)}
              className="w-full rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="mb-1.5 block text-xs font-semibold text-navy">
              Company / Organization
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Organization name"
              className="w-full rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="interest" className="mb-1.5 block text-xs font-semibold text-navy">
            Interested Service / Product <span className="text-red-500">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            className="w-full rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
          >
            <option value="">Select a solution...</option>
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p className="mt-1 text-xs text-red-600">{errors.interest}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-navy">
            Message / Requirement Details <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your deployment timeline, quantities, integration needs, or questions..."
            aria-invalid={Boolean(errors.message)}
            className="w-full resize-y rounded-xl border border-slate-200 bg-cloud/40 px-4 py-3 text-sm text-navy placeholder:text-slate-400 focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Enquiry
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
