
import { motion } from "framer-motion";
import {
  Sun,
  Utensils,
  Moon,
  ArrowUpRight,
} from "lucide-react";

import menuData from "../../assets/data/menuData";

const meals = [
  {
    id: "breakfast",
    name: "Breakfast",
    time: "Morning",
    icon: Sun,
  },
  {
    id: "lunch",
    name: "Lunch",
    time: "Afternoon",
    icon: Utensils,
  },
  {
    id: "dinner",
    name: "Dinner",
    time: "Evening",
    icon: Moon,
  },
];

const MenuGrid = ({
  plan,
  selectedDay,
  search,
}) => {
  const currentMenu = menuData[selectedDay][plan];

  const filteredMeals = meals.filter((meal) => {
    const dish = currentMenu[meal.id];

    const searchText = `${meal.name} ${dish.name} ${dish.description}`;

    return searchText
      .toLowerCase()
      .includes(search.trim().toLowerCase());
  });

  return (
    <div className="min-w-0 w-full">
      {/* Menu Heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
         

          <h2 className="-mt-7 sm:mt-0 text-3xl font-extrabold text-[#242424] sm:text-4xl">
            {selectedDay}'s Menu
          </h2>

         
        </div>

       
      </div>

      {/* Meal Cards */}
      {filteredMeals.length > 0 ? (
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-6 2xl:grid-cols-3">
          {filteredMeals.map((meal, index) => {
            const dish = currentMenu[meal.id];
            const Icon = meal.icon;

            return (
              <motion.article
                key={`${selectedDay}-${plan}-${meal.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="group min-w-0 w-full mb-3"
              >
                {/* Meal Heading */}
                <div className="mb-2 flex items-center gap-2 sm:mb-4 sm:gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF3DC] text-[#E99512] sm:h-10 sm:w-10 sm:rounded-xl">
                    <Icon size={17} className="sm:hidden" />
                    <Icon size={20} className="hidden sm:block" />
                  </div>

                  <div className="min-w-0 ">
                    <h3 className="text-sm font-extrabold text-[#242424] sm:text-lg">
                      {meal.name}
                    </h3>

                    <p className="text-[10px] text-gray-500 sm:text-xs">
                      {meal.time}
                    </p>
                  </div>
                </div>

                {/* Food Card */}
                <div className="overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg sm:rounded-2xl">
                  {/* Food Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-orange-50">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#A94F0B] shadow-sm transition-colors group-hover:bg-[#FB9700] group-hover:text-white sm:bottom-3 sm:right-3 sm:h-9 sm:w-9">
                      <ArrowUpRight size={15} />
                    </div>
                  </div>

                  {/* Dish Details */}
                  <div className="p-3 sm:p-5">
                    <h4 className="break-words text-sm font-extrabold leading-5 text-[#242424] sm:text-base sm:leading-6">
                      {dish.name}
                    </h4>

                    <p className="mt-1.5 break-words text-xs leading-5 text-gray-500 sm:mt-2 sm:text-sm sm:leading-6">
                      {dish.description}
                    </p>

                    <div className="mt-3 h-1 w-6 rounded-full bg-[#FB9700] transition-all duration-300 group-hover:w-10 sm:mt-4 sm:w-8 sm:group-hover:w-14" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-orange-100 bg-white px-5 py-12 text-center">
          <Utensils
            size={32}
            className="mx-auto text-orange-300"
          />

          <h3 className="mt-3 font-bold text-[#242424]">
            No dishes found
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Try searching for another dish.
          </p>
        </div>
      )}
    </div>
  );
};

export default MenuGrid;
