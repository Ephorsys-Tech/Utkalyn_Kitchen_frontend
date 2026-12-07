import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Sun,
  Moon,
  Utensils,
  ShieldCheck,
  Info,
  User,
  MapPin,
  Send
} from 'lucide-react'

import { fetchSinglePackage } from '../../redux/features/package/packageThunk'
import { fetchPublicMealPlans } from '../../redux/features/mealPlan/mealPlanThunk'
import SEO from '../../components/SEO'
import api from '../../redux/services/api'

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const PackageDetails = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { slug } = useParams()

  // Redux: Package
  const {
    selectedPackage,
    loading: packageLoading,
    error: packageError
  } = useSelector(state => state.package)

  // Redux: Meal Plan
  const {
    publicMealPlans = [],
    publicLoading,
    publicError
  } = useSelector(state => state.mealPlan)

  // Redux: Customer Authentication
  const { isAuthenticated, customer } = useSelector(state => state.customerAuth)

  // Food preference is configured by Admin for each package.
  const foodPreference = selectedPackage?.foodPreference

  const [selectedDay, setSelectedDay] = useState(DAYS[new Date().getDay()])
  const getLocalDate = () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const [requestForm, setRequestForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    altPhone: '',
    houseNo: '',
    street: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
    addressType: 'Home',
    instructions: '',
    startDate: getLocalDate()
  })
  const [submittingRequest, setSubmittingRequest] = useState(false)
  const [requestSubmitted, setRequestSubmitted] = useState(false)

  useEffect(() => {
    if (!customer) return
    const address = customer.address || {}
    setRequestForm(previous => ({
      ...previous,
      fullName: customer.fullName || previous.fullName,
      email: customer.email || previous.email,
      phone: customer.phone || previous.phone,
      altPhone: customer.altPhone || previous.altPhone,
      houseNo: address.houseNo || previous.houseNo,
      street: address.street || previous.street,
      landmark: address.landmark || previous.landmark,
      city: address.city || previous.city,
      state: address.state || previous.state,
      pincode: address.pincode || previous.pincode,
      addressType: address.addressType || previous.addressType,
      instructions: address.instructions || previous.instructions
    }))
  }, [customer])

  // Scroll Top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  // Fetch Package and Published Meal Plans
  useEffect(() => {
    if (!slug) return

    dispatch(fetchSinglePackage(slug))
    dispatch(fetchPublicMealPlans())
  }, [dispatch, slug])

  // Find Selected Meal Plan
  const currentMealPlan = useMemo(() => {
    return publicMealPlans.find(
      item =>
        item.foodPreference === foodPreference &&
        item.dayOfWeek === selectedDay &&
        item.status === 'published'
    )
  }, [publicMealPlans, foodPreference, selectedDay])

  // Package Meal Preference
  const mealPreference = selectedPackage?.mealPreference

  const showLunch = mealPreference === 'both' || mealPreference === 'lunch'

  const showDinner = mealPreference === 'both' || mealPreference === 'dinner'

  const handleRequestFieldChange = event => {
    const { name, value } = event.target
    setRequestForm(previous => ({ ...previous, [name]: value }))
  }

  const handleSubmitRequest = async event => {
    event.preventDefault()
    if (!selectedPackage?._id || !selectedPackage.isActive) {
      toast.error('This package is currently unavailable.')
      return
    }
    if (!['veg', 'nonVeg'].includes(foodPreference)) {
      toast.error(
        'Food preference is not configured for this package. Please contact the kitchen.'
      )
      return
    }
    if (!isAuthenticated) {
      navigate('/customer', {
        state: {
          from: {
            pathname: `/packages/${slug}`
          }
        }
      })
      return
    }

    const requiredFields = [
      'fullName',
      'email',
      'phone',
      'houseNo',
      'street',
      'city',
      'state',
      'pincode',
      'startDate'
    ]
    if (
      requiredFields.some(field => !String(requestForm[field] || '').trim())
    ) {
      toast.error('Please complete all required customer and delivery details.')
      return
    }
    const phoneDigits = String(requestForm.phone || '').replace(/\D/g, '')

    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      toast.error('Please enter a valid 10-digit mobile number.')
      return
    }
    const pincodeDigits = String(requestForm.pincode || '').replace(/\D/g, '')

    if (!/^\d{6}$/.test(pincodeDigits)) {
      toast.error('Please enter a valid 6-digit PIN code.')
      return
    }

    setSubmittingRequest(true)
    try {
      const payload = {
        packageId: selectedPackage._id,
        foodPreference,
        startDate: requestForm.startDate,
        deliveryDetails: {
          fullName: requestForm.fullName.trim(),
          email: requestForm.email.trim(),
          phone: requestForm.phone.trim(),
          altPhone: requestForm.altPhone.trim(),
          houseNo: requestForm.houseNo.trim(),
          street: requestForm.street.trim(),
          landmark: requestForm.landmark.trim(),
          city: requestForm.city.trim(),
          state: requestForm.state.trim(),
          pincode: requestForm.pincode.trim(),
          addressType: requestForm.addressType,
          instructions: requestForm.instructions.trim()
        }
      }
      const response = await api.post(
        '/customer/subscription-requests',
        payload,
        { withCredentials: true }
      )
      setRequestSubmitted(true)
      toast.success(
        response?.data?.message ||
          'Your subscription request has been submitted successfully.'
      )
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to submit your subscription request.'
      )
    } finally {
      setSubmittingRequest(false)
    }
  }

  // Loading
  if (packageLoading) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0]'>
        <div className='text-center'>
          <div className='mx-auto h-11 w-11 animate-spin rounded-full border-4 border-red-100 border-t-red-600' />
          <p className='mt-4 text-sm text-gray-500'>
            Loading package details...
          </p>
        </div>
      </div>
    )
  }

  // Error
  if (packageError || !selectedPackage) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0] px-5'>
        <div className='w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm'>
          <Info size={32} className='mx-auto text-red-500' />

          <h2 className='mt-5 text-xl font-extrabold text-[#242424]'>
            Package not found
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            {packageError || 'This package is unavailable.'}
          </p>

          <button
            type='button'
            onClick={() => navigate('/packages')}
            className='mt-6 cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700'
          >
            Back to Packages
          </button>
        </div>
      </div>
    )
  }

  // Package Information
  const packageImage = selectedPackage.image?.url

  const packageMealLabel =
    mealPreference === 'both'
      ? 'Lunch + Dinner'
      : mealPreference === 'lunch'
      ? 'Lunch Only'
      : 'Dinner Only'

  const features = selectedPackage.features || []

  const availableLunch =
    currentMealPlan?.meals?.lunch?.filter(item => item.isAvailable !== false) ||
    []

  const availableDinner =
    currentMealPlan?.meals?.dinner?.filter(
      item => item.isAvailable !== false
    ) || []

  return (
    <>
      <SEO
        title={`${selectedPackage.name} | Utkalyn Kitchen`}
        description={
          selectedPackage.description ||
          `Explore ${selectedPackage.name} at Utkalyn Kitchen.`
        }
      />

      <main className='min-h-screen bg-[#FAF7F0] pb-16'>
        {/* Back Navigation */}
        <section className='border-b border-gray-100 bg-white px-4 py-5 sm:px-8 lg:px-14'>
          <div className='mx-auto max-w-[1280px]'>
            <button
              type='button'
              onClick={() => navigate('/packages')}
              className='inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 hover:text-red-600'
            >
              <ArrowLeft size={17} />
              Back to Packages
            </button>
          </div>
        </section>

        <div className='mx-auto max-w-[1280px] px-4 pt-7 sm:px-8 lg:px-14 lg:pt-10'>
          {/* Package Overview */}
          <div className='grid gap-6 lg:grid-cols-[1.4fr_0.8fr]'>
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className='overflow-hidden rounded-3xl border border-[#eee5da] bg-white shadow-sm'
            >
              {packageImage && (
                <div className='h-48 overflow-hidden sm:h-64'>
                  <img
                    src={packageImage}
                    alt={selectedPackage.name}
                    className='h-full w-full object-cover'
                  />
                </div>
              )}

              <div className='p-5 sm:p-8'>
                <div className='flex flex-wrap gap-2'>
                  <span className='rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold capitalize text-red-600'>
                    {selectedPackage.planType} Plan
                  </span>

                  <span className='rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700'>
                    {selectedPackage.durationDays} Days
                  </span>
                </div>

                <h1 className='mt-4 text-2xl font-extrabold text-[#242424] sm:text-4xl'>
                  {selectedPackage.name}
                </h1>

                <p className='mt-3 text-sm leading-7 text-gray-500 sm:text-base'>
                  {selectedPackage.description ||
                    'Enjoy freshly prepared meals every day with Utkalyn Kitchen.'}
                </p>

                <div className='mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3'>
                  <InfoCard
                    icon={CalendarDays}
                    label='Duration'
                    value={`${selectedPackage.durationDays} Days`}
                  />

                  <InfoCard
                    icon={Utensils}
                    label='Meal Service'
                    value={packageMealLabel}
                  />

                  <InfoCard
                    icon={ShieldCheck}
                    label='Skip Policy'
                    value={
                      selectedPackage.skipPolicy?.allowed
                        ? 'Available'
                        : 'Not Available'
                    }
                  />
                </div>
              </div>
            </motion.section>

            {/* Price Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className='h-fit rounded-3xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'
            >
              <p className='text-xs font-bold uppercase tracking-wider text-gray-400'>
                Package Price
              </p>

              <div className='mt-2 flex items-baseline gap-2'>
                <span className='text-4xl font-extrabold text-[#242424]'>
                  ₹{Number(selectedPackage.price || 0).toLocaleString('en-IN')}
                </span>

                <span className='text-sm text-gray-400'>
                  / {selectedPackage.durationDays} days
                </span>
              </div>

              <div className='my-6 border-t border-gray-100' />

              <h3 className='font-bold text-[#242424]'>What's Included?</h3>

              <div className='mt-4 space-y-3'>
                {features.length > 0 ? (
                  features.map((feature, index) => (
                    <Feature key={index} text={feature} />
                  ))
                ) : (
                  <>
                    {showLunch && <Feature text='Daily Lunch Service' />}
                    {showDinner && <Feature text='Daily Dinner Service' />}
                    <Feature text='Veg or Non-Veg Preference' />
                    <Feature
                      text={`${selectedPackage.durationDays} Days Meal Service`}
                    />
                  </>
                )}
              </div>

              {selectedPackage.skipPolicy?.allowed && (
                <div className='mt-5 rounded-xl bg-[#FAF7F0] p-4'>
                  <h4 className='text-sm font-bold text-[#242424]'>
                    Flexible Skip Policy
                  </h4>

                  <p className='mt-2 text-xs leading-6 text-gray-500'>
                    Advance notice:{' '}
                    {selectedPackage.skipPolicy.advanceNoticeDays} day(s).
                  </p>

                  <p className='text-xs leading-6 text-gray-500'>
                    {selectedPackage.skipPolicy.maxSkipDays === null
                      ? 'Unlimited skip days.'
                      : `Maximum skip days: ${selectedPackage.skipPolicy.maxSkipDays}.`}
                  </p>
                </div>
              )}

              <p className='mt-5 text-xs text-gray-400'>
                Package food type:{' '}
                <strong className='capitalize text-red-600'>
                  {foodPreference === 'veg'
                    ? 'Vegetarian'
                    : foodPreference === 'nonVeg'
                    ? 'Non-Vegetarian'
                    : 'Not configured'}
                </strong>
              </p>
            </motion.aside>
          </div>

          {/* Subscription Request Form */}
          <section className='mt-12' id='subscription-request'>
            <div className='mb-6'>
              <span className='text-xs font-bold uppercase tracking-wider text-red-600'>
                Request Your Meal Plan
              </span>
              <h2 className='mt-2 text-2xl font-extrabold text-[#242424] sm:text-3xl'>
                Subscription Request Details
              </h2>
              <p className='mt-2 max-w-2xl text-sm leading-6 text-gray-500'>
                Submit your details to request this plan. Our team will contact
                you to verify delivery availability. No payment is required at
                this stage.
              </p>
            </div>

            {requestSubmitted ? (
              <div className='rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:p-8'>
                <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600'>
                  <Check size={25} />
                </div>
                <h3 className='mt-4 text-xl font-extrabold text-[#242424]'>
                  Request Submitted Successfully!
                </h3>
                <p className='mt-2 text-sm leading-6 text-gray-500'>
                  Your request for {selectedPackage.name} has been received. Our
                  team will contact you after reviewing your details. You do not
                  need to make any payment now.
                </p>
                <button
                  type='button'
                  onClick={() =>
                    navigate('/customer/dashboard', {
                      state: { activeTab: 'requests' }
                    })
                  }
                  className='mt-5 cursor-pointer rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700'
                >
                  View My Requests
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitRequest}
                className='rounded-3xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-8'
              >
                {!isAuthenticated && (
                  <div className='mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800'>
                    Please log in to submit your request. Your selected package
                    and food preference will be retained.
                  </div>
                )}

                <div className='mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF7F0] p-4'>
                  <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
                      Selected Package
                    </p>
                    <p className='mt-1 font-extrabold text-[#242424]'>
                      {selectedPackage.name}
                    </p>
                    <p className='mt-1 text-xs capitalize text-gray-500'>
                      {selectedPackage.planType} ·{' '}
                      {selectedPackage.durationDays} days ·{' '}
                      {foodPreference === 'veg'
                        ? 'Vegetarian'
                        : foodPreference === 'nonVeg'
                        ? 'Non-Vegetarian'
                        : 'Not configured'}
                    </p>
                  </div>
                  <p className='text-xl font-extrabold text-red-600'>
                    ₹
                    {Number(selectedPackage.price || 0).toLocaleString('en-IN')}
                  </p>
                </div>

                <div className='mb-7'>
                  <h3 className='flex items-center gap-2 font-extrabold text-[#242424]'>
                    <User size={18} className='text-red-600' /> Customer Details
                  </h3>
                  <div className='mt-4 grid gap-4 sm:grid-cols-2'>
                    <RequestInput
                      label='Full Name'
                      name='fullName'
                      value={requestForm.fullName}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='Email Address'
                      name='email'
                      type='email'
                      value={requestForm.email}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='Mobile Number'
                      name='phone'
                      value={requestForm.phone}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='Alternate Number'
                      name='altPhone'
                      value={requestForm.altPhone}
                      onChange={handleRequestFieldChange}
                    />
                  </div>
                </div>

                <div className='mb-7 border-t border-gray-100 pt-7'>
                  <h3 className='flex items-center gap-2 font-extrabold text-[#242424]'>
                    <MapPin size={18} className='text-red-600' /> Delivery
                    Address
                  </h3>
                  <div className='mt-4 grid gap-4 sm:grid-cols-2'>
                    <RequestInput
                      label='House / Flat / Building'
                      name='houseNo'
                      value={requestForm.houseNo}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='Street / Area'
                      name='street'
                      value={requestForm.street}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='Landmark'
                      name='landmark'
                      value={requestForm.landmark}
                      onChange={handleRequestFieldChange}
                    />
                    <RequestInput
                      label='City'
                      name='city'
                      value={requestForm.city}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='State'
                      name='state'
                      value={requestForm.state}
                      onChange={handleRequestFieldChange}
                      required
                    />
                    <RequestInput
                      label='PIN Code'
                      name='pincode'
                      value={requestForm.pincode}
                      onChange={handleRequestFieldChange}
                      maxLength={6}
                      required
                    />
                    <div>
                      <label className='mb-2 block text-sm font-semibold text-gray-700'>
                        Address Type
                      </label>
                      <select
                        name='addressType'
                        value={requestForm.addressType}
                        onChange={handleRequestFieldChange}
                        className='w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      >
                        <option value='Home'>Home</option>
                        <option value='Work'>Work</option>
                        <option value='Other'>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className='mb-2 block text-sm font-semibold text-gray-700'>
                        Delivery Instructions
                      </label>
                      <input
                        name='instructions'
                        value={requestForm.instructions}
                        onChange={handleRequestFieldChange}
                        placeholder='Optional instructions'
                        className='w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      />
                    </div>
                  </div>
                </div>

                <div className='border-t border-gray-100 pt-7'>
                  <h3 className='flex items-center gap-2 font-extrabold text-[#242424]'>
                    <CalendarDays size={18} className='text-red-600' />{' '}
                    Subscription Start Date
                  </h3>
                  <div className='mt-4 max-w-sm'>
                    <label className='mb-2 block text-sm font-semibold text-gray-700'>
                      Preferred Start Date
                    </label>
                    <input
                      type='date'
                      name='startDate'
                      min={getLocalDate()}
                      value={requestForm.startDate}
                      onChange={handleRequestFieldChange}
                      required
                      className='w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
                    />
                  </div>
                </div>

                <div className='mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-800'>
                  <strong>What happens next?</strong> Our team will contact you,
                  verify your details and confirm delivery availability. A
                  payment request will be shared only after approval.
                </div>
                <button
                  type='submit'
                  disabled={submittingRequest || !selectedPackage.isActive}
                  className='mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
                >
                  {submittingRequest
                    ? 'Submitting Request...'
                    : 'Request for UtKalyn Kitchen'}
                  {!submittingRequest && <Send size={17} />}
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
    </>
  )
}

// =====================================
// REUSABLE COMPONENTS
// =====================================

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className='rounded-xl bg-[#FAF7F0] p-3 sm:p-4'>
    <Icon size={19} className='text-red-600' />
    <p className='mt-3 text-[11px] font-medium text-gray-400'>{label}</p>
    <p className='mt-1 text-sm font-bold text-[#242424]'>{value}</p>
  </div>
)

const RequestInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  maxLength
}) => (
  <div>
    <label
      htmlFor={name}
      className='mb-2 block text-sm font-semibold text-gray-700'
    >
      {label}
      {required && <span className='ml-1 text-red-500'>*</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder || `Enter ${label.toLowerCase()}`}
      required={required}
      maxLength={maxLength}
      className='w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#252525] outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
    />
  </div>
)

const Feature = ({ text }) => (
  <div className='flex items-start gap-2.5'>
    <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600'>
      <Check size={13} strokeWidth={3} />
    </span>
    <p className='text-sm leading-5 text-gray-600'>{text}</p>
  </div>
)

const MealPreview = ({ title, subtitle, icon: Icon, items }) => (
  <div className='overflow-hidden rounded-2xl border border-[#eee5da] bg-white shadow-sm'>
    <div className='flex items-center gap-3 border-b border-gray-100 p-4 sm:p-5'>
      <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600'>
        <Icon size={21} />
      </div>

      <div>
        <h3 className='font-extrabold text-[#242424]'>{title}</h3>
        <p className='text-xs text-gray-400'>{subtitle}</p>
      </div>

      <span className='ml-auto shrink-0 text-xs font-semibold text-gray-400'>
        {items.length} {items.length === 1 ? 'Dish' : 'Dishes'}
      </span>
    </div>

    <div className='space-y-4 p-4 sm:p-5'>
      {items.length > 0 ? (
        items.map((item, index) => (
          <div
            key={item._id || `${item.name}-${index}`}
            className='flex items-center gap-3'
          >
            <div className='h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#FAF7F0]'>
              {item.image?.url ? (
                <img
                  src={item.image.url}
                  alt={item.name}
                  loading='lazy'
                  className='h-full w-full object-cover'
                />
              ) : (
                <div className='flex h-full items-center justify-center'>
                  <Utensils size={20} className='text-gray-300' />
                </div>
              )}
            </div>

            <div className='min-w-0'>
              <h4 className='text-sm font-bold text-[#242424]'>{item.name}</h4>

              {item.description && (
                <p className='mt-1 line-clamp-2 text-xs leading-5 text-gray-500'>
                  {item.description}
                </p>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className='py-6 text-center'>
          <Utensils size={25} className='mx-auto text-gray-300' />
          <p className='mt-2 text-sm text-gray-400'>
            No dishes available for this meal.
          </p>
        </div>
      )}
    </div>
  </div>
)

export default PackageDetails
