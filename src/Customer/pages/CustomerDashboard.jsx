import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  CalendarDays,
  MapPin,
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
  IndianRupee,
  Trash2
} from 'lucide-react'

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

import {
  fetchCustomerPaymentHistory,
  fetchCustomerSubscriptions,
  deleteCustomerSubscription
} from '../../redux/features/customerSubscription/customerSubscriptionThunk'

import EditProfileModal from '../components/Modal/EditProfileModal'
import MyAddresses from './MyAddresses'
import api from '../../redux/services/api'
import CompletePaymentButton from '../components/CompletePaymentButton'

const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Convert MongoDB date values into YYYY-MM-DD.
const toDateKey = date => {
  if (!date) return ''

  if (typeof date === 'string') {
    const dateOnlyMatch = date.match(/^(\d{4}-\d{2}-\d{2})/)
    if (dateOnlyMatch) return dateOnlyMatch[1]
  }

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return ''

  return getLocalDate(parsedDate)
}

const formatDate = date => {
  if (!date) return 'Not available'

  const parsedDate =
    typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
      ? new Date(`${date}T00:00:00`)
      : new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return 'Not available'

  return parsedDate.toLocaleDateString('en-IN', {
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

  const {
    paymentHistory = [],
    totalPayments = 0,
    paymentHistoryLoading,
    paymentHistoryError,
    subscriptions: fetchedSubscriptions = [],
    totalSubscriptions = 0,
    subscriptionsLoading,
    subscriptionsError,
    deleteSubscriptionLoading
  } = useSelector(state => state.customerSubscription)

  const today = getLocalDate()

  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState('')

  const selectedSubscription = fetchedSubscriptions.find(
    item => String(item._id) === String(selectedSubscriptionId)
  )

  const subscription = selectedSubscription || fetchedSubscriptions[0] || {}

  const profile = customer || {}

  const cancelledDates = Array.isArray(subscription?.skippedDates)
    ? subscription.skippedDates
    : []

  const [activeTab, setActiveTab] = useState('calendar')

  const [selectedDates, setSelectedDates] = useState([])
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [selectedDeleteSubscriptionId, setSelectedDeleteSubscriptionId] =
    useState('')

  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [imageUploading, setImageUploading] = useState(false)

  // Select the first available subscription when records are loaded.
  useEffect(() => {
    if (!fetchedSubscriptions.length) {
      setSelectedSubscriptionId('')
      return
    }

    const selectionStillExists = fetchedSubscriptions.some(
      item => String(item._id) === String(selectedSubscriptionId)
    )

    if (!selectionStillExists) {
      setSelectedSubscriptionId(String(fetchedSubscriptions[0]._id))
    }
  }, [fetchedSubscriptions, selectedSubscriptionId])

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

  // Add or remove dates inside the confirmation modal.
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
      id: 'addresses',
      label: 'My Addresses',
      icon: MapPin
    },
    {
      id: 'payments',
      label: 'My Payments',
      icon: Wallet
    }
  ]

  useEffect(() => {
    if (accessToken) {
      dispatch(fetchCustomerProfile())
    }
  }, [dispatch, accessToken])

  // Fetch every subscription belonging to the logged-in customer.
  useEffect(() => {
    if (customer?._id) {
      dispatch(fetchCustomerSubscriptions())
    }
  }, [dispatch, customer?._id])

  // Fetch payment history when the customer opens My Payments.
  useEffect(() => {
    if (activeTab === 'payments') {
      dispatch(fetchCustomerPaymentHistory())
    }
  }, [activeTab, dispatch])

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

  // Delete only an unpaid pending subscription after confirmation.
  const handleDeleteSubscription = async () => {
    if (!selectedDeleteSubscriptionId) {
      toast.error('Please select a subscription to delete.')
      return
    }

    try {
      const response = await dispatch(
        deleteCustomerSubscription(selectedDeleteSubscriptionId)
      ).unwrap()

      setShowDeleteConfirmation(false)
      setSelectedDeleteSubscriptionId('')

      toast.success(response?.message || 'Subscription deleted successfully.')

      await dispatch(fetchCustomerPaymentHistory()).unwrap()
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to delete subscription.'
      )
    }
  }

  const handleCloseDeleteConfirmation = () => {
    if (deleteSubscriptionLoading) return
    setShowDeleteConfirmation(false)
    setSelectedDeleteSubscriptionId('')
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

        {/* DASHBOARD TABS */}
        <div className='mt-2 grid grid-cols-4 gap-2 sm:mt-7 sm:gap-3'>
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
              <section className='space-y-4'>
                {!subscriptionsLoading && fetchedSubscriptions.length > 0 && (
                  <p className='text-xs font-semibold text-gray-500'>
                    {totalSubscriptions || fetchedSubscriptions.length}{' '}
                    subscriptions found
                  </p>
                )}

                {subscriptionsLoading ? (
                  <div className='rounded-xl bg-white p-8 text-center text-sm text-gray-500'>
                    Loading your subscriptions...
                  </div>
                ) : subscriptionsError ? (
                  <div className='rounded-xl border border-red-100 bg-red-50 p-6 text-center'>
                    <p className='text-sm font-semibold text-red-700'>
                      Unable to load subscriptions
                    </p>

                    <p className='mt-2 text-xs text-red-600'>
                      {subscriptionsError}
                    </p>

                    <button
                      type='button'
                      onClick={() => dispatch(fetchCustomerSubscriptions())}
                      className='mt-4 rounded-lg bg-green-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-green-800 cursor-pointer'
                    >
                      Try Again
                    </button>
                  </div>
                ) : fetchedSubscriptions.length > 0 ? (
                  <div className='grid grid-cols-1 gap-3 xl:grid-cols-2'>
                    {fetchedSubscriptions.map(item => (
                      <article
                        key={item._id}
                        className='rounded-xl border border-green-100 bg-white p-4 shadow-[0_3px_15px_rgba(0,0,0,0.035)] transition-all duration-200 hover:border-green-200 hover:shadow-md sm:p-5'
                      >
                        {/* CARD HEADER */}

                        <div className='flex items-start justify-between gap-3'>
                          <div className='min-w-0'>
                            <p className='text-[9px] font-bold uppercase tracking-[1.5px] text-green-700'>
                              My Subscription
                            </p>

                            <h3 className='mt-1 text-base font-extrabold text-gray-900 sm:text-lg'>
                              {item.packageSnapshot?.name ||
                                'Subscription Plan'}
                            </h3>

                            <span className='mt-2 inline-flex rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[9px] font-bold capitalize text-green-700'>
                              {item.status}
                            </span>
                          </div>

                          <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700'>
                            <Package size={19} />
                          </div>
                        </div>

                        {/* PRICE */}

                        <div className='mt-3 flex items-baseline gap-1'>
                          <IndianRupee size={19} className='text-green-700' />

                          <span className='text-2xl font-extrabold tracking-tight text-green-700'>
                            {Number(
                              item.packageSnapshot?.price ?? 0
                            ).toLocaleString('en-IN')}
                          </span>

                          <span className='ml-1 text-[11px] font-medium text-gray-500'>
                            / {item.packageSnapshot?.planType || 'plan'}
                          </span>
                        </div>

                        {/* SUBSCRIPTION DETAILS */}

                        <div className='mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4'>
                          <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                            <p className='text-[9px] font-medium text-gray-500'>
                              Total Days
                            </p>
                            <p className='mt-1 text-base font-extrabold text-gray-800'>
                              {item.totalServiceDays ?? 0}
                            </p>
                          </div>

                          <div className='rounded-lg bg-green-50 px-2.5 py-2'>
                            <p className='text-[9px] font-medium text-green-700'>
                              Remaining
                            </p>
                            <p className='mt-1 text-base font-extrabold text-green-700'>
                              {item.remainingServiceDays ?? 0}
                            </p>
                          </div>

                          <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                            <p className='text-[9px] font-medium text-gray-500'>
                              Skipped
                            </p>
                            <p className='mt-1 text-base font-extrabold text-gray-800'>
                              {item.skipUsage?.usedSkipDays ?? 0}
                            </p>
                          </div>

                          <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                            <p className='text-[9px] font-medium text-gray-500'>
                              Meal Type
                            </p>
                            <p className='mt-1 truncate text-xs font-bold capitalize text-gray-800'>
                              {item.packageSnapshot?.mealPreference ||
                                'Not specified'}
                            </p>
                          </div>
                        </div>

                        {/* SUBSCRIPTION DATE */}

                        <div className='mt-3 flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2'>
                          <CalendarDays
                            size={14}
                            className='shrink-0 text-green-700'
                          />

                          <p className='text-[10px] font-medium text-gray-600 sm:text-xs'>
                            {formatDate(item.startDate)} –{' '}
                            {formatDate(item.currentEndDate)}
                          </p>
                        </div>

                        {/* COMPLETE PAYMENT BUTTON - only shown for pending payments */}
                        <CompletePaymentButton
                          subscription={item}
                          onSuccess={async () => {
                            await dispatch(
                              fetchCustomerSubscriptions()
                            ).unwrap()
                            await dispatch(
                              fetchCustomerPaymentHistory()
                            ).unwrap()
                          }}
                        />

                        {/* DELETE BUTTON - only for unpaid pending subscriptions */}
                        {item.status === 'pending' &&
                          item.paymentStatus === 'pending' && (
                            <button
                              type='button'
                              onClick={() => {
                                setSelectedDeleteSubscriptionId(
                                  String(item._id)
                                )
                                setShowDeleteConfirmation(true)
                              }}
                              disabled={deleteSubscriptionLoading}
                              className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[11px] font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer'
                            >
                              <Trash2 size={14} />
                              Delete Unpaid Subscription
                            </button>
                          )}

                        {/* VIEW SUBSCRIPTION CALENDAR BUTTON */}
                        <button
                          type='button'
                          onClick={() => {
                            setSelectedSubscriptionId(String(item._id))
                            setActiveTab('calendar')
                          }}
                          className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-[11px] font-bold text-white transition-all hover:bg-green-800 cursor-pointer'
                        >
                          <CalendarDays size={14} />
                          View Subscription Calendar
                        </button>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className='rounded-xl border border-gray-100 bg-white p-8 text-center'>
                    <Package size={32} className='mx-auto text-green-700' />

                    <h3 className='mt-3 text-base font-extrabold text-gray-900'>
                      No Subscriptions Found
                    </h3>

                    <p className='mt-2 text-xs text-gray-500'>
                      No subscription records are linked to this customer
                      account.
                    </p>
                  </div>
                )}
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
                      Select a subscription to view its meal calendar.
                    </p>

                    {fetchedSubscriptions.length > 0 && (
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
                          onChange={event =>
                            setSelectedSubscriptionId(event.target.value)
                          }
                          className='w-full cursor-pointer rounded-lg border-2 border-green-300 bg-white px-3 py-3 text-xs font-bold text-gray-800 shadow-sm outline-none transition-all hover:border-green-500 focus:border-green-700 focus:ring-4 focus:ring-green-100'
                        >
                          {fetchedSubscriptions.map(item => (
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

            {/* MY ADDRESSES TAB */}
            {activeTab === 'addresses' && <MyAddresses />}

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
                  {paymentHistoryLoading ? (
                    <div className='rounded-xl bg-[#FAF7F0]/60 px-4 py-12 text-center text-sm text-gray-500'>
                      Loading your payment history...
                    </div>
                  ) : paymentHistoryError ? (
                    <div className='rounded-xl border border-red-100 bg-red-50 px-4 py-6 text-center'>
                      <p className='text-sm font-semibold text-red-700'>
                        Unable to load payment history
                      </p>

                      <p className='mt-1 text-xs text-red-600'>
                        {paymentHistoryError}
                      </p>

                      <button
                        type='button'
                        onClick={() => dispatch(fetchCustomerPaymentHistory())}
                        className='mt-4 rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-800 cursor-pointer'
                      >
                        Try Again
                      </button>
                    </div>
                  ) : paymentHistory.length > 0 ? (
                    <div className='space-y-3'>
                      <div className='mb-4 flex items-center justify-between'>
                        <p className='text-xs text-gray-500'>
                          {totalPayments} transaction
                          {totalPayments === 1 ? '' : 's'}
                        </p>

                        <button
                          type='button'
                          onClick={() =>
                            dispatch(fetchCustomerPaymentHistory())
                          }
                          className='text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer'
                        >
                          Refresh
                        </button>
                      </div>

                      {paymentHistory.map(payment => {
                        const paymentStatus = String(
                          payment.status || ''
                        ).toLowerCase()

                        const statusClass =
                          paymentStatus === 'paid'
                            ? 'bg-green-50 text-green-700'
                            : paymentStatus === 'pending' ||
                              paymentStatus === 'created'
                            ? 'bg-amber-50 text-amber-700'
                            : paymentStatus === 'refunded' ||
                              paymentStatus === 'partially_refunded'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-red-50 text-red-700'

                        const planName =
                          payment.subscriptionId?.packageSnapshot?.name ||
                          payment.packageSnapshot?.name ||
                          'Subscription Payment'

                        const transactionId =
                          payment.razorpayPaymentId || payment.razorpayOrderId

                        return (
                          <div
                            key={payment._id}
                            className='flex flex-col gap-3 rounded-xl border border-gray-100 bg-[#FAF7F0]/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4'
                          >
                            <div className='flex min-w-0 items-center gap-3'>
                              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-700 shadow-sm'>
                                <Receipt size={19} />
                              </div>

                              <div className='min-w-0'>
                                <p className='truncate text-xs font-bold text-[#242424] sm:text-sm'>
                                  {planName}
                                </p>

                                <p className='mt-1 text-[10px] text-gray-500 sm:text-xs'>
                                  {formatPaymentDate(
                                    payment.paidAt || payment.createdAt
                                  )}
                                </p>

                                {transactionId && (
                                  <p className='mt-1 break-all text-[9px] text-gray-400'>
                                    Transaction ID: {transactionId}
                                  </p>
                                )}

                                {payment.paymentMethod && (
                                  <p className='mt-1 text-[10px] capitalize text-gray-500'>
                                    Method: {payment.paymentMethod}
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className='flex items-center justify-between gap-3 sm:flex-col sm:items-end'>
                              <p className='flex items-center text-base font-extrabold text-[#242424]'>
                                <IndianRupee size={14} />

                                {Number(payment.amount || 0).toLocaleString(
                                  'en-IN'
                                )}
                              </p>

                              <span
                                className={`rounded-full px-2.5 py-1 text-[9px] font-bold capitalize ${statusClass}`}
                              >
                                {payment.status || 'Unknown'}
                              </span>
                            </div>
                          </div>
                        )
                      })}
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
                        Your subscription payments will appear here once payment
                        records are available.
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

      {/* DELETE SUBSCRIPTION CONFIRMATION MODAL */}
      <Modal
        isOpen={showDeleteConfirmation}
        onClose={handleCloseDeleteConfirmation}
        title='Delete Unpaid Subscription'
        description='Are you sure you want to delete this unpaid subscription? This action cannot be undone.'
        confirmText={deleteSubscriptionLoading ? 'Deleting...' : 'Yes, Delete'}
        cancelText='Keep Subscription'
        onConfirm={handleDeleteSubscription}
        confirmDisabled={
          deleteSubscriptionLoading || !selectedDeleteSubscriptionId
        }
        showFooter
        size='max-w-md'
      >
        <div className='rounded-xl border border-red-100 bg-red-50 p-4'>
          <p className='text-xs leading-5 text-red-700'>
            Only subscriptions with pending payment can be deleted. If Razorpay
            has already captured a payment, the backend will prevent deletion.
          </p>
        </div>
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
