import { useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'
import {
  CalendarDays,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Utensils,
  Package,
  AlertCircle
} from 'lucide-react'

import { getLocalDate, toDateKey } from './dateUtils'
import MealConfirmation from '../../components/Modals/MealConfirmation'
import Modal from '../../ui/Modal'
import api from '../../redux/services/api'
import { fetchCustomerSubscriptions } from '../../redux/features/customerSubscription/customerSubscriptionThunk'

const CalendarTab = ({
  subscriptions = [],
  subscription = {},
  selectedSubscriptionId,
  onSelectSubscription
}) => {
  const dispatch = useDispatch()

  const today = getLocalDate()

  const cancelledDates = Array.isArray(subscription?.skippedDates)
    ? subscription.skippedDates
    : []

  const [selectedDates, setSelectedDates] = useState([])
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [showConfirmation, setShowConfirmation] = useState(false)

  const subscriptionStart = toDateKey(subscription.startDate)
  const subscriptionEnd = toDateKey(subscription.currentEndDate)

  const monthName = new Date(currentYear, currentMonth).toLocaleDateString(
    'en-IN',
    {
      month: 'long',
      year: 'numeric'
    }
  )

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()

  const firstDay = new Date(currentYear, currentMonth, 1).getDay()

  const calendarDays = useMemo(
    () => [
      ...Array(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1)
    ],
    [firstDay, daysInMonth]
  )

  const cancelledCount = cancelledDates.length

  const remainingMeals = Math.max(
    0,
    Number(
      subscription.remainingServiceDays ?? subscription.totalServiceDays ?? 0
    )
  )

  const completedCount = calendarDays.filter(day => {
    if (!day) return false

    const date = getLocalDate(new Date(currentYear, currentMonth, day))

    return (
      date < today &&
      date >= subscriptionStart &&
      date <= subscriptionEnd &&
      !cancelledDates.includes(date)
    )
  }).length

  // Upcoming dates available for selection inside the confirmation modal.
  const upcomingAvailableDates = useMemo(() => {
    if (!subscriptionStart || !subscriptionEnd) return []

    const dates = []

    const start = new Date(`${subscriptionStart}T00:00:00`)
    const end = new Date(`${subscriptionEnd}T00:00:00`)

    const tomorrow = new Date(`${today}T00:00:00`)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const cursor = new Date(Math.max(start.getTime(), tomorrow.getTime()))

    while (cursor <= end) {
      const date = getLocalDate(cursor)

      if (!cancelledDates.includes(date)) {
        dates.push(date)
      }

      cursor.setDate(cursor.getDate() + 1)
    }

    return dates
  }, [subscriptionStart, subscriptionEnd, today, cancelledDates])

  const changeMonth = direction => {
    const nextDate = new Date(currentYear, currentMonth + direction, 1)

    setCurrentMonth(nextDate.getMonth())
    setCurrentYear(nextDate.getFullYear())
  }

  const isWithinSubscription = date =>
    Boolean(subscriptionStart) &&
    Boolean(subscriptionEnd) &&
    date >= subscriptionStart &&
    date <= subscriptionEnd

  // Full validation for a date that can actually be skipped.
  const canCancelDate = date =>
    Boolean(subscription?._id) &&
    subscription.status === 'active' &&
    subscription.paymentStatus === 'paid' &&
    subscription.skipPolicy?.allowed === true &&
    date > today &&
    isWithinSubscription(date) &&
    !cancelledDates.includes(date)

  // Allows an upcoming in-plan date to receive a click even when
  // the plan does not allow skipping. The handler then shows the reason.
  const canAttemptSkip = date =>
    Boolean(subscription?._id) &&
    date > today &&
    isWithinSubscription(date) &&
    !cancelledDates.includes(date)

  const getDateStatus = date => {
    if (!date || !isWithinSubscription(date)) return 'outside'

    if (cancelledDates.includes(date)) return 'cancelled'

    if (date <= today) return 'completed'

    return 'upcoming'
  }

  // Show the reason when a customer clicks a date that cannot be skipped.
  const handleDateClick = day => {
    if (!day) return

    const date = getLocalDate(new Date(currentYear, currentMonth, day))

    if (!subscription?._id) {
      toast.error('Please select a subscription first.')
      return
    }

    if (!isWithinSubscription(date)) {
      toast.error('This date is outside your subscription period.')
      return
    }

    if (date <= today) {
      toast.error('Today and past meals cannot be skipped.')
      return
    }

    if (cancelledDates.includes(date)) {
      toast.error('This meal date has already been skipped.')
      return
    }

    if (subscription.skipPolicy?.allowed !== true) {
      toast.error(
        'Meal skipping is not available for your current subscription plan.'
      )
      return
    }

    if (subscription.status !== 'active') {
      toast.error('Only active subscriptions can skip meal dates.')
      return
    }

    if (subscription.paymentStatus !== 'paid') {
      toast.error(
        'Please complete your subscription payment before skipping meals.'
      )
      return
    }

    const maxSkipDays = Number(subscription.skipPolicy?.maxSkipDays ?? 0)

    const usedSkipDays = Number(subscription.skipUsage?.usedSkipDays ?? 0)

    const remainingSkipDays = Math.max(0, maxSkipDays - usedSkipDays)

    if (remainingSkipDays <= 0) {
      toast.error(
        'You have used all the skip days available in this subscription.'
      )
      return
    }

    const advanceNoticeDays = Math.max(
      0,
      Number(subscription.skipPolicy?.advanceNoticeDays ?? 1)
    )

    const earliestAllowedDate = new Date(`${today}T00:00:00`)
    earliestAllowedDate.setDate(
      earliestAllowedDate.getDate() + advanceNoticeDays
    )

    const earliestAllowedDateKey = getLocalDate(earliestAllowedDate)

    if (date < earliestAllowedDateKey) {
      toast.error(
        `Please request a meal skip at least ${advanceNoticeDays} day(s) in advance.`
      )
      return
    }

    if (!canCancelDate(date)) {
      toast.error('This meal date cannot be skipped.')
      return
    }

    setSelectedDates([date])
    setShowConfirmation(true)
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    setSelectedDates([])
  }

  // Save skipped dates to the selected subscription in the backend.
  const handleCancelMeal = async () => {
    const validDates = selectedDates.filter(canCancelDate)

    if (!selectedSubscriptionId || validDates.length === 0) {
      toast.error('Please select at least one valid meal date.')
      return
    }

    try {
      const response = await api.post(
        `/customer/subscriptions/${selectedSubscriptionId}/skips`,
        { dates: validDates },
        { withCredentials: true }
      )

      await dispatch(fetchCustomerSubscriptions()).unwrap()

      setShowConfirmation(false)
      setSelectedDates([])

      toast.success(
        response?.data?.message ||
          `${validDates.length} meal date(s) skipped successfully.`
      )
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Unable to skip selected meal dates.'
      )
    }
  }

  return (
    <>
      <section className='overflow-hidden rounded-2xl bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)] sm:rounded-[24px]'>
        <div className='flex flex-col justify-between gap-4 border-b border-gray-100 px-4 py-5 sm:flex-row sm:items-center sm:px-8'>
          <div>
            <div className='flex items-center gap-2'>
              <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-700'>
                <CalendarDays size={19} />
              </div>

              <h3 className='text-lg font-extrabold text-[#242424] sm:text-xl'>
                Meal Calendar
              </h3>
            </div>

            <p className='mt-1.5 text-[10px] text-gray-500 sm:text-sm'>
              Select a subscription to view its meal calendar.
            </p>

            {subscriptions.length > 0 && (
              <div className='mt-4 max-w-sm rounded-xl border border-green-200 bg-green-50/80 p-3.5 shadow-sm'>
                <div className='mb-2.5 flex items-center gap-2'>
                  <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 text-white'>
                    <Package size={16} />
                  </div>

                  <div>
                    <label
                      htmlFor='subscription-select'
                      className='block text-xs font-extrabold text-green-900'
                    >
                      Select Your Subscription
                    </label>

                    <p className='mt-0.5 text-[10px] text-green-700'>
                      Choose a plan to view its meal calendar
                    </p>
                  </div>
                </div>

                <select
                  id='subscription-select'
                  value={selectedSubscriptionId}
                  onChange={event => onSelectSubscription(event.target.value)}
                  className='w-full cursor-pointer rounded-lg border-2 border-green-300 bg-white px-3 py-3 text-xs font-bold text-gray-800 shadow-sm outline-none transition-all hover:border-green-500 focus:border-green-700 focus:ring-4 focus:ring-green-100'
                >
                  {subscriptions.map(item => (
                    <option key={item._id} value={item._id}>
                      {item.packageSnapshot?.name || 'Subscription'} —{' '}
                      {item.status}
                    </option>
                  ))}
                </select>

                <p className='mt-2 flex items-center gap-1.5 text-[10px] font-medium text-green-700'>
                  <Check size={12} />
                  Selected plan will be displayed in your calendar
                </p>
              </div>
            )}
          </div>

          {/* MEAL SUMMARY */}
          <div className='mt-3 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3'>
            <div className='rounded-xl border border-green-100 bg-white p-2 sm:p-3'>
              <div className='flex h-6 w-6 items-center justify-center rounded-md bg-green-50 text-green-600 sm:h-8 sm:w-8'>
                <Check size={14} />
              </div>

              <p className='mt-1.5 text-[9px] font-medium text-gray-500 sm:text-xs'>
                Completed
              </p>

              <p className='text-base font-extrabold text-[#242424] sm:text-lg'>
                {completedCount}
              </p>
            </div>

            <div className='rounded-xl border border-red-100 bg-white p-2 sm:p-3'>
              <div className='flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-red-600 sm:h-8 sm:w-8'>
                <X size={14} />
              </div>

              <p className='mt-1.5 text-[9px] font-medium text-gray-500 sm:text-xs'>
                Cancelled
              </p>

              <p className='text-base font-extrabold text-[#242424] sm:text-lg'>
                {cancelledCount}
              </p>
            </div>

            <div className='rounded-xl border border-amber-100 bg-white p-2 sm:p-3'>
              <div className='flex h-6 w-6 items-center justify-center rounded-md bg-amber-50 text-amber-600 sm:h-8 sm:w-8'>
                <Utensils size={14} />
              </div>

              <p className='mt-1.5 text-[9px] font-medium text-gray-500 sm:text-xs'>
                Remaining
              </p>

              <p className='text-base font-extrabold text-[#242424] sm:text-lg'>
                {remainingMeals}
              </p>
            </div>
          </div>

          <div className='flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-[#FAF7F0] p-1.5 sm:justify-center'>
            <button
              type='button'
              onClick={() => changeMonth(-1)}
              aria-label='Previous month'
              className='flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700 cursor-pointer'
            >
              <ChevronLeft size={18} />
            </button>

            <span className='min-w-[125px] text-center text-xs font-bold text-[#242424] sm:text-sm'>
              {monthName}
            </span>

            <button
              type='button'
              onClick={() => changeMonth(1)}
              aria-label='Next month'
              className='flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700 cursor-pointer'
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className='p-3 sm:p-8'>
          {/* LEGEND */}
          <div className='mb-5 flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-5'>
            <div className='flex items-center gap-1.5'>
              <span className='flex h-5 w-5 items-center justify-center rounded bg-green-50 text-green-600'>
                <Check size={13} strokeWidth={3} />
              </span>

              <span className='text-[10px] text-gray-600 sm:text-xs'>
                Completed
              </span>
            </div>

            <div className='flex items-center gap-1.5'>
              <span className='flex h-5 w-5 items-center justify-center rounded bg-red-50 text-red-600'>
                <X size={13} strokeWidth={3} />
              </span>

              <span className='text-[10px] text-gray-600 sm:text-xs'>
                Cancelled
              </span>
            </div>
          </div>

          {/* WEEKDAYS AND DATES */}
          <div className='grid grid-cols-7 gap-1 sm:gap-3'>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div
                key={day}
                className='py-2 text-center text-[9px] font-bold uppercase text-gray-400 sm:text-sm'
              >
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />
              }

              const date = getLocalDate(
                new Date(currentYear, currentMonth, day)
              )

              const status = getDateStatus(date)
              const isToday = date === today
              const withinPlan = isWithinSubscription(date)

              // Do not disable future in-plan dates just because
              // the subscription does not allow skipping.
              const canClickDate = canAttemptSkip(date)

              return (
                <button
                  key={date}
                  type='button'
                  disabled={!canClickDate}
                  onClick={() => handleDateClick(day)}
                  aria-label={`${date}, ${status}`}
                  className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg border p-1 transition sm:min-h-[76px] sm:rounded-xl sm:gap-2 ${
                    status === 'cancelled'
                      ? 'border-red-200 bg-red-50 text-red-600'
                      : status === 'completed'
                      ? 'border-green-100 bg-green-50/70 text-green-700'
                      : isToday && withinPlan
                      ? 'border-2 border-red-500 bg-red-50/50 text-red-700'
                      : status === 'upcoming'
                      ? 'border-gray-100 bg-[#FAF7F0] text-[#242424] hover:border-red-300 hover:bg-red-50'
                      : 'border-gray-100 bg-gray-50/60 text-gray-300'
                  } ${
                    canClickDate
                      ? 'cursor-pointer hover:-translate-y-0.5'
                      : 'cursor-default'
                  }`}
                >
                  <span className='text-[11px] font-bold sm:text-base'>
                    {day}
                  </span>

                  {status === 'completed' && (
                    <Check
                      size={14}
                      strokeWidth={3}
                      className='text-green-600'
                    />
                  )}

                  {status === 'cancelled' && (
                    <X size={14} strokeWidth={3} className='text-red-600' />
                  )}

                  {status === 'upcoming' && (
                    <span className='h-1.5 w-1.5 rounded-full bg-amber-400' />
                  )}

                  {isToday && withinPlan && (
                    <span className='absolute -top-1 rounded-full bg-red-600 px-1 py-0.5 text-[7px] font-bold text-white sm:-top-1.5 sm:px-1.5 sm:text-[9px]'>
                      TODAY
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* CALENDAR NOTE */}
          <div className='mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 sm:mt-7 sm:gap-3 sm:p-4'>
            <AlertCircle size={17} className='mt-0.5 shrink-0 text-amber-600' />

            <p className='text-[10px] leading-5 text-gray-600 sm:text-xs sm:leading-6'>
              Meals must be cancelled at least one day before the scheduled
              date. Today's meal and past meals cannot be cancelled. Click an
              upcoming date to open the confirmation window and select
              additional dates there.
            </p>
          </div>
        </div>
      </section>

      {/* MEAL CONFIRMATION MODAL */}
      <Modal
        isOpen={showConfirmation}
        onClose={handleCloseConfirmation}
        title='Cancel Your Meals'
        description=''
        confirmText={`Confirm Cancellation (${selectedDates.length})`}
        cancelText='Go Back'
        onConfirm={handleCancelMeal}
        confirmDisabled={selectedDates.length === 0}
        showFooter
        size='max-w-xl'
      >
        <MealConfirmation
          selectedDate={selectedDates[0]}
          selectedDates={selectedDates}
          availableDates={upcomingAvailableDates}
          onSelectDates={setSelectedDates}
        />
      </Modal>
    </>
  )
}

export default CalendarTab
