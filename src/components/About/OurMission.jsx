
import { motion } from "framer-motion";
import { Users, Truck, Heart } from "lucide-react";

const missionPoints = [
  {
    icon: Users,
    title: "Made for Everyone",
  },
  {
    icon: Truck,
    title: "Delivered with Care",
  },
  {
    icon: Heart,
    title: "Prepared with Love",
  },
];

const OurMission = () => {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-12 lg:px-14 xl:px-20">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-[#242424] px-7 py-12 sm:px-12 sm:py-16 lg:px-16"
      >

        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-red-600/20 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">

          {/* Mission Heading */}
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-red-400">
              Our Mission
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Making Everyday
              <span className="block text-red-500">
                Eating Better
              </span>
            </h2>
          </div>

          {/* Mission Description */}
          <div>
            <p className="text-sm leading-8 text-gray-300 sm:text-base">
              Our mission is to make fresh, flavourful food
              a simple part of your daily routine.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-300 sm:text-base">
              We want every meal to bring comfort,
              convenience, and happiness to your table.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-4">

              {missionPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <div
                    key={point.title}
                    className="flex items-center gap-2 text-sm font-semibold text-white"
                  >
                    <Icon size={18} className="text-red-500" />
                    {point.title}
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default OurMission;
