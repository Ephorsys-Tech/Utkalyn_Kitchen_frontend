
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import abouthero from "../../assets/about-hero.png";

const AboutHero = () => {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden sm:min-h-[480px] lg:min-h-[50px]">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={abouthero}
          alt="Freshly prepared delicious food"
          className="h-full w-full object-cover object-center"
        />

        {/* Soft Red Overlay */}
        <div className="absolute inset-0 bg-red-600/30" />

        {/* Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b0909]/80 via-[#4a1010]/55 to-red-900/10" />

        {/* Subtle Bottom Fade */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:pb-7 xl:px-20">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >

         

          {/* Heading */}
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Good Food,
            <span className="block text-red-200">
              Better Everyday.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
            We believe great food should be fresh, delicious, and
            easy to enjoy. Our goal is to bring thoughtfully
            prepared meals closer to your everyday life.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">

            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
            >
              Explore Our Menu

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-red-600"
            >
              View Meal Plans
            </Link>

          </div>

        </motion.div>

      </div>

      {/* Decorative Red Accent */}
      <div className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-red-500/20 blur-3xl sm:right-20" />

    </section>
  );
};

export default AboutHero;
