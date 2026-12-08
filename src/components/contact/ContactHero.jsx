
import { motion } from "framer-motion";
import {  MessageCircle } from "lucide-react";

import contactImage from "../../assets/contactImage.jpeg";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F0]">
      <div className="relative grid min-h-[500px] items-center gap-12 px-5 pt-3 pb-12 sm:px-8 sm:py-10 lg:min-h-[560px] lg:grid-cols-2 lg:gap-10 lg:px-14 xl:px-20">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Label */}
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
              <MessageCircle size={20} />
            </span>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-600">
                Get In Touch
              </p>
              <span className="mt-1 block h-px w-12 bg-red-600/40" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[#242424] sm:text-5xl lg:text-6xl">
            We’d Love to
            <span className="block text-red-600">Hear From You.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#66615B] sm:text-lg">
            Have a question about our meals or subscriptions? We’re here
            to help you find the perfect meal experience.
          </p>

          {/* Bottom detail */}
          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-12 bg-red-600" />

            <p className="text-sm font-medium text-[#242424]">
              Let’s make your next meal special.
            </p>
          </div>
        </motion.div>

        {/* RIGHT IMAGE COMPOSITION */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          {/* Decorative background circle */}
          <div className="absolute -right-5 -top-5 h-36 w-36 rounded-full border border-red-600/20 sm:-right-8 sm:-top-8 sm:h-48 sm:w-48" />

          {/* Soft red accent shape */}
          <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-red-600/10 sm:-bottom-8 sm:-left-8 sm:h-40 sm:w-40" />

          {/* Image frame */}
          <div className="relative z-10 overflow-hidden rounded-[28px] border border-[#E8DED3] bg-[#FFFCF8] p-4 shadow-[0_20px_60px_rgba(36,36,36,0.08)] sm:p-6">
            <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[340px] lg:min-h-[380px]">
              {/* Small decorative corner */}
              <div className="absolute left-0 top-0 h-12 w-12 rounded-tl-2xl border-l-2 border-t-2 border-red-600/50" />

              <img
                src={contactImage}
                alt="Freshly prepared delicious meals"
                className="relative z-10 max-h-[380px] w-full object-contain"
              />

              {/* Small decorative corner */}
              <div className="absolute bottom-0 right-0 h-12 w-12 rounded-br-2xl border-b-2 border-r-2 border-red-600/50" />
            </div>
          </div>

          {/* Floating accent */}
          <div className="absolute -bottom-4 right-8 z-20 flex items-center gap-3 rounded-full bg-black px-5 py-3 text-white shadow-lg sm:right-12">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="text-xs font-medium tracking-wide">
              Made with care
            </span>
          </div>

          {/* Decorative dots */}
          <div className="absolute -right-4 top-1/2 grid grid-cols-3 gap-2 opacity-50 sm:-right-6">
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-red-600"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHero;
