"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";

const INTEREST_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  ...SERVICES.map((s) => s.title),
  "General Corporate Enquiry",
  "Investor Relations",
  "Careers",
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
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
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (initialInterest && INTEREST_OPTIONS.includes(initialInterest)) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!interest) next.interest = "Please choose a topic.";
    if (message.trim().length < 10) next.message = "Please add a brief note (10+ characters).";
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setFeedback("");
    if (Object.keys(errs).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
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
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setFeedback(data.error || "Could not submit your enquiry.");
        setStatus("error");
        return;
      }
      setFeedback(data.message);
      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setCompanyName("");
      setInterest("");
      setMessage("");
    } catch {
      setFeedback("Network error. Please reach us at addsoft@addsofttech.com.");
      setStatus("error");
    }
  };

  const inputClass =
    "w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-steel focus:border-charcoal focus:outline-none transition-colors rounded-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="label-mono block text-steel">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="label-mono block text-steel">
            Work Email *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="label-mono block text-steel">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={inputClass}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="companyName" className="label-mono block text-steel">
            Organization
          </label>
          <input
            id="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or institution"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="label-mono block text-steel">
          Area of Interest *
        </label>
        <select
          id="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={inputClass}
        >
          <option value="">Select a product or capability</option>
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.interest && <p className="mt-1.5 text-xs text-red-700">{errors.interest}</p>}
      </div>

      <div>
        <label htmlFor="message" className="label-mono block text-steel">
          Project Brief *
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your requirements, timelines, or deployment environment."
          className={`${inputClass} resize-y`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>}
      </div>

      {status === "success" && (
        <div role="status" className="border-l-2 border-charcoal bg-white/70 px-5 py-4 text-xs leading-relaxed text-charcoal">
          {feedback}
        </div>
      )}

      {status === "error" && feedback && (
        <div role="alert" className="border-l-2 border-red-700 bg-red-50/60 px-5 py-4 text-xs text-red-800">
          {feedback}
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-3 border border-charcoal bg-charcoal px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-warm transition-colors hover:bg-transparent hover:text-charcoal disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
          Direct desk: addsoft@addsofttech.com
        </p>
      </div>
    </form>
  );
}
