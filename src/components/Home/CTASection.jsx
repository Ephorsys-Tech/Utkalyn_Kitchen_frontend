
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Utensils,
} from "lucide-react";

const CTASection = () => {
  return (
    <section className="bg-white px-5 py-12 sm:px-8 sm:py-1 lg:px-14 xl:px-20">

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative isolate overflow-hidden rounded-[32px] bg-[#FAF1DF]"
      >

        {/* Orange Curved Shape */}
        <div
          className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[500px] w-[500px] rounded-full bg-[#F59E0B] sm:-right-16 sm:-top-48 sm:h-[600px] sm:w-[600px]"
        />

        {/* Inner Decorative Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute -right-5 top-1/2 -z-10 hidden h-[390px] w-[390px] -translate-y-1/2 rounded-full border border-white/40 lg:block"
        >
          <div className="absolute left-[15%] top-[12%] h-3 w-3 rounded-full bg-white" />
        </motion.div>

        <div className="relative z-10 grid items-center gap-10 px-7 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-2">

          {/* Content */}
          <div className="max-w-2xl">

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-1 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#242424] sm:text-4xl lg:text-5xl"
            >
              Make Every Day
              <br />
              <span className="text-[#E99512]">
                A Little More Delicious.
              </span>
            </motion.h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:text-base">
              Say goodbye to everyday meal planning stress.
              Choose your favourite meals, pick a plan that suits
              you, and let us take care of the freshness.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/packages"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#F59E0B] px-7 py-4 text-sm font-bold text-[#242424] shadow-md shadow-orange-200/70 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E99512]"
              >
                Choose Your Plan
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/menu"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#242424]/15 bg-white/70 px-7 py-4 text-sm font-bold text-[#242424] transition-all duration-300 hover:border-[#F59E0B] hover:bg-white"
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
            initial={{ opacity: 0, scale: 0.9, x: 25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto flex h-56 w-full max-w-[350px] items-center justify-center sm:h-72 lg:h-[330px]"
          >

            <div className="absolute h-52 w-52 rounded-full border border-white/60 sm:h-64 sm:w-64" />

            <div className="absolute h-44 w-44 rounded-full border border-dashed border-[#242424]/20 sm:h-56 sm:w-56" />

            <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-xl shadow-orange-900/10 sm:h-48 sm:w-48">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#FFF3DC] sm:h-36 sm:w-36">
                <Utensils
                  size={65}
                  strokeWidth={1.3}
                  className="text-[#E99512] sm:h-20 sm:w-20"
                />
              </div>
            </div>

            {/* Floating Label */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-5 right-0 rounded-2xl bg-white px-5 py-3 shadow-lg sm:bottom-8 sm:right-1"
            >
              <p className="text-xs font-medium text-gray-500">
                Made fresh, made with care
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#242424]">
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
