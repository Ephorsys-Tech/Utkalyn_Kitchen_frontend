
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const AboutCTA = () => {
  return (
    <section className="bg-white px-5 pb-20 sm:px-8 sm:pb-1 lg:px-14 xl:px-20">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl bg-red-50 px-6 py-12 text-center sm:px-12 sm:py-10"
      >

        <span className="text-sm font-bold uppercase tracking-[3px] text-red-600">
          Eat Better Every Day
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-[#242424] sm:text-4xl">
          Ready to Enjoy
          <span className="block text-red-600">
            Something Delicious?
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Explore our menu and discover meals made to make
          your everyday life more delicious.
        </p>

        <Link
          to="/contact"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
        >
          Know more About US

          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

      </motion.div>
    </section>
  );
};

export default AboutCTA;
