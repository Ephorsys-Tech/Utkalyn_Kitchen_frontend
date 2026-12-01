
import { useMemo } from "react";
import {
  AlertTriangle,
  CalendarDays,
  Check,
  X,
  Utensils,
  ChevronRight,
} from "lucide-react";

const MealConfirmation = ({
  isOpen,
  onClose,
  onConfirm,
  selectedDate,
  selectedDates = [],
  availableDates = [],
  onToggleDate,
}) => {
  const selectedCount = selectedDates.length;

  const selectedDateLabels = useMemo(
    () => new Set(selectedDates),
    [selectedDates]
  );

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const handleConfirm = () => {
    if (selectedCount === 0) return;
    onConfirm();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#FAF7F0]/85 px-3 py-5 backdrop-blur-md sm:px-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="meal-cancel-title"
        className="relative my-auto flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#F0E5D8] bg-white shadow-[0_20px_70px_rgba(80,45,25,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative shrink-0 border-b border-[#F3EAE1] bg-gradient-to-br from-[#FFF9F2] via-white to-[#FFF4F1] px-5 py-5 sm:px-7 sm:py-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F0E5D8] bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:right-6 sm:top-5"
          >
            <X size={18} />
          </button>

          <div className="flex items-center gap-3 pr-10">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-100">
              <Utensils size={23} />
            </div>

            <div>
              <h2
                id="meal-cancel-title"
                className="text-lg font-bold tracking-tight text-[#292522] sm:text-xl"
              >
                Cancel Your Meals
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                Manage the dates when you won't need a meal.
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {/* Cancellation Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#F3DFA8] bg-[#FFFBEB] p-3.5 sm:p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B7791F]">
              <AlertTriangle size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#79531B]">
                Cancellation deadline
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#806B49] sm:text-sm">
                Meals must be cancelled at least one day before
                the scheduled meal date. For example, on November
                30, you can cancel December 1, but not today's meal.
              </p>
            </div>
          </div>

          {/* Selection Heading */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#292522] sm:text-base">
                Select meal dates
              </h3>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Choose one or multiple upcoming dates.
              </p>
            </div>

            <div className="shrink-0 rounded-full border border-red-100 bg-red-50 px-3 py-1.5">
              <span className="text-xs font-bold text-red-600 sm:text-sm">
                {selectedCount} selected
              </span>
            </div>
          </div>

          {/* Date List */}
          <div className="max-h-64 space-y-2 overflow-y-auto overscroll-contain pr-1">
            {availableDates.length > 0 ? (
              availableDates.map((date) => {
                const isSelected = selectedDateLabels.has(date);

                return (
                  <button
                    key={date}
                    type="button"
                    onClick={() => onToggleDate?.(date)}
                    aria-pressed={isSelected}
                    className={`group flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all duration-200 sm:p-3.5 ${
                      isSelected
                        ? "border-red-300 bg-[#FFF5F3] shadow-sm"
                        : "border-[#EEE9E2] bg-white hover:border-red-200 hover:bg-[#FFFAF8]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? "bg-red-100 text-red-600"
                            : "bg-[#F8F5F0] text-gray-500 group-hover:bg-red-50 group-hover:text-red-500"
                        }`}
                      >
                        <CalendarDays size={19} />
                      </div>

                      <div className="min-w-0">
                        <p
                          className={`truncate text-sm font-semibold ${
                            isSelected ? "text-red-700" : "text-[#39332F]"
                          }`}
                        >
                          {formatDate(date)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-gray-400">
                          Meal cancellation date
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all ${
                        isSelected
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-[#D8D2CA] bg-white"
                      }`}
                    >
                      {isSelected && <Check size={15} strokeWidth={3} />}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-[#E8DED3] bg-[#FCFAF7] px-4 py-9 text-center">
                <CalendarDays
                  size={28}
                  className="mx-auto text-gray-300"
                />
                <p className="mt-3 text-sm font-semibold text-gray-600">
                  No upcoming dates available
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  There are currently no eligible dates to cancel.
                </p>
              </div>
            )}
          </div>

          {/* Selected Summary */}
          <div className="rounded-2xl border border-[#EEE7DF] bg-[#FCFAF7] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#39332F]">
                  Selected meals
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Review your cancellation dates.
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5EDE4] text-[#A94F0B]">
                <Utensils size={19} />
              </div>
            </div>

            {selectedCount > 0 ? (
              <div className="mt-3 space-y-2 border-t border-[#EEE7DF] pt-3">
                {selectedDates.map((date) => (
                  <div
                    key={date}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-gray-600">
                      {formatDate(date)}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-red-600">
                      Selected <Check size={13} />
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 border-t border-[#EEE7DF] pt-3 text-xs text-gray-400">
                Select at least one date to continue.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-[#F0E8E0] bg-[#FFFEFC] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-[#E8DED3] bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#F8F5F0] sm:w-auto"
          >
            Go Back
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={selectedCount === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_5px_14px_rgba(220,38,38,0.16)] transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none sm:w-auto"
          >
            Confirm Cancellation ({selectedCount})
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MealConfirmation;
