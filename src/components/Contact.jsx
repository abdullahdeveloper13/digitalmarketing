import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setStatus("Contact form is not configured. Add the EmailJS settings to your .env file.");
      return;
    }

    setIsSending(true);
    setStatus("");
    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        form.current,
        publicKey
      );
      setStatus("Message sent successfully!");
      form.current.reset();
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setStatus(
        `Failed to send message. ${error?.text || error?.message || "Please try again."}`
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white/5 rounded-xl shadow-lg max-w-xl mx-auto mt-12">
      <h2 className="text-3xl font-bold text-center mb-6 text-white">Contact Us</h2>
      <form ref={form} onSubmit={sendEmail} className="space-y-4 p-6">
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows={5}
          className="w-full px-4 py-2 rounded-lg bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
        <button
          type="submit"
          disabled={isSending}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold hover:opacity-90 transition-all"
        >
          {isSending ? "Sending..." : "Send Message"}
        </button>
        {status && (
          <p role="status" aria-live="polite" className="text-center text-white">
            {status}
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact; 