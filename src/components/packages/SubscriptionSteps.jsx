
import { motion } from "framer-motion";
import {
  ClipboardList,
  SlidersHorizontal,
  CalendarCheck,
  Truck,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Choose Your Plan",
    description:
      "Select a daily, weekly or monthly subscription that suits your routine.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Set Your Preferences",
    description:
      "Choose your meal preferences and let us know what you enjoy eating.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Schedule Your Meals",
    description:
      "Select your preferred meal schedule and delivery arrangements.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Enjoy Fresh Meals",
    description:
      "Sit back and enjoy freshly prepared meals delivered as scheduled.",
  },
];

const SubscriptionSteps = () => {
  return (
    <section className="overflow-hidden bg-[#FAF7F0] px-5 py-20 sm:px-8 sm:py-8 lg:px-14 xl:px-20">
      <div className="mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
         

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#242424] sm:text-4xl lg:text-5xl">
            From Plan to Plate,
            <span className="text-[#F59E0B]"> Made Easy.</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-500 sm:text-lg">
            Getting started with your meal subscription is simple.
            Just follow these four easy steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">

          {/* Connecting Line */}
          <div className="absolute left-[12%] right-[12%] top-9 hidden h-[2px] bg-orange-200 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Icon */}
                <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-2xl border border-orange-200 bg-white text-[#E99512] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#F59E0B] hover:text-white">
                  <Icon size={29} strokeWidth={1.8} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-bold text-white ring-4 ring-[#FAF7F0]">
                    {index + 1}
                  </span>
                </div>

                <span className="mt-6 text-xs font-bold tracking-[0.2em] text-[#D98200]">
                  STEP {step.number}
                </span>

                <h3 className="mt-3 text-xl font-bold text-[#242424]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[260px] text-sm leading-7 text-gray-500">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-center gap-4 text-center"
        >
          <p className="text-base font-semibold text-[#242424]">
            Ready to make fresh meals part of your routine?
          </p>

          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F59E0B] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-orange-200/60 transition-all duration-300 hover:bg-[#D98200]"
          >
            Get Started
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default SubscriptionSteps;
