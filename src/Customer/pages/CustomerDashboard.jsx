
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Utensils,
  Package,
  AlertCircle,
} from "lucide-react";

import MealConfirmation from "../../components/Modals/MealConfirmation";
import profileData from "../../assets/data/profileData";

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const Profile = () => {
  const today = getLocalDate();

  const subscription = profileData.subscription;

  const storageKey = `cancelled-meals-${profileData.id}`;

  const [cancelledDates, setCancelledDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch {
      return [];
    }
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(
    new Date().getMonth()
  );
  const [currentYear, setCurrentYear] = useState(
    new Date().getFullYear()
  );

  const [toast, setToast] = useState("");

  const [showConfirmation, setShowConfirmation] = useState(false);

  const subscriptionStart = subscription.startDate;
  const subscriptionEnd = subscription.endDate;

  const address = profileData.address;

  const monthName = new Date(
    currentYear,
    currentMonth
  ).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const daysInMonth = new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();

  const firstDay = new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

  const calendarDays = useMemo(
    () => [
      ...Array(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ],
    [firstDay, daysInMonth]
  );

  const cancelledCount = cancelledDates.length;

  const remainingMeals = Math.max(
    0,
    subscription.totalMeals - cancelledCount
  );

  useEffect(() => {
    localStorage.setItem(
      storageKey,
      JSON.stringify(cancelledDates)
    );
  }, [cancelledDates, storageKey]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const changeMonth = (direction) => {
    const nextDate = new Date(
      currentYear,
      currentMonth + direction,
      1
    );

    setCurrentMonth(nextDate.getMonth());
    setCurrentYear(nextDate.getFullYear());
  };

  const getDateStatus = (date) => {
    if (!date) return "empty";

    if (cancelledDates.includes(date)) {
      return "cancelled";
    }

    if (date < today) {
      return "completed";
    }

    return "upcoming";
  };

  const handleDateClick = (day) => {
    if (!day) return;

    const date = getLocalDate(
      new Date(currentYear, currentMonth, day)
    );

    if (
      date < today ||
      date < subscriptionStart ||
      date > subscriptionEnd ||
      cancelledDates.includes(date)
    ) {
      return;
    }

    setSelectedDate(date);
    setShowConfirmation(true);
  };

  const handleCancelMeal = () => {
    if (!selectedDate) return;

    setCancelledDates((previous) =>
      previous.includes(selectedDate)
        ? previous
        : [...previous, selectedDate]
    );

    setShowConfirmation(false);
    setToast("Meal is cancelled successfully!");
    setSelectedDate(null);
  };

  const isWithinSubscription = (date) =>
    date >= subscriptionStart && date <= subscriptionEnd;

  const profileDetails = [
    {
      icon: Mail,
      label: "Email Address",
      value: profileData.email,
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: profileData.phone,
    },
    {
      icon: MapPin,
      label: "Delivery Address",
      value: [
        address.house,
        address.area,
        address.city,
        address.state,
        address.pincode,
      ]
        .filter(Boolean)
        .join(", "),
      full: true,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF7F0] px-4 pb-16 pt-16 sm:px-8 sm:pt-15 lg:px-14 xl:px-20">

      <div className="mx-auto w-full max-w-[1600px]">

        {/* PAGE HEADING */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8"
        >
        

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-red-700 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your personal information and daily meals.
          </p>
        </motion.div>

        {/* PROFILE + SUBSCRIPTION */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

          {/* PROFILE CARD */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="overflow-hidden rounded-[24px] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.045)] xl:col-span-7"
          >
            {/* RED PROFILE HEADER */}
            <div className="relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-6 py-8 sm:px-9">

              <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />

              <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">

                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-[4px] border-white/80 bg-white shadow-xl sm:h-28 sm:w-28">
                  {profileData.image ? (
                    <img
                      src={profileData.image}
                      alt={profileData.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-red-700">
                      <UserRound size={42} />
                    </div>
                  )}
                </div>

                <div className="text-center sm:text-left">
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-300">
                    <ShieldCheck size={14} />
                    Verified Customer
                  </div>

                  <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                    {profileData.name}
                  </h2>

                  <p className="mt-1 text-sm text-red-100">
                    Member since{" "}
                    {formatDate(subscriptionStart)}
                  </p>
                </div>

                <div className="sm:ml-auto">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-red-950">
                    <span className="h-2 w-2 rounded-full bg-green-700" />
                    {subscription.status}
                  </span>
                </div>

              </div>
            </div>

            {/* PERSONAL DETAILS */}
            <div className="p-6 sm:p-9">

              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#242424]">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your registered contact and delivery details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {profileDetails.map(
                  ({ icon: Icon, label, value, full }) => (
                    <div
                      key={label}
                      className={`flex min-w-0 items-start gap-3 rounded-xl border border-gray-100 bg-[#FAF7F0]/60 p-4 ${
                        full ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-500">
                          {label}
                        </p>

                        <p className="mt-1 break-words text-sm font-semibold leading-6 text-[#242424]">
                          {value || "Not provided"}
                        </p>
                      </div>
                    </div>
                  )
                )}

              </div>
            </div>
          </motion.section>

          {/* SUBSCRIPTION CARD */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-red-600 via-red-700 to-red-900 p-6 text-white shadow-[0_10px_35px_rgba(153,27,27,0.15)] sm:p-8 xl:col-span-5"
          >

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />

            <div className="relative">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-100">
                    YOUR SUBSCRIPTION
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold">
                    {subscription.planName}
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-amber-300">
                  <Package size={25} />
                </div>
              </div>

              <div className="mt-7 flex items-end gap-2">
                <span className="text-4xl font-extrabold text-amber-300">
                  ₹{subscription.price}
                </span>

                <span className="pb-1 text-sm text-red-100">
                  / {subscription.planType}
                </span>
              </div>

              <div className="my-7 h-px bg-white/20" />

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="text-xs text-red-100">
                    Total Meals
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {subscription.totalMeals}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-red-100">
                    Remaining Meals
                  </p>

                  <p className="mt-1 text-2xl font-bold text-amber-300">
                    {remainingMeals}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-red-100">
                    Cancelled Meals
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {cancelledCount}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-red-100">
                    Meal Type
                  </p>

                  <p className="mt-1 text-base font-bold">
                    {subscription.mealType}
                  </p>
                </div>

              </div>

              <div className="mt-7 rounded-xl border border-white/15 bg-black/10 p-4">

                <div className="flex items-center gap-2 text-amber-300">
                  <CalendarDays size={17} />
                  <span className="text-sm font-bold">
                    Subscription Duration
                  </span>
                </div>

                <p className="mt-3 text-sm text-red-100">
                  {formatDate(subscriptionStart)}
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  to {formatDate(subscriptionEnd)}
                </p>

              </div>

            </div>
          </motion.section>

        </div>

        {/* MEAL CALENDAR */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-7 overflow-hidden rounded-[24px] bg-white shadow-[0_8px_35px_rgba(0,0,0,0.045)]"
        >

          {/* CALENDAR HEADER */}
          <div className="flex flex-col justify-between gap-5 border-b border-gray-100 px-5 py-6 sm:flex-row sm:items-center sm:px-8">

            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700">
                  <CalendarDays size={21} />
                </div>

                <h3 className="text-xl font-extrabold text-[#242424]">
                  Meal Calendar
                </h3>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                Track your meals and manage upcoming cancellations.
              </p>
            </div>

            {/* MONTH NAVIGATION */}
            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-100 bg-[#FAF7F0] p-2 sm:justify-center">

              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700"
              >
                <ChevronLeft size={19} />
              </button>

              <span className="min-w-[145px] text-center text-sm font-bold text-[#242424]">
                {monthName}
              </span>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700"
              >
                <ChevronRight size={19} />
              </button>

            </div>

          </div>

          <div className="p-5 sm:p-8">

            {/* CALENDAR LEGEND */}
            <div className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-3">

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-green-50 text-green-600">
                  <Check size={15} strokeWidth={3} />
                </span>
                <span className="text-xs font-medium text-gray-600">
                  Completed
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-red-600">
                  <X size={15} strokeWidth={3} />
                </span>
                <span className="text-xs font-medium text-gray-600">
                  Cancelled
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-md border border-gray-200 bg-[#FAF7F0]" />
                <span className="text-xs font-medium text-gray-600">
                  Upcoming
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-md border-2 border-red-500 bg-white" />
                <span className="text-xs font-medium text-gray-600">
                  Today
                </span>
              </div>

            </div>

            {/* WEEKDAYS */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-3">

              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div
                    key={day}
                    className="py-2 text-center text-[11px] font-bold uppercase tracking-wide text-gray-400 sm:text-sm"
                  >
                    {day}
                  </div>
                )
              )}

              {/* CALENDAR DATES */}
              {calendarDays.map((day, index) => {
                if (!day) {
                  return <div key={`empty-${index}`} />;
                }

                const date = getLocalDate(
                  new Date(currentYear, currentMonth, day)
                );

                const status = getDateStatus(date);
                const isToday = date === today;
                const withinPlan = isWithinSubscription(date);

                const isClickable =
                  withinPlan &&
                  date >= today &&
                  status !== "cancelled";

                return (
                  <button
                    key={date}
                    type="button"
                    disabled={!isClickable}
                    onClick={() => handleDateClick(day)}
                    aria-label={`${date}, ${status}`}
                    className={`
                      group relative flex min-h-[59px] flex-col items-center justify-center gap-1 rounded-xl border p-1 transition-all duration-200 sm:min-h-[78px] sm:gap-2 sm:p-2
                      ${
                        status === "cancelled"
                          ? "border-red-200 bg-red-50 text-red-600"
                          : status === "completed"
                          ? "border-green-100 bg-green-50/70 text-green-700"
                          : isToday
                          ? "border-2 border-red-500 bg-red-50/50 text-red-700 shadow-sm"
                          : withinPlan
                          ? "border-gray-100 bg-[#FAF7F0] text-[#242424] hover:border-red-300 hover:bg-red-50"
                          : "border-gray-100 bg-gray-50/60 text-gray-300"
                      }
                      ${
                        isClickable
                          ? "cursor-pointer hover:-translate-y-0.5"
                          : "cursor-default"
                      }
                    `}
                  >

                    <span className="text-xs font-bold sm:text-base">
                      {day}
                    </span>

                    {status === "completed" && (
                      <Check
                        size={15}
                        strokeWidth={3}
                        className="text-green-600"
                      />
                    )}

                    {status === "cancelled" && (
                      <X
                        size={15}
                        strokeWidth={3}
                        className="text-red-600"
                      />
                    )}

                    {status === "upcoming" && withinPlan && (
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    )}

                    {isToday && (
                      <span className="absolute -top-1.5 rounded-full bg-red-600 px-1.5 py-0.5 text-[8px] font-bold text-white sm:text-[9px]">
                        TODAY
                      </span>
                    )}

                  </button>
                );
              })}

            </div>

            {/* CALENDAR BOTTOM NOTE */}
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-amber-200/70 bg-amber-50/60 p-4">

              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <p className="text-xs leading-6 text-gray-600 sm:text-sm">
                You can cancel meals for today or upcoming subscription
                dates. Past meals are already marked as completed.
                Cancelled meals cannot be restored from this calendar.
              </p>

            </div>

          </div>
        </motion.section>

        {/* MEAL SUMMARY */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <Check size={23} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Completed Meals
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#242424]">
                {Math.max(
                  0,
                  subscription.totalMeals -
                    cancelledCount -
                    Math.max(
                      0,
                      Array.from(
                        { length: daysInMonth },
                        (_, i) => i + 1
                      ).filter((day) => {
                        const date = getLocalDate(
                          new Date(currentYear, currentMonth, day)
                        );

                        return (
                          date < today &&
                          isWithinSubscription(date) &&
                          !cancelledDates.includes(date)
                        );
                      }).length
                    )
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <X size={23} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Cancelled Meals
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#242424]">
                {cancelledCount}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Utensils size={23} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Remaining Meals
              </p>
              <p className="mt-1 text-xl font-extrabold text-[#242424]">
                {remainingMeals}
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* DYNAMIC MEAL CONFIRMATION MODAL */}
      <MealConfirmation
        isOpen={showConfirmation}
        onClose={() => {
          setShowConfirmation(false);
          setSelectedDate(null);
        }}
        onConfirm={handleCancelMeal}
        selectedDate={selectedDate}
      />

      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 z-[150] flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-xl bg-gradient-to-r from-red-700 to-red-900 px-5 py-4 text-white shadow-xl"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-red-950">
              <Check size={19} strokeWidth={3} />
            </div>

            <div>
              <p className="text-sm font-bold">
                Meal Cancelled
              </p>
              <p className="mt-0.5 text-xs text-red-100">
                {toast}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default Profile;
