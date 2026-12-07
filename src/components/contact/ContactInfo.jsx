
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Headset,
  Utensils,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Phone Number",
    value: "+91 XXXXX XXXXX",
    description: "Call us for any assistance.",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "hello@yourfoodbrand.com",
    description: "Send us your questions and enquiries.",
    href: "mailto:hello@yourfoodbrand.com",
  },
  {
    icon: MapPin,
    title: "Our Address",
    value: "Your City, India",
    description: "Find us at our business location.",
    href: null,
  },
  {
    icon: Headset,
    title: "Customer Support",
    value: "24/7 Support",
    description: "We're here to help you.",
    href: null,
  },
];

const ContactFormSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F0]">
      <div className="mx-auto grid min-h-[500px] grid-cols-1 items-center gap-6 px-5 py-0 sm:px-8 lg:min-h-[560px] lg:grid-cols-2 lg:gap-8 lg:px-10 xl:px-21">

        {/* LEFT RED-ORANGE PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative isolate flex min-h-[420px] flex-col justify-center overflow-hidden bg-gradient-to-br from-red-800 via-red-600 to-orange-500 px-7 py-12 text-white sm:px-10 sm:py-14 lg:min-h-[480px] lg:px-10 xl:px-12"
        >
          {/* Background Decorations */}
          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-yellow-100/20" />

          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[320px] w-[320px] rounded-full border border-white/15" />

          <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-[220px] w-[220px] rounded-full border border-yellow-100/20" />

          <div className="pointer-events-none absolute right-0 top-0 -z-10 h-72 w-72 rounded-full bg-yellow-300/10 blur-3xl" />

          {/* Curved Lines */}
          <svg
            className="pointer-events-none absolute bottom-0 left-0 -z-10 h-80 w-80 text-white/15"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <path d="M0 320C0 143 143 0 320 0" stroke="currentColor" />
            <path d="M0 270C0 121 121 0 270 0" stroke="currentColor" />
            <path d="M0 220C0 99 99 0 220 0" stroke="currentColor" />
            <path d="M0 170C0 77 77 0 170 0" stroke="currentColor" />
          </svg>

          {/* Bottom Accent */}
          <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-28 bg-yellow-300" />

          <div className="relative z-10">
            {/* Label */}
            <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-yellow-100 backdrop-blur-sm">
              <Utensils size={15} />
              We'd love to hear from you
            </div>

            {/* Heading */}
            <h1 className="max-w-md text-4xl font-bold leading-tight sm:text-5xl">
              Get In
              <span className="block text-yellow-200">
                Touch With Us.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-md text-base leading-8 text-white/90">
              Have questions about our meals, subscriptions or services?
              Get in touch with Utkalyn Kitchen. We're always happy to
              assist you.
            </p>

            <div className="mt-9 h-1 w-16 rounded-full bg-yellow-300" />

            <div className="mt-10">
              <p className="text-sm text-white/75">
                Good food. Good conversations. Great experiences.
              </p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT WHITE CONTACT DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative flex min-h-[420px] flex-col justify-center overflow-hidden bg-white px-6 py-10 text-[#242424] sm:px-9 sm:py-12 lg:min-h-[480px] lg:px-9 xl:px-10"
        >
          {/* Decorations */}
          <div className="pointer-events-none absolute right-0 top-0 h-1 w-24 bg-gradient-to-r from-red-600 to-orange-500" />

          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-bl-full border-b border-l border-orange-100/80" />

          <div className="relative z-10">
            {/* Heading */}
            <div className="mb-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-orange-500" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-red-600">
                  Contact Information
                </p>
              </div>

              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                We'd love to connect
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
                Reach out to us through any of the following contact
                details. Our team will be happy to help.
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                    }}
                    className="group rounded-xl border border-[#F0E8DA] bg-[#FAF7F0] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/10 sm:p-5"
                  >
                    {/* Icon */}
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-orange-500 text-white shadow-md shadow-red-500/20 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-sm font-bold text-[#242424]">
                      {item.title}
                    </h3>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 block break-all text-sm font-semibold text-red-600 transition-colors hover:text-orange-600"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm font-semibold text-red-600">
                        {item.value}
                      </p>
                    )}

                    <p className="mt-2 text-xs leading-6 text-gray-500">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Text */}
            <div className="mt-6 border-t border-[#F0E8DA] pt-5">
              <p className="text-sm font-medium text-gray-500">
                Utkalyn Kitchen
                <span className="mx-2 text-orange-500">•</span>
                Fresh food, made with care.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactFormSection;
