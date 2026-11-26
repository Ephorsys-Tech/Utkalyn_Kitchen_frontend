
import { Link } from "react-router-dom";
import { ArrowRight, Check, CalendarDays, CalendarRange, CalendarCheck } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    id: 1,
    name: "Daily Plan",
    subtitle: "Fresh meals for a single day.",
    description:
      "Perfect for trying our meals or enjoying a convenient meal whenever you need one.",
    price: "149",
    duration: "/ day",
    icon: CalendarDays,
    features: [
      "Freshly prepared meals",
      "Choose your meal preferences",
      "Convenient daily ordering",
      "No long-term commitment",
    ],
    button: "Choose Daily Plan",
    popular: false,
  },
  {
    id: 2,
    name: "Weekly Plan",
    subtitle: "Your week, sorted with fresh food.",
    description:
      "Enjoy delicious meals throughout the week without worrying about daily food planning.",
    price: "899",
    duration: "/ week",
    icon: CalendarRange,
    features: [
      "Fresh meals throughout the week",
      "Flexible meal scheduling",
      "Pause or skip when needed",
      "Easy subscription management",
    ],
    button: "Choose Weekly Plan",
    popular: true,
  },
  {
    id: 3,
    name: "Monthly Plan",
    subtitle: "Everyday convenience, all month.",
    description:
      "A hassle-free option for making fresh, quality meals part of your everyday routine.",
    price: "3,299",
    duration: "/ month",
    icon: CalendarCheck,
    features: [
      "Regular fresh meal delivery",
      "Convenient monthly subscription",
      "Flexible pause and skip options",
      "Simple subscription management",
    ],
    button: "Choose Monthly Plan",
    popular: false,
  },
];

const MealPlans = () => {
  return (
    <section
      id="plans"
      className="bg-white px-5 py-15 sm:px-8 lg:px-14 xl:px-20"
    >
      <div className="mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-11 max-w-2xl text-center"
        >
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#242424] sm:text-4xl lg:text-5xl">
            Fresh Meals,
            <span className="text-[#F59E0B]"> Your Way</span>
          </h2>
        </motion.div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                whileHover={{ y: -7 }}
                className={`relative flex flex-col overflow-hidden rounded-3xl border p-7 transition-shadow duration-300 sm:p-8 ${
                  plan.popular
                    ? "border-[#F59E0B] bg-[#FFF9ED] shadow-xl shadow-orange-100/70"
                    : "border-orange-100 bg-white shadow-md shadow-gray-100 hover:shadow-xl"
                }`}
              >
                {plan.popular && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#F59E0B] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${
                    plan.popular
                      ? "bg-[#F59E0B] text-white"
                      : "bg-orange-50 text-[#E99512]"
                  }`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="text-2xl font-bold text-[#242424]">
                  {plan.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#D98200]">
                  {plan.subtitle}
                </p>

                <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-500">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-[#242424]">
                    ₹{plan.price}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {plan.duration}
                  </span>
                </div>

                <div className="my-3 border-t border-dashed border-orange-200" />

                <p className="mb-5 text-sm font-bold text-[#242424]">
                  What's included
                </p>

                <ul className="flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#D98200]">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/menu"
                  className={`group mt-9 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-[#F59E0B] text-white shadow-md shadow-orange-200 hover:bg-[#E58A00]"
                      : "border border-[#F59E0B] text-[#C77B00] hover:bg-[#F59E0B] hover:text-white"
                  }`}
                >
                  {plan.button}
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MealPlans;
