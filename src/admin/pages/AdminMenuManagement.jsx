import { useMemo, useState } from "react";
import {
  Plus,
  Utensils,
  Sun,
  Moon,
  Pencil,
  Trash2,
  Clock3,
  Search,
  Leaf,
  Drumstick,
  Image as ImageIcon,
  CalendarDays,
} from "lucide-react";

import Modal from "../../ui/Modal";
import AddMenuModal from "../components/Modal/AddMenuModal";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const mealColumns = [
  { category: "Veg", meal: "Lunch", label: "Lunch", icon: Sun },
  { category: "Veg", meal: "Dinner", label: "Dinner", icon: Moon },
  { category: "Non-Veg", meal: "Lunch", label: "Lunch", icon: Sun },
  { category: "Non-Veg", meal: "Dinner", label: "Dinner", icon: Moon },
];

const categoryConfig = {
  Veg: {
    icon: Leaf,
    color: "text-green-700",
    background: "bg-green-50",
    border: "border-green-100",
  },
  "Non-Veg": {
    icon: Drumstick,
    color: "text-red-700",
    background: "bg-red-50",
    border: "border-red-100",
  },
};

const MenuItemCard = ({ item, onEdit, onDelete, getTime, compact = false }) => {
  return (
    <div
      className={`rounded-lg border border-[#EEE7DE] bg-white transition hover:border-[#D9B8A8] ${
        compact ? "p-2" : "p-2.5"
      }`}
    >
      <div className="flex min-w-0 gap-2">
        <div
          className={`shrink-0 overflow-hidden rounded-md bg-[#F8F5EF] ${
            compact ? "h-9 w-10" : "h-12 w-14"
          }`}
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.foodName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[#B5A999]">
              <ImageIcon size={compact ? 14 : 17} />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4
            className={`break-words font-bold leading-4 text-[#302B26] ${
              compact ? "text-[10px]" : "text-xs"
            }`}
          >
            {item.foodName}
          </h4>

          {item.description && (
            <p
              className={`mt-1 line-clamp-2 leading-4 text-[#92887D] ${
                compact ? "text-[9px]" : "text-[10px]"
              }`}
            >
              {item.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-[#F1EDE7] pt-1.5">
        <span className="inline-flex items-center gap-1 text-[9px] font-medium text-[#827A70]">
          <Clock3 size={10} className="shrink-0 text-[#B91C1C]" />
          {getTime(item.deliveryStart)} – {getTime(item.deliveryEnd)}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(item)}
            aria-label={`Edit ${item.foodName}`}
            className="rounded-md p-1 text-[#827A70] transition hover:bg-red-50 hover:text-[#B91C1C]"
          >
            <Pencil size={11} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(item.id)}
            aria-label={`Delete ${item.foodName}`}
            className="rounded-md p-1 text-[#A69B8E] transition hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 size={11} />
          </button>
        </div>
      </div>
    </div>
  );
};

const EmptyMeal = ({ compact = false }) => (
  <div
    className={`flex items-center justify-center rounded-lg border border-dashed border-[#E7DFD5] bg-[#FCFAF6] px-1.5 text-center ${
      compact ? "min-h-[35px] py-2" : "min-h-[55px] py-3"
    }`}
  >
    <span className="text-[9px] text-[#A69B8E]">No menu added</span>
  </div>
);

const MobileDayCard = ({
  day,
  index,
  items,
  onEdit,
  onDelete,
  getTime,
}) => {
  const getItems = (category, meal) =>
    items.filter(
      (item) =>
        item.day === day &&
        item.category === category &&
        item.meal === meal
    );

  return (
    <article className="overflow-hidden rounded-xl border border-[#EAE2D8] bg-white shadow-[0_2px_10px_rgba(50,35,20,0.025)]">
      <div className="flex items-center justify-between border-b border-[#EEE8E0] bg-[#FCFAF6] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-[9px] font-bold text-[#B91C1C]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="text-xs font-bold text-[#302B26]">{day}</h3>
        </div>

        <span className="text-[9px] font-medium text-[#A0968B]">
          Daily menu
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 p-2">
        {["Veg", "Non-Veg"].map((category) => {
          const config = categoryConfig[category];
          const CategoryIcon = config.icon;

          return (
            <div
              key={category}
              className={`min-w-0 overflow-hidden rounded-lg border ${config.border}`}
            >
              <div
                className={`flex items-center justify-center gap-1 px-1 py-2 ${config.background}`}
              >
                <CategoryIcon size={12} className={config.color} />

                <span
                  className={`text-[10px] font-bold ${config.color}`}
                >
                  {category}
                </span>
              </div>

              <div className="space-y-2 p-1.5">
                {["Lunch", "Dinner"].map((meal) => {
                  const Icon = meal === "Lunch" ? Sun : Moon;
                  const mealItems = getItems(category, meal);

                  return (
                    <div key={meal} className="min-w-0">
                      <div className="mb-1 flex items-center gap-1">
                        <Icon size={10} className="text-[#A17B50]" />

                        <span className="text-[9px] font-bold uppercase tracking-wide text-[#665C52]">
                          {meal}
                        </span>
                      </div>

                      {mealItems.length ? (
                        <div className="space-y-1.5">
                          {mealItems.map((item) => (
                            <MenuItemCard
                              key={item.id}
                              item={item}
                              onEdit={onEdit}
                              onDelete={onDelete}
                              getTime={getTime}
                              compact
                            />
                          ))}
                        </div>
                      ) : (
                        <EmptyMeal compact />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
};

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase();

    return menuItems.filter((item) => {
      // Exclude old Breakfast records from the current menu display.
      if (item.meal !== "Lunch" && item.meal !== "Dinner") return false;

      const matchesSearch =
        !term ||
        (item.foodName || "").toLowerCase().includes(term) ||
        (item.description || "").toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [menuItems, search, categoryFilter]);

  const openAddModal = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleSaveMenu = (formData) => {
    if (editingItem) {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...formData, id: editingItem.id }
            : item
        )
      );
    } else {
      const existingItem = menuItems.find(
        (item) =>
          item.day === formData.day &&
          item.category === formData.category &&
          item.meal === formData.meal
      );

      if (existingItem) {
        const shouldReplace = window.confirm(
          `A ${formData.category} ${formData.meal} menu already exists for ${formData.day}. Replace it?`
        );

        if (!shouldReplace) return;

        setMenuItems((prev) =>
          prev.map((item) =>
            item.id === existingItem.id
              ? { ...formData, id: existingItem.id }
              : item
          )
        );
      } else {
        setMenuItems((prev) => [
          ...prev,
          { ...formData, id: Date.now().toString() },
        ]);
      }
    }

    closeModal();
  };

  const handleDeleteMenu = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?"
    );

    if (!confirmed) return;

    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getTime = (time) => {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const visibleMenuItems = menuItems.filter(
    (item) => item.meal === "Lunch" || item.meal === "Dinner"
  );

  const totalItems = visibleMenuItems.length;

  const vegItems = visibleMenuItems.filter(
    (item) => item.category === "Veg"
  ).length;

  const nonVegItems = visibleMenuItems.filter(
    (item) => item.category === "Non-Veg"
  ).length;

  const getMealItems = (day, category, meal) =>
    filteredItems.filter(
      (item) =>
        item.day === day &&
        item.category === category &&
        item.meal === meal
    );

  return (
    <main className="min-h-screen bg-[#F5F2EC] px-3 py-0 text-[#242424] sm:px-5 sm:py-0 lg:px-1">
      {/* PAGE HEADER */}
      <header className="mb-4 flex flex-col gap-3 border-b border-[#E9E1D7] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#8A6423] sm:text-2xl">
            Utkalyn Kitchen Menu
          </h1>

          <p className="mt-1 text-[11px] text-[#827A70] sm:text-xs">
            Manage your weekly lunch and dinner menu.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-red-700 px-4 text-xs font-semibold text-white transition hover:bg-red-800 sm:w-auto"
        >
          <Plus size={15} />
          Add Menu
        </button>
      </header>

      {/* COMPACT SUMMARY CARDS */}
      <section className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2.5 sm:gap-3 sm:px-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#B91C1C] sm:h-9 sm:w-9">
            <Utensils size={15} />
          </span>

          <div className="min-w-0">
            <p className="truncate text-[9px] font-medium text-[#92887D] sm:text-[11px]">
              Total Items
            </p>
            <p className="mt-0.5 text-base font-bold leading-none text-[#292521] sm:text-lg">
              {totalItems}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2.5 sm:gap-3 sm:px-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700 sm:h-9 sm:w-9">
            <Leaf size={15} />
          </span>

          <div className="min-w-0">
            <p className="truncate text-[9px] font-medium text-[#92887D] sm:text-[11px]">
              Veg Items
            </p>
            <p className="mt-0.5 text-base font-bold leading-none text-[#292521] sm:text-lg">
              {vegItems}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#EAE3D9] bg-white px-2.5 py-2.5 sm:gap-3 sm:px-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 sm:h-9 sm:w-9">
            <Drumstick size={15} />
          </span>

          <div className="min-w-0">
            <p className="truncate text-[9px] font-medium text-[#92887D] sm:text-[11px]">
              Non-Veg Items
            </p>
            <p className="mt-0.5 text-base font-bold leading-none text-[#292521] sm:text-lg">
              {nonVegItems}
            </p>
          </div>
        </div>
      </section>

      {/* SCHEDULE HEADING AND FILTERS */}
      <section className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays size={16} className="text-[#B91C1C]" />

            <h2 className="text-sm font-bold text-[#39332D]">
              Weekly Meal Schedule
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-[#94897D] sm:text-xs">
            Veg and Non-Veg lunch and dinner · Sunday to Saturday
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <div className="relative min-w-0 flex-1 sm:w-52">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#A69B8E]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food..."
              className="h-9 w-full rounded-lg border border-[#E8E1D7] bg-white pl-9 pr-3 text-xs outline-none transition focus:border-[#B91C1C]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#E8E1D7] bg-white px-3 text-xs font-medium text-[#51483F] outline-none focus:border-[#B91C1C] sm:w-36"
          >
            <option value="All">All Categories</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </div>
      </section>

      {/* MOBILE VIEW: DAY CARDS */}
      <section className="space-y-3 lg:hidden">
        {days.map((day, index) => (
          <MobileDayCard
            key={day}
            day={day}
            index={index}
            items={filteredItems}
            onEdit={openEditModal}
            onDelete={handleDeleteMenu}
            getTime={getTime}
          />
        ))}
      </section>

      {/* DESKTOP VIEW: SINGLE GROUPED TABLE */}
      <section className="hidden overflow-hidden rounded-xl border border-[#E5DDD2] bg-white shadow-[0_3px_15px_rgba(50,35,20,0.025)] lg:block">
        <div className="flex items-center justify-between border-b border-[#EEE9E1] px-4 py-3">
          <div>
            <h3 className="text-xs font-bold text-[#39332D]">
              Weekly Menu Overview
            </h3>
            <p className="mt-0.5 text-[10px] text-[#94897D]">
              All seven days · Four meal slots
            </p>
          </div>

          <span className="text-[10px] text-[#94897D]">
            {filteredItems.length} items shown
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-left">
            <thead className="">
              <tr className=" text-white bg-[#B91C1C] ">
                <th
                  rowSpan={2}
                  className="text-black bg-[#fffafa] w-[135px] border-b border-r border-white/15 px-4 py-3 text-[10px] font-bold uppercase tracking-wider"
                >
                  Day
                </th>

                <th
                  colSpan={2}
                  className="border-b border-r border-white/15 px-3 py-2.5 text-center"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
                    <Leaf size={13} />
                    Veg
                  </span>
                </th>

                <th
                  colSpan={2}
                  className="border-b border-white/15 px-3 py-2.5 text-center"
                >
                  <span className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
                    <Drumstick size={13} />
                    Non-Veg
                  </span>
                </th>
              </tr>

              <tr className="">
                {mealColumns.map((column, index) => {
                  const Icon = column.icon;

                  return (
                    <th
                      key={`${column.category}-${column.meal}`}
                      className={`border-b border-r border-[#EEE9E1] px-3 py-2.5 text-center last:border-r-0 ${
                        index === 2 ? "border-l-2 border-l-[#E1D4C6]" : ""
                      }`}
                    >
                      <span className="inline-flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#d7c645]">
                        <Icon size={12} className="text-[#d5a9a9]" />
                        {column.label}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody>
              {days.map((day, index) => (
                <tr
                  key={day}
                  className="align-top transition-colors hover:bg-[#FCFAF6]/60"
                >
                  <td className="border-b border-r border-[#EEE9E1] bg-[#FCFAF6]/70 px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[10px] font-bold text-[#B91C1C]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-xs font-semibold text-[#39332D]">
                        {day}
                      </span>
                    </div>
                  </td>

                  {mealColumns.map((column, columnIndex) => {
                    const items = getMealItems(
                      day,
                      column.category,
                      column.meal
                    );

                    return (
                      <td
                        key={`${column.category}-${column.meal}`}
                        className={`w-[220px] min-w-[220px] border-b border-r border-[#EEE9E1] p-2.5 align-top last:border-r-0 ${
                          columnIndex === 2
                            ? "border-l-2 border-l-[#E1D4C6]"
                            : ""
                        }`}
                      >
                        {items.length ? (
                          <div className="space-y-2">
                            {items.map((item) => (
                              <MenuItemCard
                                key={item.id}
                                item={item}
                                onEdit={openEditModal}
                                onDelete={handleDeleteMenu}
                                getTime={getTime}
                              />
                            ))}
                          </div>
                        ) : (
                          <EmptyMeal />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#EEE9E1] bg-[#FCFAF6] px-4 py-3">
          <p className="text-[10px] text-[#827A70]">
            Showing{" "}
            <strong className="text-[#292521]">{filteredItems.length}</strong>{" "}
            of{" "}
            <strong className="text-[#292521]">{totalItems}</strong> menu items
          </p>

          <p className="text-[9px] font-bold tracking-[0.12em] text-[#B91C1C]">
            UTKALYN KITCHEN
          </p>
        </div>
      </section>

      {/* MOBILE FOOTER COUNT */}
      <p className="mt-3 text-center text-[10px] text-[#94897D] lg:hidden">
        Showing {filteredItems.length} of {totalItems} menu items
      </p>

      {/* ADD / EDIT MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingItem ? "Edit Menu Item" : "Add New Menu"}
        size="max-w-[560px]"
      >
        <AddMenuModal
          onClose={closeModal}
          onSave={handleSaveMenu}
          editingItem={editingItem}
        />
      </Modal>
    </main>
  );
};

export default MenuManagement;