"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "react-toastify";

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

function ContactForm() {
  const recaptchaRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    if (!recaptchaSiteKey) { toast.error("The contact form is not configured yet."); return; }
    try {
      setLoading(true);
      const recaptchaToken = await recaptchaRef.current?.executeAsync();
      recaptchaRef.current?.reset();
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, recaptchaToken }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to send your message.");
      toast.success("Message sent. We’ll be in touch soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) { toast.error(error.message); } finally { setLoading(false); }
  }

  return <form className="contact-form" onSubmit={handleSubmit}><label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>What do you need? (date, service, budget)<textarea required rows="5" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>{recaptchaSiteKey && <ReCAPTCHA ref={recaptchaRef} sitekey={recaptchaSiteKey} size="invisible" />}<button className="button button--primary" disabled={loading}>{loading ? "Sending…" : "Request a quote"}</button></form>;
}

export default ContactForm;
