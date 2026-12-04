
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  CalendarRange,
  Check,
} from "lucide-react";

const MealConfirmation = ({
  selectedDate,
  selectedDates = [],
  availableDates = [],
  onSelectDates,
}) => {
  const [mode, setMode] = useState("single");
  const [singleDate, setSingleDate] = useState(selectedDate || "");
  const [startDate, setStartDate] = useState(selectedDate || "");
  const [endDate, setEndDate] = useState(selectedDate || "");

  const availableDateSet = useMemo(
    () => new Set(availableDates),
    [availableDates]
  );

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    const initialDate =
      selectedDate && availableDateSet.has(selectedDate)
        ? selectedDate
        : availableDates[0] || "";

    setMode("single");
    setSingleDate(initialDate);
    setStartDate(initialDate);
    setEndDate(initialDate);
  }, [selectedDate, availableDates, availableDateSet]);

  const rangeDates = useMemo(() => {
    if (!startDate || !endDate || endDate < startDate) return [];

    return availableDates.filter(
      (date) => date >= startDate && date <= endDate
    );
  }, [availableDates, startDate, endDate]);

  const canApply =
    mode === "single"
      ? Boolean(singleDate && availableDateSet.has(singleDate))
      : rangeDates.length > 0;

  const handleApply = () => {
    if (!canApply) return;

    onSelectDates(
      mode === "single" ? [singleDate] : rangeDates
    );
  };

  const selectedCount = selectedDates.length;

  return (
    <div className="space-y-4">
      {/* Deadline */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-2.5">
        <AlertTriangle
          size={16}
          className="mt-0.5 shrink-0 text-amber-600"
        />

        <p className="text-xs leading-relaxed text-[#806B49]">
          <span className="font-semibold text-[#79531B]">
            Cancellation policy:{" "}
          </span>
          Meals must be cancelled at least one day before the
          scheduled date. Only eligible upcoming dates are available.
        </p>
      </div>

      {/* Selection Type */}
      <div>
        <p className="mb-2 text-sm font-semibold text-[#39332F]">
          Cancellation type
        </p>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F7F4EF] p-1">
          <button
            type="button"
            onClick={() => setMode("single")}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              mode === "single"
                ? "bg-white text-red-600 shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <CalendarDays size={16} />
            Single date
          </button>

          <button
            type="button"
            onClick={() => setMode("range")}
            className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              mode === "range"
                ? "bg-white text-red-600 shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <CalendarRange size={16} />
            Date range
          </button>
        </div>
      </div>

      {/* Single Date */}
      {mode === "single" && (
        <div>
          <label
            htmlFor="single-meal-date"
            className="mb-2 block text-sm font-medium text-[#39332F]"
          >
            Select meal date
          </label>

          <select
            id="single-meal-date"
            value={singleDate}
            onChange={(event) => setSingleDate(event.target.value)}
            className="w-full rounded-lg border border-[#E8DED3] bg-white px-3 py-2.5 text-sm text-[#39332F] outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
          >
            <option value="">Choose a date</option>

            {availableDates.map((date) => (
              <option key={date} value={date}>
                {formatDate(date)}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Date Range */}
      {mode === "range" && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="meal-start-date"
              className="mb-2 block text-sm font-medium text-[#39332F]"
            >
              From date
            </label>

            <input
              id="meal-start-date"
              type="date"
              value={startDate}
              min={availableDates[0] || undefined}
              max={availableDates[availableDates.length - 1] || undefined}
              onChange={(event) => {
                const value = event.target.value;
                setStartDate(value);

                if (endDate && value > endDate) {
                  setEndDate(value);
                }
              }}
              className="w-full min-w-0 rounded-lg border border-[#E8DED3] bg-white px-2 py-2.5 text-sm text-[#39332F] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <div>
            <label
              htmlFor="meal-end-date"
              className="mb-2 block text-sm font-medium text-[#39332F]"
            >
              To date
            </label>

            <input
              id="meal-end-date"
              type="date"
              value={endDate}
              min={startDate || availableDates[0] || undefined}
              max={availableDates[availableDates.length - 1] || undefined}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full min-w-0 rounded-lg border border-[#E8DED3] bg-white px-2 py-2.5 text-sm text-[#39332F] outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <p className="col-span-2 text-xs text-gray-500">
            Eligible dates between the selected dates will be included.
            Already cancelled dates will be skipped.
          </p>
        </div>
      )}

      {/* Apply */}
      <button
        type="button"
        onClick={handleApply}
        disabled={!canApply}
        className="w-full rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
      >
        Apply Selection
      </button>

      {/* Selection Summary */}
      <div className="border-t border-[#EEE7DF] pt-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-[#39332F]">
            Selected dates
          </p>

          <span className="text-sm font-semibold text-red-600">
            {selectedCount} selected
          </span>
        </div>

        {selectedCount > 0 ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {selectedDates.map((date) => (
              <span
                key={date}
                className="inline-flex items-center gap-1.5 rounded-md border border-red-100 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700"
              >
                <Check size={13} />
                {formatDate(date)}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1 text-xs text-gray-400">
            No dates selected yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default MealConfirmation;
