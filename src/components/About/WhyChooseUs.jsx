
import { motion } from "framer-motion";
import {
  Leaf,
  Clock3,
  CalendarCheck,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import foodHero from "../../assets/food-hero.png";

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
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-14 xl:px-20 lg:py-24">
      <div className="mx-auto grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[#FFF3E2]">
            <img
              src={foodHero}
              alt="Freshly prepared delicious food"
              className="h-[380px] w-full object-cover sm:h-[470px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 text-white">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">
                Freshness in every bite
              </p>

              <h3 className="max-w-sm text-2xl font-bold leading-snug sm:text-3xl">
                Good Food. Better Choices. Happier Days.
              </h3>
            </div>
          </div>

          {/* Small accent */}
          <div className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-br-[35px] rounded-tl-[35px] bg-[#FCE9C9]" />
        </motion.div>

        {/* Right - Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#E99512]">
              The Difference We Make
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#242424] sm:text-4xl lg:text-[46px]">
              Why Choose{" "}
              <span className="text-[#E99512]">Us?</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-500 sm:text-lg">
              More than just food — we deliver freshness, quality, and
              convenience to your everyday life.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3E2] text-[#E99512] transition-all duration-300 group-hover:bg-[#E99512] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-[#242424]">
                    {feature.title}
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-[#E99512] opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </h3>

                  <p className="text-sm leading-7 text-gray-500">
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
