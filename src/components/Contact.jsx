import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    // TODO: Replace the following with your EmailJS credentials
    // service_id, template_id, and user_id (public key)
    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // e.g., 'service_xxx'
        "YOUR_TEMPLATE_ID", // e.g., 'template_xxx'
        form.current,
        "YOUR_USER_ID" // e.g., 'user_xxx' or 'public_xxx'
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again.");
        }
      );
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
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold hover:opacity-90 transition-all"
        >
          Send Message
        </button>
      </form>
      {/*
        To enable email sending:
        1. Sign up at https://www.emailjs.com/
        2. Add your Gmail as a service and create a template.
        3. Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, and YOUR_USER_ID above with your actual EmailJS credentials.
        4. Install emailjs-com with: npm install emailjs-com
      */}
    </section>
  );
};

export default Contact; 