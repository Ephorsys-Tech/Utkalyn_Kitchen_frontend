
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import foodhero from "../../assets/food-hero.png"
const foodItems = [
  {
    id: 1,
    name: "Classic Vada Pav",
    description: "Mumbai Street Favourite",
    price: 60,
    type: "veg",
    image: foodhero,
  },
  {
    id: 2,
    name: "Crunchy Bhel",
    description: "Crispy & Tangy Delight",
    price: 110,
    type: "veg",
    image: foodhero,
  },
  {
    id: 3,
    name: "Golden Samosa",
    description: "Fresh & Crispy Snack",
    price: 45,
    type: "veg",
    image:foodhero,
  },
  {
    id: 4,
    name: "Chicken Kathi Roll",
    description: "Deliciously Wrapped",
    price: 180,
    type: "non-veg",
    image: foodhero,
  },
];

const TodaysSpecial = () => {
  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-14 xl:px-20">

      {/* Section Heading */}
      <div className="mb-16 text-center">

        <span className="text-sm font-bold uppercase tracking-[3px] text-[#F59E0B]">
          Today's Special
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl lg:text-5xl">
          Freshly Prepared,{" "}
          <span className="text-[#F59E0B]">
            Just for You
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Discover delicious meals made fresh every day with
          quality ingredients and love.
        </p>

      </div>

      {/* Food Cards */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">

        {foodItems.map((food, index) => (
          <motion.div
            key={food.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
            className="group relative mt-5"
          >

            {/* Food Card */}
            <div className="relative min-h-[175px] rounded-2xl bg-[#FF9F0A] pb-5 pl-12 pr-4 pt-5 shadow-md shadow-gray-500/60 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-orange-500/50">

              {/* Food Image */}
              <div className="absolute -left-5 -top-8 h-[132px] w-[132px] overflow-hidden rounded-full border-[5px] border-white bg-orange-100 shadow-lg">

                <img
                  src={food.image}
                  alt={food.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

              </div>

              {/* Price */}
              <div className="flex justify-end">
                <span className="text-lg font-extrabold text-[#0a6839]">
                  ₹ {food.price}
                </span>
              </div>

              {/* Food Details */}
              <div className="mt-5 text-center">

                <h3 className="text-base font-bold text-[#242424] sm:text-lg">
                  {food.name}
                </h3>

                <p className="mt-1 text-[11px] text-gray-100">
                  {food.description}
                </p>

              </div>

              {/* Veg / Non-Veg Indicator */}
              <div className="mt-4 flex justify-center">
                <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-600 shadow-sm">
                  <span
                    className={`h-2.5 w-2.5 rounded-full border-2 ${
                      food.type === "veg"
                        ? "border-green-600"
                        : "border-red-600"
                    }`}
                  >
                    <span
                      className={`block h-full w-full scale-50 rounded-full ${
                        food.type === "veg"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    />
                  </span>

                  {food.type === "veg" ? "Veg" : "Non-Veg"}
                </span>
              </div>

            </div>

          </motion.div>
        ))}

      </div>

      {/* Explore Full Menu */}
      <div className="mt-10 text-center">

        <Link
          to="/menu"
          className="group inline-flex items-center gap-2 rounded-full bg-[#0a6839] px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E99512] hover:shadow-lg"
        >
          Explore Full Menu

          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />

        </Link>

      </div>

    </section>
  );
};

export default TodaysSpecial;
