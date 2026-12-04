
import { motion } from "framer-motion";
import {
  Leaf,
  Clock3,
  CalendarCheck,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import aboutImage from "../../assets/aboutimage.png";

const features = [
  {
    icon: Leaf,
    title: "Fresh & Quality Ingredients",
    description:
      "We use fresh, carefully selected ingredients to prepare every meal.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Enjoy your meals delivered fresh and right when you need them.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible Meal Plans",
    description:
      "Choose daily, weekly, or monthly subscriptions that fit your routine.",
  },
  {
    icon: HeartHandshake,
    title: "Made With Care",
    description:
      "Every meal is prepared with attention to taste, quality, and care.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-3 sm:px-8 sm:py-16 lg:px-14 lg:py-5 xl:px-20">
      <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full"
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px]">
            <img
              src={aboutImage}
              alt="Freshly prepared delicious food"
              className="h-[250px] w-full object-cover sm:h-[380px] md:h-[430px] lg:h-[480px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7 sm:right-7">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-red-200 sm:text-sm sm:tracking-[0.2em]">
                Freshness in every bite
              </p>

              <h3 className="max-w-sm text-xl font-bold leading-snug sm:text-3xl">
                Good Food. Better Choices. Happier Days.
              </h3>
            </div>
          </div>

          {/* Small accent */}
          <div className="absolute -bottom-3 -right-3 -z-10 h-20 w-20 rounded-br-[28px] rounded-tl-[28px] bg-red-100 sm:-bottom-4 sm:-right-4 sm:h-32 sm:w-32" />
        </motion.div>

        {/* Right - Content */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-7 sm:mb-10"
          >
            <h2 className="text-[28px] font-bold leading-tight tracking-tight text-[#242424] sm:text-4xl lg:text-[46px]">
              Why Choose <span className="text-red-600">Us?</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:mt-5 sm:text-lg sm:leading-8">
              More than just food — we deliver freshness, quality, and
              convenience to your everyday life.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-9"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group min-w-0"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white sm:mb-4 sm:h-12 sm:w-12">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-2 flex items-start gap-1.5 text-sm font-bold leading-snug text-[#242424] sm:text-lg">
                    <span>{feature.title}</span>

                    <ArrowUpRight
                      size={14}
                      className="mt-0.5 shrink-0 text-red-600 opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100 sm:size-4"
                    />
                  </h3>

                  <p className="text-xs leading-5 text-gray-500 sm:text-sm sm:leading-7">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
