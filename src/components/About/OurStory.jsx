import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const OurStory = () => {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-14 lg:px-14 xl:px-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-red-600">
            Our Story
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#242424] sm:text-4xl">
            A Simple Idea,
            <br />
            A Better Way to Eat.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-7 text-gray-600">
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
            className="mt-8 inline-flex items-center gap-2 font-semibold text-red-600 transition-colors hover:text-red-700"
          >
            Discover Our Menu
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-3xl bg-red-50 p-8 sm:p-10"
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            <Heart size={28} />
          </div>

          <h3 className="text-2xl font-bold text-[#242424]">
            Made with care.
            <br />
            Served with love.
          </h3>

          <p className="mt-4 leading-7 text-gray-600">
            Every meal is prepared with attention to freshness, taste, and
            quality — because the food you eat should make you feel good.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OurStory;