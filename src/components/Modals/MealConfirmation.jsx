import { AlertTriangle, CalendarDays } from "lucide-react";
import Modal from "../../ui/Modal";

const MealConfirmation = ({
  isOpen,
  onClose,
  onConfirm,
  selectedDate,
}) => {
  const formattedDate = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={onConfirm}
      title="Cancel Your Meal?"
      description="Please confirm your meal cancellation."
      confirmText="Yes, Cancel Meal"
      cancelText="Keep Meal"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
          <AlertTriangle className="text-red-500" size={22} />
          <p className="text-sm text-gray-300">
            Are you sure you want to cancel this meal?
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/10 p-4">
          <CalendarDays className="text-yellow-500" size={21} />
          <div>
            <p className="text-xs text-gray-400">Selected date</p>
            <p className="mt-1 text-sm font-medium text-white">
              {formattedDate}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default MealConfirmation;