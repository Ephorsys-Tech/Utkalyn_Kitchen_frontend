
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="bg-[#FAF7F0] px-5 py-4 sm:px-8 lg:px-14 xl:px-20">
      <div className="relative overflow-hidden rounded-2xl bg-black px-6 py-7 sm:px-8">
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-red-600/10 blur-2xl" />
        <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full border border-red-500/30" />
        <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full border border-white/15" />

        {/* Decorative curved lines */}
        <svg
          className="absolute right-16 top-0 h-full w-32 text-red-500/20"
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
        <div className="absolute bottom-5 right-8 grid grid-cols-4 gap-2 opacity-30">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className="h-1 w-1 rounded-full bg-red-500"
            />
          ))}
        </div>

        <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
              Made for your everyday
            </p>

            <h2 className="text-xl font-bold leading-tight text-white sm:text-2xl">
              Ready for a{" "}
              <span className="text-red-500">delicious</span> meal?
            </h2>

            <p className="mt-2 text-sm text-white/60">
              Fresh meals, delivered right to your door.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-red-500/50 bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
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
