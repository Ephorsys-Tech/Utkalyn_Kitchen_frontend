
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="bg-[#FAF7F0] px-5 py-0 sm:px-8 sm:py-7 lg:px-14 xl:px-20">
      <div className="relative overflow-hidden rounded-2xl border border-[#F0E8DA] bg-white px-6 py-7 shadow-lg sm:px-8">

        {/* Decorative circles */}
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-orange-400/15 blur-2xl" />

        <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full border border-red-500/30" />

        <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full border border-orange-400/40" />

        {/* Decorative curved lines */}
        <svg
          className="absolute right-16 top-0 h-full w-32 text-orange-500/30"
          viewBox="0 0 120 160"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M120 0C35 35 35 110 120 160"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M120 20C55 50 55 110 120 140"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        {/* Decorative dots */}
        <div className="absolute bottom-5 right-8 grid grid-cols-4 gap-2 opacity-50">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className="h-1 w-1 rounded-full bg-red-500"
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
              Made for your everyday
            </p>

            <h2 className="text-xl font-bold leading-tight text-[#242424] sm:text-2xl">
              Ready for a{" "}
              <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                delicious
              </span>{" "}
              meal?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fresh meals, delivered right to your door.
            </p>
          </div>

          {/* Explore Menu Button */}
          <Link
            to="/menu"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/25"
          >
            Explore Menu
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
