"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { site } from "@/lib/site";

const serviceOptions = [
  "Computer / Laptop Repair",
  "CCTV Installation or Repair",
  "Printer Service or Refill",
  "Wi-Fi / Networking Setup",
  "Annual Maintenance (AMC)",
  "Other",
];

const initialForm = { name: "", phone: "", service: serviceOptions[0], message: "" };

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: "" }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Enter a valid 10-digit phone number.";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    setSendError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          service: form.service,
          message: form.message.trim(),
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) {
        setSendError(result.error || "Could not send your request. Please call us instead.");
        return;
      }
      setSubmitted({ name: form.name.trim(), service: form.service });
      setForm(initialForm);
    } catch {
      setSendError("Could not send your request. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-navy-mist/60 py-16 sm:py-24">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-brand">Book a Service</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Tell us what needs fixing
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Fill this short form. We will confirm your slot and give a time for the visit.
          </p>
        </div>

        <div id="contact" className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <div className="rounded-[2rem] bg-white p-5 shadow-[0_24px_70px_rgba(8,28,61,0.1)] ring-1 ring-navy/5 sm:p-9">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-navy">Thank you, {submitted.name}!</h3>
                <p className="mt-3 max-w-md text-slate-600">
                  Your request for <span className="font-semibold text-navy">{submitted.service}</span> has
                  been sent to our team. We will call you soon to confirm the time.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-6 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep"
                >
                  Book another service
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold text-navy">
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Amit Kumar"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-navy/10 ${
                      errors.name ? "border-brand" : "border-navy/15"
                    }`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs font-semibold text-brand">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-bold text-navy">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="10-digit mobile number"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-navy/10 ${
                      errors.phone ? "border-brand" : "border-navy/15"
                    }`}
                  />
                  {errors.phone && <p className="mt-1.5 text-xs font-semibold text-brand">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-2 block text-sm font-bold text-navy">
                    Service needed
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={update("service")}
                    className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:ring-4 focus:ring-navy/10"
                  >
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-bold text-navy">
                    Describe the problem <span className="font-medium text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="e.g. Laptop screen is cracked. Need a quote."
                    className="w-full resize-none rounded-xl border border-navy/15 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-4 focus:ring-navy/10"
                  />
                </div>

                {sendError && (
                  <p className="rounded-xl bg-brand/10 px-4 py-3 text-sm font-semibold text-brand sm:col-span-2">
                    {sendError} You can also call us at{" "}
                    <a href={`tel:${site.phoneRaw}`} className="underline">
                      {site.phoneDisplay}
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:col-span-2"
                >
                  <Send className="h-5 w-5" />
                  {sending ? "Sending..." : "Request a Call Back"}
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-4">
            <a
              href={`tel:${site.phoneRaw}`}
              className="group flex items-center gap-4 rounded-3xl bg-navy p-5 text-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/25 sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-white/60">Call us directly</p>
                <p className="text-lg font-extrabold">{site.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-navy/10 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy/10 sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-slate-500">WhatsApp chat</p>
                <p className="text-lg font-extrabold text-navy">Message us now</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-3xl bg-white p-5 ring-1 ring-navy/10 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-slate-500">Visit our shop</p>
                <p className="mt-0.5 font-bold text-navy">{site.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-3xl bg-white p-5 ring-1 ring-navy/10 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy/10 text-navy">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-slate-500">Working hours</p>
                <p className="mt-0.5 font-bold text-navy">{site.hours}</p>
                <p className="text-sm text-slate-500">{site.hoursNote}</p>
              </div>
            </div>

            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-navy/10 transition hover:shadow-xl hover:shadow-navy/10 sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy/10 text-navy">
                <Mail className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="mt-0.5 break-all font-bold text-navy">{site.email}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
