import { useState } from "react";
import PageHero from "../components/PageHero";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialForm: ContactForm = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<ContactForm> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  const field = (name: keyof ContactForm) => ({
    id: `contact-${name}`,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <div>
      <PageHero eyebrow="Get in Touch" title="Contact Us" description="We'd love to hear from you — questions, feedback, or just to say hi." />

      <div className="container-px mx-auto max-w-6xl py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
          <div className="rounded-3xl bg-surface p-6 shadow-soft sm:p-8">
            {submitted && (
              <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-4 text-emerald-400" role="status">
                <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="text-sm font-medium">Thanks for reaching out! Our team will get back to you within 24 hours.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ivory">Name</label>
                <input {...field("name")} type="text" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.name && <p id="contact-name-error" className="mt-1 text-xs text-red-400" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ivory">Email</label>
                <input {...field("email")} type="email" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.email && <p id="contact-email-error" className="mt-1 text-xs text-red-400" role="alert">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-ivory">Phone</label>
                <input {...field("phone")} type="tel" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.phone && <p id="contact-phone-error" className="mt-1 text-xs text-red-400" role="alert">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-ivory">Subject</label>
                <input {...field("subject")} type="text" className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.subject && <p id="contact-subject-error" className="mt-1 text-xs text-red-400" role="alert">{errors.subject}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ivory">Message</label>
                <textarea {...field("message")} rows={5} className="w-full rounded-xl border border-beige-200 bg-surface text-ivory placeholder:text-ivory/40 px-4 py-3 text-sm focus:outline-none" />
                {errors.message && <p id="contact-message-error" className="mt-1 text-xs text-red-400" role="alert">{errors.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full rounded-full bg-charcoal py-3.5 text-sm font-semibold text-white transition hover:bg-rosegold sm:w-auto sm:px-10">
                  Send Message
                </button>
              </div>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-beige-50 p-6">
              <h2 className="font-serif text-xl font-semibold text-ivory">Contact Details</h2>
              <ul className="mt-4 space-y-3 text-sm text-ivory/80">
                <li>📍 Gulberg III, Lahore, Pakistan</li>
                <li>✉️ hello@lumorabeauty.pk</li>
                <li>📞 +92 300 1234567</li>
                <li>🕐 Mon – Sat: 10:00 AM – 8:00 PM</li>
              </ul>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="aspect-video overflow-hidden rounded-3xl bg-beige-100">
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ivory/55">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <p className="text-xs">Map preview — Lahore, Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
