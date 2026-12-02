import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  CalendarDays,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Utensils,
  Package,
  AlertCircle,
  Wallet,
  CreditCard,
  Receipt,
  IndianRupee
} from 'lucide-react'

import profileData from '../../assets/data/profileData'
import MealConfirmation from '../../components/Modals/MealConfirmation'
import Modal from '../../ui/Modal'
import SEO from '../../components/SEO'
import CustomerLogoutModal from '../components/Modal/CustomerLogoutModal'
import ProfileSection from '../components/ProfileSection'

import {
  fetchCustomerProfile,
  updateCustomerProfile,
  uploadCustomerProfileImage
} from '../../redux/features/customerAuth/customerAuthThunk'
import EditProfileModal from '../components/Modal/EditProfileModal'

const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const formatDate = date => {
  if (!date) return 'Not available'

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const formatPaymentDate = date => {
  if (!date) return 'Date unavailable'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return date

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const Profile = () => {
  const dispatch = useDispatch()
  const {
    customer,
    profileLoading,
    profileUpdating,
    profileError,
    accessToken
  } = useSelector(state => state.customerAuth)
  const today = getLocalDate()
  const subscription =
    customer?.currentSubscription || profileData.subscription || {}
  const address = customer?.address || {}
  const profile = customer || {}
  const storageKey = `cancelled-meals-${
    customer?._id || customer?.id || 'customer'
  }`

  const [activeTab, setActiveTab] = useState('calendar')

  const [cancelledDates, setCancelledDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || []
    } catch {
      return []
    }
  })

  // Dates selected inside the confirmation modal
  const [selectedDates, setSelectedDates] = useState([])

  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())

  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())

  const [showConfirmation, setShowConfirmation] = useState(false)

  const subscriptionStart = subscription.startDate || ''
  const subscriptionEnd = subscription.endDate || ''

  const paymentHistory =
    profileData.payments || profileData.paymentHistory || []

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
    (Number(subscription.totalMeals) || 0) - cancelledCount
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

  // All eligible upcoming dates within the active subscription.
  // Cancellation is allowed only one day before the meal date.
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

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cancelledDates))
  }, [cancelledDates, storageKey])

  const changeMonth = direction => {
    const nextDate = new Date(currentYear, currentMonth + direction, 1)

    setCurrentMonth(nextDate.getMonth())
    setCurrentYear(nextDate.getFullYear())
  }

  const isWithinSubscription = date =>
    date >= subscriptionStart && date <= subscriptionEnd

  // Today and past dates cannot be cancelled.
  const canCancelDate = date =>
    date > today && isWithinSubscription(date) && !cancelledDates.includes(date)

  const getDateStatus = date => {
    if (!date || !isWithinSubscription(date)) return 'outside'

    if (cancelledDates.includes(date)) return 'cancelled'

    if (date <= today) return 'completed'

    return 'upcoming'
  }

  // Clicking an eligible calendar date immediately opens the modal.
  const handleDateClick = day => {
    if (!day) return

    const date = getLocalDate(new Date(currentYear, currentMonth, day))

    if (!canCancelDate(date)) return

    // Automatically select the clicked date.
    setSelectedDates([date])

    // Open confirmation immediately.
    setShowConfirmation(true)
  }

  // Add or remove dates from the selection inside the modal.
  const handleToggleDate = date => {
    if (!canCancelDate(date)) return

    setSelectedDates(previous =>
      previous.includes(date)
        ? previous.filter(item => item !== date)
        : [...previous, date].sort()
    )
  }

  const handleCloseConfirmation = () => {
    setShowConfirmation(false)
    setSelectedDates([])
  }

  // Confirm only the selected eligible dates.
  const handleCancelMeal = () => {
    const validDates = selectedDates.filter(canCancelDate)

    if (validDates.length === 0) return

    setCancelledDates(previous => [...new Set([...previous, ...validDates])])

    setShowConfirmation(false)
    setSelectedDates([])

    toast.success(
      `${validDates.length} meal${
        validDates.length > 1 ? 's have' : ' has'
      } been cancelled successfully!`
    )
  }

  const tabs = [
    {
      id: 'calendar',
      label: 'Calendar',
      icon: CalendarDays
    },
    {
      id: 'subscription',
      label: 'Subscription',
      icon: Package
    },
    {
      id: 'payments',
      label: 'My Payments',
      icon: Wallet
    }
  ]
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [imageUploading, setImageUploading] = useState(false)

  useEffect(() => {
    if (accessToken) dispatch(fetchCustomerProfile())
  }, [dispatch, accessToken])

  const handleUpdateProfile = async payload => {
    try {
      const response = await dispatch(updateCustomerProfile(payload)).unwrap()
      setShowEditModal(false)
      toast.success(response?.message || 'Profile updated successfully.')
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to update profile.'
      )
    }
  }

  const handleProfileImage = async file => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Profile image must be smaller than 5 MB.')
      return
    }

    setImageUploading(true)

    try {
      const response = await dispatch(uploadCustomerProfileImage(file)).unwrap()
      toast.success(response?.message || 'Profile image uploaded successfully.')
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to upload profile photo.'
      )
    } finally {
      setImageUploading(false)
    }
  }
  const handleCloseLogoutModal = () => {
    setShowLogoutModal(false)
  }
  return (
    <main className='min-h-screen bg-[#FAF7F0] px-4 pb-28 pt-8 sm:px-8 sm:pt-10 lg:px-14 xl:px-20'>
      <SEO
        title='My Profile | Utkalyn Kitchen'
        description='Manage your Utkalyn Kitchen profile, meal subscription, cancellation calendar and payment history.'
        noIndex={true}
      />
      <div className='mx-auto w-full max-w-[1600px] pt-12'>
        {profileLoading && !customer ? (
          <div className='rounded-2xl bg-white p-8 text-center text-sm text-gray-500'>
            Loading your profile...
          </div>
        ) : profileError && !customer ? (
          <div className='rounded-2xl bg-white p-8 text-center text-sm text-red-600'>
            {profileError}
          </div>
        ) : (
          <ProfileSection
            profile={profile}
            subscription={subscription}
            formatDate={formatDate}
            onEdit={() => setShowEditModal(true)}
            onLogout={() => setShowLogoutModal(true)}
            onImageSelect={handleProfileImage}
            imageUploading={imageUploading}
          />
        )}

        {/* THREE TABS */}
        <div className='mt-2 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-3'>
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id

            return (
              <button
                key={id}
                type='button'
                onClick={() => setActiveTab(id)}
                className={`flex min-h-13.5 flex-col items-center justify-center gap-1 rounded-lg border px-1 py-1 transition-all duration-200 sm:min-h-15.5 sm:flex-row sm:gap-2 sm:rounded-xl cursor-pointer sm:px-3 ${
                  isActive
                    ? 'border-red-700 bg-linear-to-br from-red-600 to-red-900 text-white shadow-sm'
                    : 'border-gray-100 bg-white text-gray-500 hover:border-red-200 hover:text-red-700'
                }`}
              >
                <Icon size={16} className='sm:h-4.25 sm:w-4.25' />

                <span className='text-[9px] font-bold sm:text-xs'>{label}</span>
              </button>
            )
          })}
        </div>

        {/* TAB CONTENT */}
        <AnimatePresence mode='wait'>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className='mt-4 sm:mt-6'
          >
            {/* SUBSCRIPTION TAB */}
            {activeTab === 'subscription' && (
              <section className='overflow-hidden rounded-2xl bg-gradient-to-br from-red-600 via-red-700 to-red-900 p-5 text-white shadow-[0_8px_30px_rgba(153,27,27,0.14)] sm:rounded-[24px] sm:p-8'>
                <div className='flex items-center justify-between gap-3'>
                  <div>
                    <p className='text-[10px] font-semibold tracking-wider text-red-100 sm:text-xs'>
                      YOUR CURRENT SUBSCRIPTION
                    </p>

                    <h3 className='mt-1.5 text-xl font-extrabold sm:text-3xl'>
                      {subscription.planName || 'No Active Plan'}
                    </h3>
                  </div>

                  <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-amber-300 sm:h-14 sm:w-14'>
                    <Package size={25} />
                  </div>
                </div>

                <div className='mt-5 flex items-end gap-2'>
                  <span className='text-3xl font-extrabold text-amber-300 sm:text-4xl'>
                    ₹{subscription.price ?? 0}
                  </span>

                  <span className='pb-1 text-xs text-red-100 sm:text-sm'>
                    / {subscription.planType || 'plan'}
                  </span>
                </div>

                <div className='my-5 h-px bg-white/20 sm:my-7' />

                <div className='grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4'>
                  <div>
                    <p className='text-[10px] text-red-100 sm:text-xs'>
                      Total Meals
                    </p>
                    <p className='mt-1 text-xl font-extrabold sm:text-2xl'>
                      {subscription.totalMeals ?? 0}
                    </p>
                  </div>

                  <div>
                    <p className='text-[10px] text-red-100 sm:text-xs'>
                      Remaining Meals
                    </p>
                    <p className='mt-1 text-xl font-extrabold text-amber-300 sm:text-2xl'>
                      {remainingMeals}
                    </p>
                  </div>

                  <div>
                    <p className='text-[10px] text-red-100 sm:text-xs'>
                      Cancelled Meals
                    </p>
                    <p className='mt-1 text-xl font-extrabold sm:text-2xl'>
                      {cancelledCount}
                    </p>
                  </div>

                  <div>
                    <p className='text-[10px] text-red-100 sm:text-xs'>
                      Meal Type
                    </p>
                    <p className='mt-1 text-sm font-bold sm:text-base'>
                      {subscription.mealType || 'Not specified'}
                    </p>
                  </div>
                </div>

                <div className='mt-6 rounded-xl border border-white/15 bg-black/10 p-4'>
                  <div className='flex items-center gap-2 text-amber-300'>
                    <CalendarDays size={17} />
                    <span className='text-xs font-bold sm:text-sm'>
                      Subscription Duration
                    </span>
                  </div>

                  <p className='mt-2 text-xs text-red-100 sm:text-sm'>
                    {formatDate(subscriptionStart)}
                  </p>

                  <p className='mt-1 text-xs font-semibold sm:text-sm'>
                    to {formatDate(subscriptionEnd)}
                  </p>
                </div>
              </section>
            )}

            {/* CALENDAR TAB */}
            {activeTab === 'calendar' && (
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
                      Click any upcoming date to open meal cancellation.
                    </p>
                  </div>

                  {/* MEAL SUMMARY */}
                  <div className='mt-3 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3'>
                    {/* Completed */}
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

                    {/* Cancelled */}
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

                    {/* Remaining */}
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
                      className='flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700'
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
                      className='flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-600 transition hover:bg-red-50 hover:text-red-700'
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
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
                      day => (
                        <div
                          key={day}
                          className='py-2 text-center text-[9px] font-bold uppercase text-gray-400 sm:text-sm'
                        >
                          {day}
                        </div>
                      )
                    )}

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
                      const isClickable = canCancelDate(date)

                      return (
                        <button
                          key={date}
                          type='button'
                          disabled={!isClickable}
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
                            isClickable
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
                            <X
                              size={14}
                              strokeWidth={3}
                              className='text-red-600'
                            />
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
                    <AlertCircle
                      size={17}
                      className='mt-0.5 shrink-0 text-amber-600'
                    />

                    <p className='text-[10px] leading-5 text-gray-600 sm:text-xs sm:leading-6'>
                      Meals must be cancelled at least one day before the
                      scheduled date. Today's meal and past meals cannot be
                      cancelled. Click an upcoming date to open the confirmation
                      window and select additional dates there.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* MY PAYMENTS TAB */}
            {activeTab === 'payments' && (
              <section className='overflow-hidden rounded-2xl bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)] sm:rounded-[24px]'>
                <div className='border-b border-gray-100 px-4 py-5 sm:px-8 sm:py-6'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700'>
                      <Wallet size={21} />
                    </div>

                    <div>
                      <h3 className='text-lg font-extrabold text-[#242424] sm:text-xl'>
                        My Payments
                      </h3>

                      <p className='mt-0.5 text-[10px] text-gray-500 sm:text-xs'>
                        View your subscription payment history.
                      </p>
                    </div>
                  </div>
                </div>

                <div className='p-4 sm:p-8'>
                  {paymentHistory.length > 0 ? (
                    <div className='space-y-3'>
                      {paymentHistory.map((payment, index) => (
                        <div
                          key={payment.id || payment.transactionId || index}
                          className='flex flex-col gap-3 rounded-xl border border-gray-100 bg-[#FAF7F0]/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4'
                        >
                          <div className='flex min-w-0 items-center gap-3'>
                            <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-700 shadow-sm'>
                              <Receipt size={19} />
                            </div>

                            <div className='min-w-0'>
                              <p className='truncate text-xs font-bold text-[#242424] sm:text-sm'>
                                {payment.planName ||
                                  payment.plan ||
                                  'Subscription Payment'}
                              </p>

                              <p className='mt-1 text-[10px] text-gray-500 sm:text-xs'>
                                {formatPaymentDate(
                                  payment.date || payment.paymentDate
                                )}
                              </p>

                              {payment.transactionId && (
                                <p className='mt-1 break-all text-[9px] text-gray-400'>
                                  ID: {payment.transactionId}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className='flex items-center justify-between gap-3 sm:flex-col sm:items-end'>
                            <p className='flex items-center text-base font-extrabold text-[#242424]'>
                              <IndianRupee size={14} />
                              {payment.amount ?? 0}
                            </p>

                            <span
                              className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                                String(payment.status || '').toLowerCase() ===
                                'paid'
                                  ? 'bg-green-50 text-green-700'
                                  : String(
                                      payment.status || ''
                                    ).toLowerCase() === 'pending'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {payment.status || 'Unknown'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className='flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-[#FAF7F0]/50 px-5 py-12 text-center sm:py-16'>
                      <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700'>
                        <CreditCard size={27} />
                      </div>

                      <h4 className='mt-4 text-sm font-bold text-[#242424] sm:text-base'>
                        No Payment History Yet
                      </h4>

                      <p className='mt-2 max-w-sm text-[10px] leading-5 text-gray-500 sm:text-xs'>
                        Your daily, weekly or monthly subscription payments will
                        appear here once payment records are available.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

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

      {/* EDIT CUSTOMER PROFILE */}
      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        customer={customer}
        onSave={handleUpdateProfile}
        saving={profileUpdating}
        error={profileError}
      />

      {/* CUSTOMER LOGOUT MODAL */}
      <CustomerLogoutModal
        isOpen={showLogoutModal}
        onClose={handleCloseLogoutModal}
      />
    </main>
  )
}

export default Profile
