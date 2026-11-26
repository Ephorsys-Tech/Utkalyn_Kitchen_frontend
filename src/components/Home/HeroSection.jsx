
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import foodHero from "../../assets/food-hero.png";
import backHero from "../../assets/back-hero.png";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const HeroSection = () => {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-white lg:h-[100svh] lg:min-h-[580px]">

      {/* Top Right Orange Background Shape */}
      <div
        className="absolute right-0 top-0 h-[82%] w-[57%] bg-[#FF9F0A]"
        style={{
          clipPath: "ellipse(100% 100% at 100% 0%)",
        }}
      />

      {/* Main Hero Content */}
      <div className="relative mx-auto grid min-h-[100svh] w-full grid-cols-1 items-center gap-2 px-5 pb-8 pt-[76px] sm:px-8 lg:h-full lg:min-h-0 lg:grid-cols-2 lg:gap-8 lg:px-14 lg:pb-10 lg:pt-10 xl:px-20">

        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="relative z-20 order-1 flex h-full flex-col justify-center lg:order-1 lg:pb-0"
        >

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#242424] sm:text-4xl md:text-[44px] lg:text-[48px] xl:text-[60px]"
          >
            Your Favourite Food
            <br />
            Delivered Hot &
            <br />
            <span className="text-[#F59E0B]">Fresh</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-md text-xs leading-5 text-gray-500 sm:mt-5 sm:text-sm sm:leading-7 lg:text-base"
          >
            Enjoy fresh, delicious and healthy meals prepared with
            love every day. Choose your favourite food subscription
            and make every meal special.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-4 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-5"
          >

            <Link
              to="/packages"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-xs font-bold text-white shadow-lg shadow-orange-200/60 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E99512] hover:shadow-orange-300 sm:gap-3 sm:px-8 sm:py-3.5 sm:text-sm"
            >
              Order Now

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-xs font-semibold text-[#242424] transition-colors duration-300 hover:text-[#E99512] sm:text-sm"
            >
              Explore Menu

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

          {/* Bottom Left Food Decoration */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pointer-events-none absolute -bottom-9 left-[-65px] md:-bottom-23 md:left-[-85px] z-0 w-[125px] sm:left-[-35px] sm:w-[180px] lg:-bottom-18 lg:left-[-140px] lg:w-[250px] xl:w-[290px]"
          >
            <img
              src={backHero}
              alt=""
              className="h-auto w-full object-contain mix-blend-screen opacity-90"
            />
          </motion.div>

        </motion.div>

        {/* Right Food Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="relative order-2 flex h-full min-h-0 items-center justify-center lg:order-2"
        >

          {/* Elegant Animated Circular Accent */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40"
          >
            <div className="absolute left-[15%] top-[12%] h-2.5 w-2.5 rounded-full bg-white/80 shadow-sm" />
            <div className="absolute bottom-[14%] right-[12%] h-2 w-2 rounded-full bg-[#F59E0B]/70" />
          </motion.div>

          {/* Subtle Animated Inner Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/25"
          />

          {/* Complete Food Image */}
          <div className="relative z-10 flex w-full max-w-[340px] items-center justify-center sm:max-w-[400px] md:max-w-[460px] lg:max-w-[580px] lg:-mr-8 xl:max-w-[680px] xl:-mr-12 ">

            <img
              src={foodHero}
              alt="Fresh and delicious Indian food thali"
              className="block h-auto w-full object-contain mix-blend-screen"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
