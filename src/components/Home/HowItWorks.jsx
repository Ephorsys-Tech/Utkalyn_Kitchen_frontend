
import { motion } from "framer-motion";
import {
  ShoppingBag,
  CalendarDays,
  Truck,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    label: "STEP ONE",
    title: "Choose Your Meal Plan",
    description:
      "Explore our daily, weekly and monthly plans and choose what suits you.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    label: "STEP TWO",
    title: "Subscribe & Schedule",
    description:
      "Sign up, select your meals and schedule your subscription with ease.",
    icon: CalendarDays,
  },
  {
    number: "03",
    label: "STEP THREE",
    title: "Enjoy Fresh Meals",
    description:
      "Get freshly prepared meals delivered to your doorstep and enjoy every bite.",
    icon: Truck,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden  bg-[#FF9F0A] px-5 py-20 sm:px-8 lg:px-14 xl:px-20 lg:py-7">

      <div className="mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#ffffff]">
            Simple & Convenient
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#242424] sm:text-4xl lg:text-[46px]">
            Good Food, Just Three{" "}
            <span className="text-[#f7f6f6]">Steps Away</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-base leading-7 text-gray-200 sm:text-lg">
            Getting your favourite fresh meals has never been easier.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">

          {/* Connecting Line - Desktop */}
          <div className="absolute left-[16.66%] right-[16.66%] top-[43px] hidden h-px bg-orange-200 md:block" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-7"
          >
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={cardVariants}
                  className="group relative"
                >
                  {/* Icon */}
                  <div className="relative z-10 mx-auto mb-8 flex h-[86px] w-[86px] items-center justify-center rounded-full border-[6px] border-[#FAF7F0] bg-[#9e6508] text-white shadow-lg shadow-orange-200/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-orange-200/70">
                    <Icon size={32} strokeWidth={1.7} />
                  </div>

                  {/* Card */}
                  <div className="relative  min-h-[250px] rounded-2xl border border-[#F0E8DA] bg-white px-7 pb-8 pt-8 text-center shadow-[0_8px_30px_rgba(75,50,20,0.04)] transition-all duration-500 group-hover:-translate-y-2 group-hover:border-orange-200 group-hover:shadow-[0_18px_40px_rgba(75,50,20,0.09)] sm:px-8">

                    {/* Step Number */}
                    <div className="absolute right-6 top-5 text-4xl font-extrabold text-[#F8F1E5] transition-colors duration-300 group-hover:text-orange-100">
                      {step.number}
                    </div>

                    <p className="mb-4 text-xs font-bold tracking-[0.18em] text-[#E99512]">
                      {step.label}
                    </p>

                    <h3 className="mb-4 text-xl font-bold text-[#242424] transition-colors duration-300 group-hover:text-[#D8890B]">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-500 sm:text-base">
                      {step.description}
                    </p>

                    {/* Bottom Indicator */}
                    <div className="mt-7 flex justify-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF5E5] text-[#E99512] transition-all duration-300 group-hover:bg-[#E99512] group-hover:text-white">
                        <ArrowUpRight size={17} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
