
import { useEffect, useState } from "react";
import {
  Utensils,
  IndianRupee,
  Save,
  CalendarDays,
} from "lucide-react";
import Modal from "../../../ui/Modal";

const emptyForm = {
  name: "",
  description: "",
  mealType: "full",
  price: "",
};

const inputClass =
  "h-10 w-full rounded-lg border border-[#DCD3C7] bg-white px-3 text-sm text-[#242424] outline-none transition placeholder:text-[#A09689] focus:border-[#B91C1C] focus:ring-2 focus:ring-red-100";

const labelClass =
  "mb-1.5 block text-xs font-bold text-[#39332D]";

const getDuration = (name) => {
  if (name === "Monthly Plan") return "Monthly";
  if (name === "Weekly Plan") return "Weekly";
  if (name === "Weekly Trial Plan") return "Trial";
  return "";
};

const EditSubscriptionModal = ({
  isOpen,
  onClose,
  onSave,
  editingPlan,
}) => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen && editingPlan) {
      setForm({
        name: editingPlan.name || "",
        description: editingPlan.description || "",
        mealType: editingPlan.mealType || "full",
        price: editingPlan.price ?? "",
      });

      setError("");
    }
  }, [isOpen, editingPlan]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.price !== "" && Number(form.price) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    setSaving(true);

    try {
      await onSave({
        ...editingPlan,
        ...form,
        name: form.name.trim(),
        description: form.description.trim(),
        price: form.price === "" ? "" : Number(form.price),
        duration: getDuration(form.name),
      });
    } catch (err) {
      setError("Unable to update the subscription plan. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Subscription Plan"
      size="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-3 border-b border-[#D6A84F]/50 pb-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#292929] text-[#D6A84F]">
            <Utensils size={19} />
          </span>

          <div>
            <h3 className="text-sm font-extrabold text-[#242424]">
              Subscription information
            </h3>
            <p className="mt-0.5 text-[11px] text-[#71685F]">
              Update the details of your meal subscription plan.
            </p>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            <CalendarDays
              size={13}
              className="mr-1.5 inline text-[#B91C1C]"
            />
            Subscription name *
          </label>

          <select
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Monthly Plan">Monthly Plan</option>
            <option value="Weekly Plan">Weekly Plan</option>
            <option value="Weekly Trial Plan">Weekly Trial Plan</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Plan description *</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Describe this subscription plan..."
            className="w-full resize-none rounded-lg border border-[#DCD3C7] bg-white px-3 py-2.5 text-sm text-[#242424] outline-none transition placeholder:text-[#A09689] focus:border-[#B91C1C] focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label className={labelClass}>Meal option *</label>

          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "full", label: "Full Meal" },
              { value: "lunch", label: "Lunch Only" },
              { value: "dinner", label: "Dinner Only" },
            ].map((meal) => (
              <button
                key={meal.value}
                type="button"
                onClick={() => {
                  setForm((prev) => ({
                    ...prev,
                    mealType: meal.value,
                  }));
                  setError("");
                }}
                className={`h-10 rounded-lg border px-1.5 text-[11px] font-bold transition sm:text-xs ${
                  form.mealType === meal.value
                    ? "border-[#B91C1C] bg-[#B91C1C] text-white shadow-sm"
                    : "border-[#DCD3C7] bg-white text-[#51483F] hover:border-[#D6A84F] hover:bg-[#FBF6E9]"
                }`}
              >
                {meal.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClass}>
            <IndianRupee
              size={13}
              className="mr-1 inline text-[#B91C1C]"
            />
            Subscription price *
          </label>

          <input
            type="number"
            name="price"
            min="0"
            value={form.price}
            onChange={handleChange}
            placeholder="Enter plan price"
            className={inputClass}
          />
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
            disabled={saving || !editingPlan}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#941515] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={15} />
            {saving ? "Updating..." : "Update Plan"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditSubscriptionModal;
