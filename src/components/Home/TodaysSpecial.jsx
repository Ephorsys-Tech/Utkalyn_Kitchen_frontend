
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import foodhero from "../../assets/food-hero.png";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchPublicMealPlans } from "../../redux/features/mealPlan/mealPlanThunk";

const TodaysSpecial = () => {
  const dispatch = useDispatch();

  const {
    publicMealPlans,
    publicLoading,
    publicError,
  } = useSelector((state) => state.mealPlan);

  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [foodPreference, setFoodPreference] = useState("veg");

  // Fetch published meal plans
  useEffect(() => {
    dispatch(fetchPublicMealPlans());
  }, [dispatch]);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const now = currentTime;

  // Get today's day
  const today = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ][now.getDay()];

  // Select Lunch before 2 PM and Dinner from 2 PM
  const currentHour = now.getHours();
  const mealType = currentHour < 14 ? "lunch" : "dinner";

  // Match frontend preference with backend preference
  const backendPreference =
    foodPreference === "veg" ? "veg" : "nonVeg";

  // Find today's published meal plan
  const todayMealPlan = publicMealPlans.find(
    (item) =>
      item.dayOfWeek === today &&
      item.foodPreference === backendPreference &&
      item.status === "published"
  );

  // Get selected meal's dishes
  const todayMeals = todayMealPlan?.meals?.[mealType] || [];

  return (
    <section className="bg-white px-5 py-10 sm:px-8 lg:px-14 xl:px-20">

      {/* Section Heading */}
      <div className="mb-16 text-center">

      

        <h2 className="mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl lg:text-5xl">
          Freshly Prepared,{" "}
          <span className="text-red-600">
            Just for You
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Discover delicious meals made fresh every day with
          quality ingredients and love.
        </p>

        {/* Veg / Non-Veg Toggle */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-1 rounded-full bg-gray-100 p-1">

            <button
              onClick={() => setFoodPreference("veg")}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-300 ${
                foodPreference === "veg"
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-500 hover:text-green-600"
              }`}
            >
              Veg
            </button>

            <button
              onClick={() => setFoodPreference("non-veg")}
              className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-300 ${
                foodPreference === "non-veg"
                  ? "bg-red-600 text-white shadow-md"
                  : "text-gray-500 hover:text-red-600"
              }`}
            >
              Non-Veg
            </button>

          </div>
        </div>
      </div>

      {/* Food Cards */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">

        {publicLoading ? (
          <p className="col-span-full py-10 text-center text-gray-500">
            Loading today's special meals...
          </p>
        ) : publicError ? (
          <p className="col-span-full py-10 text-center text-red-600">
            Unable to load today's meals. Please try again later.
          </p>
        ) : todayMeals.length > 0 ? (
          todayMeals.map((food, index) => (
            <motion.div
              key={food._id}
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
              <div className="relative min-h-[175px] rounded-2xl bg-gradient-to-br from-red-600 via-red-700 to-orange-600 pb-5 pl-12 pr-4 pt-5 shadow-md shadow-gray-500/50 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-red-500/50">

                {/* Food Image */}
                <div className="absolute -left-5 -top-8 h-[132px] w-[132px] overflow-hidden rounded-full border-[5px] border-white bg-red-100 shadow-lg">

                  <img
                    src={food.image?.url || foodhero}
                    alt={food.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                </div>

                {/* Food Details */}
                <div className="mt-5 text-center">

                  <h3 className="text-base font-bold text-yellow-500 sm:text-lg">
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
                        foodPreference === "veg"
                          ? "border-green-600"
                          : "border-red-600"
                      }`}
                    >
                      <span
                        className={`block h-full w-full scale-50 rounded-full ${
                          foodPreference === "veg"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      />
                    </span>

                    {foodPreference === "veg" ? "Veg" : "Non-Veg"}

                  </span>
                </div>

              </div>

            </motion.div>
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-gray-500">
            No {mealType} meals available today.
          </p>
        )}

      </div>

      {/* Explore Full Menu */}
      <div className="mt-10 text-center">

        <Link
          to="/menu"
          className="group inline-flex items-center gap-2 rounded-full bg-black px-8 py-3.5 text-sm font-bold text-white shadow-md shadow-red-200 transition-all duration-300 hover:-translate-y-1 hover:bg-red-600 hover:shadow-lg"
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
