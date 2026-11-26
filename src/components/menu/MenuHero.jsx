
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

const MenuHero = ({ search, setSearch }) => {
  const handleSearch = () => {
    document.getElementById("complete-menu")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#fb9700] px-5 pb-4 pt-16 sm:px-8 sm:pb-6 lg:px-14 xl:px-20">

      {/* Subtle background detail */}
      <div className="pointer-events-none absolute -right-24 -top-36 h-[380px] w-[380px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-12 -top-24 h-[280px] w-[280px] rounded-full border border-white/10" />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Small Label */}
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFE0A8]">
            OUR MENU
          </span>

          {/* Heading */}
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-[1.12] text-white sm:text-4xl lg:text-5xl">
            Everything We Cook,
            <br />
            In One Place.
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-xl text-xs leading-6 text-white/75 sm:text-sm">
            Discover delicious freshly prepared meals. Explore our menu and
            find your favourites with easy filters for every taste.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 flex w-full max-w-[490px] items-center gap-2 rounded-full border border-white/70 bg-white p-1.5 shadow-lg shadow-black/10 sm:mt-7"
        >
          <Search
            size={18}
            className="ml-3 shrink-0 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search dishes, ingredients or kitchens..."
            className="min-w-0 flex-1 bg-transparent py-2.5 text-xs text-gray-700 outline-none placeholder:text-gray-400 sm:text-sm"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="shrink-0 rounded-full p-1.5 text-gray-400 hover:bg-orange-50 hover:text-orange-600"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}

          <button
            onClick={handleSearch}
            className="shrink-0 rounded-full bg-[#F59E0B] px-5 py-2.5 text-xs font-bold text-white transition-colors duration-300 hover:bg-[#E58A00] sm:px-6 sm:text-sm"
          >
            Search
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuHero;
