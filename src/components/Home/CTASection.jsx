
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Utensils,
} from "lucide-react";

const CTASection = () => {
  return (
    <section className="overflow-hidden bg-white px-4 py-10 sm:px-8 sm:py-14 lg:px-14 xl:px-20">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative isolate overflow-hidden rounded-[26px] bg-[#FAF1DF] sm:rounded-[32px]"
      >
        {/* Red Curved Shape */}
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-64 w-64 rounded-full bg-red-600 sm:-right-20 sm:-top-36 sm:h-[500px] sm:w-[500px] lg:-right-16 lg:-top-48 lg:h-[600px] lg:w-[600px]" />

        {/* Decorative Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-8 top-1/2 -z-10 hidden h-[390px] w-[390px] -translate-y-1/2 rounded-full border border-white/40 lg:block"
        >
          <div className="absolute left-[15%] top-[12%] h-3 w-3 rounded-full bg-white" />
        </motion.div>

        <div className="relative z-10 grid items-center gap-5 px-6 py-9 sm:gap-8 sm:px-10 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:px-16 lg:py-14">
          {/* Content */}
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[28px] font-extrabold leading-[1.18] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl"
            >
              Make Every Day
              <br />
              <span className="text-red-600">
                A Little More Delicious.
              </span>
            </motion.h2>

            <p className="mt-4 max-w-lg text-[13px] leading-6 text-gray-600 sm:mt-5 sm:text-base sm:leading-7">
              Say goodbye to everyday meal planning stress.
              Choose your favourite meals, pick a plan that suits
              you, and let us take care of the freshness.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link
                to="/packages"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-red-200/70 transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 sm:w-auto sm:px-7 sm:py-4"
              >
                Choose Your Plan
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/menu"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#242424]/15 bg-white/70 px-6 py-3.5 text-sm font-bold text-[#242424] transition-all duration-300 hover:border-red-600 hover:bg-white sm:w-auto sm:px-7 sm:py-4"
              >
                Explore Menu
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>

          {/* Right Decorative Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 15 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto flex h-48 w-full max-w-[260px] items-center justify-center sm:h-64 sm:max-w-[320px] lg:h-[330px] lg:max-w-[350px]"
          >
            {/* Outer Ring */}
            <div className="absolute h-40 w-40 rounded-full border border-white/60 sm:h-56 sm:w-56 lg:h-64 lg:w-64" />

            {/* Dashed Ring */}
            <div className="absolute h-32 w-32 rounded-full border border-dashed border-[#242424]/20 sm:h-48 sm:w-48 lg:h-56 lg:w-56" />

            {/* Icon Circle */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-xl shadow-red-900/10 sm:h-40 sm:w-40">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF3DC] sm:h-32 sm:w-32">
                <Utensils
                  size={48}
                  strokeWidth={1.3}
                  className="text-red-600 sm:h-16 sm:w-16"
                />
              </div>
            </div>

            {/* Floating Label */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-0 right-0 max-w-[210px] rounded-xl bg-white px-3.5 py-2.5 shadow-lg sm:bottom-3 sm:right-0 sm:px-5 sm:py-3"
            >
              <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
                Made fresh, made with care
              </p>
              <p className="mt-1 text-xs font-extrabold text-[#242424] sm:text-sm">
                Good Food. Every Day.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
