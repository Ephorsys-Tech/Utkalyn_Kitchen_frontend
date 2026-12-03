
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  CalendarDays,
  Utensils,
  Sun,
  Moon,
} from "lucide-react";

import AddSubscriptionModal from "../components/Modal/AddSubscriptionModal";
import EditSubscriptionModal from "../components/Modal/EditSubscriptionModal";

const initialPlans = [
  {
    id: 1,
    name: "Monthly Plan",
    description: "Enjoy freshly prepared meals throughout the month.",
    mealType: "full",
    price: 3299,
    duration: "Monthly",
  },
  {
    id: 2,
    name: "Monthly Plan",
    description: "A convenient monthly lunch subscription.",
    mealType: "lunch",
    price: "",
    duration: "Monthly",
  },
  {
    id: 3,
    name: "Monthly Plan",
    description: "A convenient monthly dinner subscription.",
    mealType: "dinner",
    price: "",
    duration: "Monthly",
  },
  {
    id: 4,
    name: "Weekly Plan",
    description: "Fresh and convenient meals for your week.",
    mealType: "full",
    price: 899,
    duration: "Weekly",
  },
  {
    id: 5,
    name: "Weekly Plan",
    description: "Freshly prepared lunch throughout the week.",
    mealType: "lunch",
    price: "",
    duration: "Weekly",
  },
  {
    id: 6,
    name: "Weekly Plan",
    description: "Freshly prepared dinner throughout the week.",
    mealType: "dinner",
    price: "",
    duration: "Weekly",
  },
  {
    id: 7,
    name: "Weekly Trial Plan",
    description: "Try our freshly prepared meals for a week.",
    mealType: "full",
    price: "",
    duration: "Trial",
  },
  {
    id: 8,
    name: "Weekly Trial Plan",
    description: "Try our lunch service for a week.",
    mealType: "lunch",
    price: "",
    duration: "Trial",
  },
  {
    id: 9,
    name: "Weekly Trial Plan",
    description: "Try our dinner service for a week.",
    mealType: "dinner",
    price: "",
    duration: "Trial",
  },
];

const mealDetails = {
  full: {
    label: "Full Meal",
    sublabel: "Lunch + Dinner",
    icon: Utensils,
  },
  lunch: {
    label: "Lunch Only",
    sublabel: "Lunch",
    icon: Sun,
  },
  dinner: {
    label: "Dinner Only",
    sublabel: "Dinner",
    icon: Moon,
  },
};

const formatPrice = (price) =>
  price === "" || price === null || price === undefined
    ? "Price not set"
    : `₹${Number(price).toLocaleString("en-IN")}`;

const SubscriptionManagement = () => {
  const [plans, setPlans] = useState(initialPlans);
  const [search, setSearch] = useState("");

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const filteredPlans = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return plans;

    return plans.filter((plan) =>
      [
        plan.name,
        plan.description,
        mealDetails[plan.mealType]?.label,
        mealDetails[plan.mealType]?.sublabel,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [plans, search]);

  // ADD PLAN
  const openAddModal = () => {
    setAddModalOpen(true);
  };

  const saveNewPlan = (formData) => {
    setPlans((current) => [
      { ...formData, id: Date.now(), duration: "" },
      ...current,
    ]);

    setAddModalOpen(false);
  };

  // EDIT PLAN
  const openEditModal = (plan) => {
    setEditingPlan(plan);
    setEditModalOpen(true);
  };

  const saveEditedPlan = (formData) => {
    setPlans((current) =>
      current.map((plan) =>
        plan.id === editingPlan.id
          ? { ...plan, ...formData, id: plan.id, duration: plan.duration }
          : plan
      )
    );

    setEditModalOpen(false);
    setEditingPlan(null);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setEditingPlan(null);
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] px-1 py-0 sm:px-1 lg:px-1">
      <div className="mx-auto  space-y-7">
        {/* Header */}
         <header className="mb-3 flex flex-col gap-3 border-b border-[#E9E1D7] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#8A6423] sm:text-2xl">
            Subscription Plans
          </h1>

          <p className="mt-1 text-[11px] text-[#827A70] sm:text-xs">
 Create and manage your meal subscription plans, pricing and
              available meal options.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-red-700 px-4 text-xs font-semibold text-white transition hover:bg-red-800 sm:w-auto"
        >
          <Plus size={15} />
          Add Subscription
        </button>
      </header>
       

        {/* Search and count */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#eee6dc] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-md">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subscription plans..."
              className="w-full rounded-xl border border-[#eee6dc] bg-[#fffdfa] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#a91d24] focus:ring-2 focus:ring-[#a91d24]/10"
            />
          </div>

          <p className="text-sm font-medium text-gray-500">
            <span className="font-bold text-[#292522]">
              {filteredPlans.length}
            </span>{" "}
            plans available
          </p>
        </div>

        {/* Plan cards */}
        {filteredPlans.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPlans.map((plan) => {
              const meal = mealDetails[plan.mealType] || mealDetails.full;
              const MealIcon = meal.icon;

              return (
                <article
                  key={plan.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#eee5da] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#e4c4b9] hover:shadow-xl hover:shadow-[#5c3218]/[0.07]"
                >
                  <div className="h-1.5 bg-gradient-to-r from-[#a91d24] via-[#c56b45] to-[#e5b76e]" />

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#a91d24]">
                        <CalendarDays size={22} />
                      </div>

                      <button
                        type="button"
                        onClick={() => openEditModal(plan)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#eee5da] px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-[#a91d24] hover:bg-[#fff5f2] hover:text-[#a91d24]"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a91d24]">
                        {plan.duration || "Custom Plan"}
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-[#292522]">
                        {plan.name}
                      </h2>
                      <p className="mt-2 min-h-[42px] text-sm leading-6 text-gray-500">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#f0e9df] bg-[#fffdfa] p-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8eee3] text-[#a65b26]">
                        <MealIcon size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#292522]">
                          {meal.label}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {meal.sublabel}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-end justify-between border-t border-dashed border-[#e9e1d8] pt-5">
                      <div>
                        <p className="text-xs font-medium text-gray-400">
                          Plan Price
                        </p>
                        <p
                          className={`mt-1 text-2xl font-bold tracking-tight ${
                            plan.price === "" ? "text-gray-400" : "text-[#a91d24]"
                          }`}
                        >
                          {formatPrice(plan.price)}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#f7f2e9] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#8c6b43]">
                        {plan.mealType === "full"
                          ? "Full"
                          : plan.mealType === "lunch"
                          ? "Lunch"
                          : "Dinner"}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#eee6dc] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#a91d24]">
              <Search size={23} />
            </div>
            <h3 className="mt-4 font-semibold text-[#292522]">
              No plans found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try another search or create a new subscription plan.
            </p>
          </div>
        )}
      </div>

      {/* Separate Add Modal */}
      <AddSubscriptionModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={saveNewPlan}
      />

      {/* Separate Edit Modal */}
      <EditSubscriptionModal
        isOpen={editModalOpen}
        onClose={closeEditModal}
        onSave={saveEditedPlan}
        editingPlan={editingPlan}
      />
    </div>
  );
};

export default SubscriptionManagement;
