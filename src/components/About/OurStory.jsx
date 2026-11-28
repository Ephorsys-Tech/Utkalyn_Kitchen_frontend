
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const OurStory = () => {
  return (
    <section className="bg-white px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16 xl:px-20">
      <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-red-600 sm:mb-4 sm:text-sm">
            Our Story
          </p>

          <h2 className="text-[28px] font-bold leading-[1.2] text-[#242424] sm:text-4xl lg:text-[42px]">
            A Simple Idea,
            <br />
            A Better Way to Eat.
          </h2>

          <div className="mt-4 space-y-3 text-sm leading-6 text-gray-600 sm:mt-6 sm:space-y-4 sm:text-base sm:leading-7">
            <p>
              We believe that good food should be a part of every day. But
              busy schedules often make it difficult to enjoy fresh and
              balanced meals.
            </p>

            <p>
              That is why we created a convenient food subscription service
              that brings delicious, freshly prepared meals closer to you.
            </p>
          </div>

          <Link
            to="/menu"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition-colors hover:text-red-700 sm:mt-8 sm:text-base"
          >
            Discover Our Menu
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>

        {/* Story Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative overflow-hidden rounded-2xl bg-[#FFF5F2] p-6 sm:rounded-3xl sm:p-10"
        >
          {/* Subtle Decorative Circle */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border-[18px] border-red-100/70 sm:-right-16 sm:-top-16 sm:h-48 sm:w-48 sm:border-[24px]" />

          <div className="relative">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
              <Heart size={25} strokeWidth={1.8} />
            </div>

            <h3 className="text-xl font-bold leading-snug text-[#242424] sm:text-2xl">
              Made with care.
              <br />
              Served with love.
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-600 sm:mt-4 sm:text-base sm:leading-7">
              Every meal is prepared with attention to freshness, taste, and
              quality — because the food you eat should make you feel good.
            </p>

            <div className="mt-5 h-1 w-12 rounded-full bg-red-600 sm:mt-7" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;
