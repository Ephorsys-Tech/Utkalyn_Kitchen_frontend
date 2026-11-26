
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PauseCircle,
  SkipForward,
  PlayCircle,
  ArrowRight,
} from "lucide-react";

import packageImage from "../../assets/packageImage.png";

const features = [
  {
    number: "01",
    icon: PauseCircle,
    title: "Pause Anytime",
    description:
      "Need a break? Pause your subscription whenever you need, without any hassle.",
  },
  {
    number: "02",
    icon: SkipForward,
    title: "Skip a Meal",
    description:
      "Going out for a day? Simply skip your scheduled meal whenever you want.",
  },
  {
    number: "03",
    icon: PlayCircle,
    title: "Resume Whenever You Want",
    description:
      "Ready to enjoy fresh meals again? Resume your subscription with ease.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const FlexibleSubscription = () => {
  const scrollToPlans = () => {
    document.getElementById("plans")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-4 lg:px-14 xl:px-20">
      <div className="mx-auto grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16">

        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={itemVariants}>
          

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#242424] sm:text-4xl lg:text-[42px]">
              Your Meals,{" "}
              <span className="text-[#E99512]">Your Schedule.</span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-gray-500">
              Life gets busy. Your meal subscription should move with you.
              Enjoy complete flexibility without worrying about your daily
              meal schedule.
            </p>
          </motion.div>

          {/* Features */}
          <div className="mt-9 space-y-7">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.number}
                  variants={itemVariants}
                  className="group flex gap-5"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3DF] text-[#E99512] transition-colors duration-300 group-hover:bg-[#E99512] group-hover:text-white">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold tracking-wider text-[#E99512]">
                        {feature.number}
                      </span>

                      <h3 className="text-lg font-semibold text-[#242424]">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="mt-10">
            <Link
              to="/packages#plans"
              onClick={scrollToPlans}
              className="group inline-flex items-center gap-3 rounded-full bg-[#E99512] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-200/60 transition-all duration-300 hover:bg-[#D98200]"
            >
              Explore Meal Plans
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[650px] lg:mx-0 lg:justify-self-end"
        >
          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src={packageImage}
              alt="Freshly prepared meal"
              className="h-[400px] w-full object-cover sm:h-[480px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-7 sm:p-9">
              <p className="text-sm font-medium text-orange-200">
                MEALS MADE AROUND YOU
              </p>

              <h3 className="mt-2 max-w-xs text-2xl font-bold leading-snug text-white sm:text-3xl">
                Flexibility that fits your everyday life.
              </h3>
            </div>
          </div>

          {/* Orange Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -bottom-7 right-4 flex items-center gap-4 rounded-2xl bg-[#E99512] px-5 py-4 shadow-xl shadow-orange-200/50 sm:-right-5 sm:px-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white">
              <PauseCircle size={27} />
            </div>

            <div>
              <p className="text-lg font-bold text-white">
                Your Choice, Always
              </p>
              <p className="mt-0.5 text-xs text-white/85">
                Pause. Skip. Resume.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default FlexibleSubscription;
