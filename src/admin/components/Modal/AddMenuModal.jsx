
import { useEffect, useState } from "react";
import {
  Utensils,
  Clock3,
  ImagePlus,
  Save,
  CalendarDays,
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

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const mealTypes = [ "Lunch", "Dinner"];

const initialForm = {
  day: "Sunday",
  category: "Veg",
  meal: "Lunch",
  foodName: "",
  description: "",
  image: "",
  deliveryStart: "",
  deliveryEnd: "",
};

const inputClass =
  "h-10 w-full rounded-lg border border-[#DCD3C7] bg-white px-3 text-sm text-[#242424] outline-none transition placeholder:text-[#A09689] focus:border-[#B91C1C] focus:ring-2 focus:ring-red-100";

const labelClass =
  "mb-1.5 block text-xs font-bold text-[#39332D]";

const AddMenuModal = ({ onClose, onSave, editingItem }) => {
  const [form, setForm] = useState(initialForm);
  const [imageName, setImageName] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingItem) {
      setForm({
        day: editingItem.day,
        category: editingItem.category,
        meal: editingItem.meal,
        foodName: editingItem.foodName,
        description: editingItem.description,
        image: editingItem.image || "",
        deliveryStart: editingItem.deliveryStart,
        deliveryEnd: editingItem.deliveryEnd,
      });

      setImageName(editingItem.imageName || "");
    } else {
      setForm(initialForm);
      setImageName("");
    }

    setError("");
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));

      setImageName(file.name);
      setError("");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.day ||
      !form.category ||
      !form.meal ||
      !form.foodName.trim() ||
      !form.description.trim() ||
      !form.image ||
      !form.deliveryStart ||
      !form.deliveryEnd
    ) {
      setError("Please fill in all fields and upload a food image.");
      return;
    }

    if (form.deliveryStart >= form.deliveryEnd) {
      setError("Delivery end time must be later than start time.");
      return;
    }

    setSaving(true);

    try {
      await onSave({
        ...form,
        foodName: form.foodName.trim(),
        description: form.description.trim(),
        imageName,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-3 border-b border-[#D6A84F]/50 pb-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#292929] text-[#D6A84F]">
          <Utensils size={19} />
        </span>

        <div>
          <h3 className="text-sm font-extrabold text-[#242424]">
            Food information
          </h3>
          <p className="mt-0.5 text-[11px] text-[#71685F]">
            Add the meal details to your weekly menu.
          </p>
        </div>
      </div>

      <div>
        <label className={labelClass}>
          <CalendarDays
            size={13}
            className="mr-1.5 inline text-[#B91C1C]"
          />
          Select day *
        </label>

        <div className="grid grid-cols-7 gap-1.5">
          {days.map((day, index) => (
            <button
              key={day}
              type="button"
              onClick={() => {
                setForm((prev) => ({ ...prev, day }));
                setError("");
              }}
              className={`h-9 rounded-lg border text-[11px] font-bold transition ${
                form.day === day
                  ? "border-[#B91C1C] bg-[#B91C1C] text-white shadow-sm"
                  : "border-[#DCD3C7] bg-white text-[#51483F] hover:border-[#D6A84F] hover:bg-[#FBF6E9]"
              }`}
            >
              {dayLabels[index]}
            </button>
          ))}
        </div>

        <p className="mt-1.5 text-[10px] font-semibold text-[#8A6423]">
          Selected day: {form.day}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Food category *</label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Meal type *</label>

          <select
            name="meal"
            value={form.meal}
            onChange={handleChange}
            className={inputClass}
          >
            {mealTypes.map((meal) => (
              <option key={meal} value={meal}>
                {meal}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Food name *</label>

        <input
          type="text"
          name="foodName"
          value={form.foodName}
          onChange={handleChange}
          placeholder="e.g. Paneer Butter Masala"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Food description *</label>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Describe the ingredients, taste and preparation..."
          className="w-full resize-none rounded-lg border border-[#DCD3C7] bg-white px-3 py-2.5 text-sm text-[#242424] outline-none transition placeholder:text-[#A09689] focus:border-[#B91C1C] focus:ring-2 focus:ring-red-100"
        />
      </div>

      <div>
        <label className={labelClass}>Food image *</label>

        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#CDBB9F] bg-[#FAF8F3] p-3 transition hover:border-[#B91C1C] hover:bg-[#FBF6E9]">
          {form.image ? (
            <img
              src={form.image}
              alt="Food preview"
              className="h-16 w-20 shrink-0 rounded-md border border-[#DCD3C7] object-cover"
            />
          ) : (
            <span className="flex h-16 w-20 shrink-0 items-center justify-center rounded-md bg-[#292929] text-[#D6A84F]">
              <ImagePlus size={22} />
            </span>
          )}

          <span className="min-w-0 flex-1">
            <span className="block text-xs font-bold text-[#292929]">
              {form.image ? "Change food image" : "Choose food image"}
            </span>

            <span className="mt-1 block text-[10px] text-[#71685F]">
              PNG, JPG or WEBP · Maximum 5 MB
            </span>

            {imageName && (
              <span className="mt-1 block max-w-full truncate text-[10px] font-semibold text-[#B91C1C]">
                {imageName}
              </span>
            )}
          </span>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>
      </div>

      <div className="rounded-lg border border-[#E4D9C8] bg-[#FAF8F3] p-3">
        <div className="mb-3 flex items-center gap-2">
          <Clock3 size={15} className="text-[#B91C1C]" />
          <h4 className="text-xs font-bold text-[#292929]">
            Delivery time
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Start time *</label>

            <input
              type="time"
              name="deliveryStart"
              value={form.deliveryStart}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>End time *</label>

            <input
              type="time"
              name="deliveryEnd"
              value={form.deliveryEnd}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-2 border-t border-[#D6A84F]/50 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-lg border border-[#DCD3C7] bg-white px-4 text-xs font-bold text-[#51483F] transition hover:bg-[#F5F2EC]"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#941515] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Save size={15} />
          {saving
            ? "Saving..."
            : editingItem
              ? "Update Menu"
              : "Save Menu"}
        </button>
      </div>
    </form>
  );
};

export default AddMenuModal;
