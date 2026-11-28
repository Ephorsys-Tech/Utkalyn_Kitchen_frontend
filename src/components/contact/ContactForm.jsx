
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Utensils,
} from "lucide-react";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:hello@yourfoodbrand.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="bg-[#FAF7F0] px-5 py-14 sm:px-8 lg:px-14 xl:px-20 lg:py-24">
      <div className="grid items-stretch lg:grid-cols-2">

        {/* LEFT BLACK PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden bg-black px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-14"
        >
          {/* Professional background decorations */}
          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-red-500/20" />

          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[320px] w-[320px] rounded-full border border-white/[0.08]" />

          <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-[220px] w-[220px] rounded-full border border-red-500/10" />

          {/* Red ambient glow */}
          <div className="pointer-events-none absolute right-0 top-0 -z-10 h-72 w-72 rounded-full bg-red-600/[0.08] blur-3xl" />

          {/* Elegant curved lines */}
          <svg
            className="pointer-events-none absolute bottom-0 left-0 -z-10 h-80 w-80 text-white/[0.08]"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 320C0 143 143 0 320 0"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M0 270C0 121 121 0 270 0"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M0 220C0 99 99 0 220 0"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M0 170C0 77 77 0 170 0"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          {/* Minimal geometric accent */}
          <div className="pointer-events-none absolute bottom-12 right-12 -z-10 grid grid-cols-5 gap-3 opacity-30">
            {Array.from({ length: 25 }).map((_, index) => (
              <span
                key={index}
                className="h-1 w-1 rounded-full bg-red-500"
              />
            ))}
          </div>

          {/* Bottom red accent */}
          <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-28 bg-red-600" />

          {/* Left content */}
          <div className="relative z-10 flex h-full flex-col">
            <div className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/40 px-4 py-2 text-sm font-medium text-red-400">
              <Utensils size={15} />
              We'd love to hear from you
            </div>

            <h2 className="max-w-md text-4xl font-bold leading-tight sm:text-5xl">
              Let’s Talk
              <span className="block text-red-500">Good Food.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-white/70">
              Have a question about our meals, subscriptions, or anything
              else? We’re here to help you enjoy a better food experience.
            </p>

            {/* Contact details */}
            <div className="mt-12 space-y-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-400">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-sm text-white/50">Email us</p>
                  <a
                    href="mailto:hello@yourfoodbrand.com"
                    className="mt-1 block break-all text-base font-medium text-white transition-colors hover:text-red-400"
                  >
                    hello@yourfoodbrand.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-400">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-sm text-white/50">Call us</p>
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="mt-1 block text-base font-medium text-white transition-colors hover:text-red-400"
                  >
                    +91 XXXXX XXXXX
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-14">
              <p className="text-sm text-white/40">
                Good food. Good conversations. Great experiences.
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT WHITE FORM PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden bg-white px-6 py-12 text-[#242424] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
        >
          {/* Very subtle decoration on the form side */}
          <div className="pointer-events-none absolute right-0 top-0 h-1 w-24 bg-red-600" />

          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-bl-full border-b border-l border-red-100/70" />

          <div className="relative z-10 mx-auto w-full max-w-xl">
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-red-600" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-600">
                  Contact Us
                </p>
              </div>

              <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
                Send us a message
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
                Fill out the form below and let us know how we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-[#242424]"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full border border-gray-200 bg-[#FFFCF8] px-4 py-3.5 text-sm text-[#242424] outline-none transition-colors placeholder:text-gray-400 focus:border-red-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[#242424]"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full border border-gray-200 bg-[#FFFCF8] px-4 py-3.5 text-sm text-[#242424] outline-none transition-colors placeholder:text-gray-400 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-[#242424]"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full border border-gray-200 bg-[#FFFCF8] px-4 py-3.5 text-sm text-[#242424] outline-none transition-colors placeholder:text-gray-400 focus:border-red-500"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-[#242424]"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={5}
                  required
                  className="w-full resize-none border border-gray-200 bg-[#FFFCF8] px-4 py-3.5 text-sm text-[#242424] outline-none transition-colors placeholder:text-gray-400 focus:border-red-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 bg-red-600 px-6 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-red-700 sm:w-auto"
              >
                Send Message

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactFormSection;
