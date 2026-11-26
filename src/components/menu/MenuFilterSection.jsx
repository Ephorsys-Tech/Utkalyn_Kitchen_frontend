import {
  Leaf,
  Drumstick,
  Check,
} from "lucide-react";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MenuFilterSection = ({
  plan,
  setPlan,
  selectedDay,
  setSelectedDay,
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-[#242424]">
            Choose Your Plan
          </h2>

          <div className="mt-4 space-y-2">
            <button
              onClick={() => setPlan("veg")}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                plan === "veg"
                  ? "bg-orange-50 text-[#A94F0B] ring-1 ring-orange-200"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Leaf size={18} />
              Veg

              {plan === "veg" && (
                <Check size={16} className="ml-auto" />
              )}
            </button>

            <button
              onClick={() => setPlan("nonVeg")}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                plan === "nonVeg"
                  ? "bg-orange-50 text-[#A94F0B] ring-1 ring-orange-200"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Drumstick size={18} />
              Non-Veg

              {plan === "nonVeg" && (
                <Check size={16} className="ml-auto" />
              )}
            </button>
          </div>

          <div className="my-5 border-t border-gray-100" />

          <h3 className="text-sm font-bold text-[#242424]">
            Select a Day
          </h3>

          <div className="mt-3 space-y-1">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  selectedDay === day
                    ? "bg-[#FB9700] text-white shadow-sm"
                    : "text-gray-600 hover:bg-orange-50 hover:text-[#A94F0B]"
                }`}
              >
                {day}

                {selectedDay === day && (
                  <Check size={16} />
                )}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile and Tablet Filters */}
      <div className="lg:hidden">
        {/* Plan Buttons */}
        <div className="mb-5 grid grid-cols-2 gap-3">
          <button
            onClick={() => setPlan("veg")}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
              plan === "veg"
                ? "border-[#FB9700] bg-[#FB9700] text-white"
                : "border-orange-100 bg-white text-gray-600"
            }`}
          >
            <Leaf size={17} />
            Veg
          </button>

          <button
            onClick={() => setPlan("nonVeg")}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
              plan === "nonVeg"
                ? "border-[#FB9700] bg-[#FB9700] text-white"
                : "border-orange-100 bg-white text-gray-600"
            }`}
          >
            <Drumstick size={17} />
            Non-Veg
          </button>
        </div>

        {/* Day Selection */}
        <div className="mb-6">
          <h2 className="mb-3 text-sm font-bold text-[#242424]">
            Choose a Day
          </h2>

          <div className="flex flex-wrap gap-2 pb-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  selectedDay === day
                    ? "border-[#FB9700] bg-[#FB9700] text-white"
                    : "border-orange-100 bg-white text-gray-600"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuFilterSection;