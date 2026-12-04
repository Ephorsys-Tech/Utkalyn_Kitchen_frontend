import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CalendarDays,
  MapPin,
  User,
  Phone,
  Mail,
  Home,
  Package,
  ShieldCheck,
  Info
} from 'lucide-react'

import { fetchSinglePackage } from '../../redux/features/package/packageThunk'
import { fetchCustomerProfile } from '../../redux/features/customerAuth/customerAuthThunk'
import SEO from '../../components/SEO'

// =====================================
// HELPERS
// =====================================

const getTodayDate = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const formatSavedAddress = address =>
  [
    address?.houseNo,
    address?.street,
    address?.landmark,
    address?.city,
    address?.state,
    address?.pincode
  ]
    .filter(Boolean)
    .join(', ')

// Keep Indian mobile numbers in 10-digit format.
// Handles values stored as 9876543210, +919876543210 or 09876543210.
const normalizeIndianPhone = phone => {
  let digits = String(phone || '').replace(/\\D/g, '')

  if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2)
  }

  if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1)
  }

  return digits.slice(0, 10)
}

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  houseNo: '',
  street: '',
  landmark: '',
  addressType: 'Home',
  city: '',
  state: 'Odisha',
  pincode: '',
  startDate: getTodayDate(),
  instructions: ''
}

// =====================================
// MAIN COMPONENT
// =====================================

const SubscriptionConfirmation = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  // Package information passed from PackageDetails
  const subscriptionData = location.state || {}

  const { packageId, packageSlug, foodPreference } = subscriptionData

  // Redux package state
  const {
    selectedPackage,
    loading: packageLoading,
    error: packageError
  } = useSelector(state => state.package)

  const { customer, accessToken } = useSelector(state => state.customerAuth)

  // Local state
  const [formData, setFormData] = useState(initialForm)
  const [formErrors, setFormErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [selectedAddressId, setSelectedAddressId] = useState('')

  // =====================================
  // SAVED ADDRESSES
  // =====================================

  const savedAddresses = useMemo(() => {
    const addresses = []

    // Registered address
    if (customer?.address && Object.values(customer.address).some(Boolean)) {
      addresses.push({
        ...customer.address,
        _id: 'registered-address',
        label: customer.address.addressType || 'Registered Address',
        isRegistered: true
      })
    }

    // Additional saved addresses
    if (Array.isArray(customer?.savedAddresses)) {
      addresses.push(...customer.savedAddresses)
    }

    return addresses
  }, [customer])

  // =====================================
  // FETCH PACKAGE
  // =====================================

  useEffect(() => {
    if (packageSlug && selectedPackage?.slug !== packageSlug) {
      dispatch(fetchSinglePackage(packageSlug))
    }
  }, [dispatch, packageSlug, selectedPackage?.slug])

  // =====================================
  // FETCH CUSTOMER PROFILE
  // =====================================

  useEffect(() => {
    if (accessToken && !customer) {
      dispatch(fetchCustomerProfile())
    }
  }, [dispatch, accessToken, customer])

  // =====================================
  // AUTO-FILL CUSTOMER DETAILS
  // =====================================

  useEffect(() => {
    if (!customer) return

    setFormData(previous => ({
      ...previous,
      fullName: previous.fullName || customer.fullName || '',
      phone: previous.phone || normalizeIndianPhone(customer.phone),
      email: previous.email || customer.email || ''
    }))
  }, [customer])

  // =====================================
  // AUTO-SELECT REGISTERED ADDRESS
  // =====================================

  useEffect(() => {
    if (!selectedAddressId && savedAddresses.length > 0) {
      const registered = savedAddresses.find(
        item => item._id === 'registered-address'
      )

      if (registered) {
        applySavedAddress(registered)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedAddresses])

  // =====================================
  // SCROLL TO TOP
  // =====================================

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // =====================================
  // PACKAGE DATA
  // =====================================

  const currentPackage =
    selectedPackage?.slug === packageSlug ? selectedPackage : null

  const packagePrice = Number(currentPackage?.price || 0)
  const durationDays = Number(currentPackage?.durationDays || 0)

  const mealPreference = currentPackage?.mealPreference

  const mealLabel =
    mealPreference === 'both'
      ? 'Lunch + Dinner'
      : mealPreference === 'lunch'
      ? 'Lunch Only'
      : mealPreference === 'dinner'
      ? 'Dinner Only'
      : 'Not specified'

  const foodLabel =
    foodPreference === 'veg'
      ? 'Vegetarian'
      : foodPreference === 'nonVeg'
      ? 'Non-Vegetarian'
      : 'Not selected'

  const formattedPrice = useMemo(() => {
    return packagePrice.toLocaleString('en-IN')
  }, [packagePrice])

  // =====================================
  // APPLY SAVED ADDRESS
  // =====================================

  const applySavedAddress = address => {
    if (!address) return

    setSelectedAddressId(address._id || '')

    setFormData(previous => ({
      ...previous,
      houseNo: address.houseNo || '',
      street: address.street || '',
      landmark: address.landmark || '',
      city: address.city || '',
      state: address.state || 'Odisha',
      pincode: address.pincode || '',
      addressType: address.addressType || address.label || 'Home',
      instructions: address.instructions || ''
    }))

    setFormErrors(previous => ({
      ...previous,
      houseNo: '',
      street: '',
      city: '',
      state: '',
      pincode: ''
    }))
  }

  // =====================================
  // FORM HANDLER
  // =====================================

  const handleChange = e => {
    const { name, value } = e.target

    const addressFields = [
      'houseNo',
      'street',
      'landmark',
      'addressType',
      'city',
      'state',
      'pincode'
    ]

    let updatedValue = value

    // The +91 prefix is displayed separately, so keep only 10 digits.
    if (name === 'phone') {
      updatedValue = value.replace(/\\D/g, '').slice(0, 10)
    }

    // If the customer edits a saved address, treat it as a custom
    // delivery address and remove the saved-address selection highlight.
    if (addressFields.includes(name)) {
      setSelectedAddressId('')
    }

    setFormData(previous => ({
      ...previous,
      [name]: updatedValue
    }))

    setFormErrors(previous => ({
      ...previous,
      [name]: ''
    }))
  }

  // =====================================
  // FORM VALIDATION
  // =====================================

  const validateForm = () => {
    const errors = {}

    if (!formData.fullName.trim()) {
      errors.fullName = 'Please enter your full name.'
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      errors.phone = 'Enter a valid 10-digit mobile number.'
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      errors.email = 'Enter a valid email address.'
    }

    if (!formData.houseNo.trim()) {
      errors.houseNo = 'Please enter your house / flat number.'
    }

    if (!formData.street.trim()) {
      errors.street = 'Please enter your street / area.'
    }

    if (!formData.city.trim()) {
      errors.city = 'Please enter your city.'
    }

    if (!formData.state.trim()) {
      errors.state = 'Please enter your state.'
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      errors.pincode = 'Enter a valid 6-digit PIN code.'
    }

    if (!formData.startDate) {
      errors.startDate = 'Please select your subscription start date.'
    } else if (formData.startDate < getTodayDate()) {
      errors.startDate = 'Start date cannot be in the past.'
    }

    setFormErrors(errors)

    return Object.keys(errors).length === 0
  }

  // =====================================
  // CONTINUE TO PAYMENT
  // =====================================

  const handleSubmit = e => {
    e.preventDefault()

    if (submitting) return

    if (!validateForm()) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      return
    }

    if (!currentPackage || !packageId || !foodPreference) {
      return
    }

    setSubmitting(true)

    const confirmationData = {
      packageId,
      packageSlug,
      packageName: currentPackage.name,
      planType: currentPackage.planType,
      durationDays,
      mealPreference,
      foodPreference,

      price: packagePrice,
      currency: currentPackage.currency || 'INR',

      deliveryDetails: {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        houseNo: formData.houseNo.trim(),
        street: formData.street.trim(),
        landmark: formData.landmark.trim(),
        addressType: formData.addressType,
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
        instructions: formData.instructions.trim()
      },

      startDate: formData.startDate
    }

    navigate('/customer/subscription/payment', {
      state: confirmationData
    })
  }

  // =====================================
  // INVALID PAGE STATE
  // =====================================

  if (!packageSlug || !packageId || !foodPreference) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0] px-5'>
        <div className='w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm'>
          <Info size={35} className='mx-auto text-red-400' />

          <h2 className='mt-4 text-xl font-extrabold text-[#242424]'>
            Subscription details missing
          </h2>

          <p className='mt-2 text-sm leading-6 text-gray-500'>
            Please select a package and food preference before continuing.
          </p>

          <button
            type='button'
            onClick={() => navigate('/packages')}
            className='mt-6 cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700'
          >
            Explore Packages
          </button>
        </div>
      </div>
    )
  }

  // =====================================
  // LOADING STATE
  // =====================================

  if (packageLoading && !currentPackage) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0]'>
        <div className='text-center'>
          <div className='mx-auto h-10 w-10 animate-spin rounded-full border-4 border-red-100 border-t-red-600' />

          <p className='mt-4 text-sm text-gray-500'>
            Preparing your subscription...
          </p>
        </div>
      </div>
    )
  }

  // =====================================
  // PACKAGE NOT FOUND
  // =====================================

  if (!currentPackage) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0] px-5'>
        <div className='max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center'>
          <Info size={32} className='mx-auto text-red-400' />

          <h2 className='mt-4 text-xl font-bold text-[#242424]'>
            Unable to load package
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            {packageError || 'Please select your package again.'}
          </p>

          <button
            type='button'
            onClick={() => navigate('/packages')}
            className='mt-5 cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white'
          >
            Back to Packages
          </button>
        </div>
      </div>
    )
  }

  // =====================================
  // MAIN UI
  // =====================================

  return (
    <>
      <SEO
        title='Confirm Your Subscription | Utkalyn Kitchen'
        description='Confirm your meal subscription package and delivery details with Utkalyn Kitchen.'
      />

      <main className='min-h-screen bg-[#FAF7F0] pb-16'>
        {/* PAGE HEADER */}

        <section className='border-b border-gray-100 bg-white px-4 py-5 sm:px-8 lg:px-14'>
          <div className='mx-auto max-w-[1280px]'>
            <button
              type='button'
              onClick={() => navigate(-1)}
              className='inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-red-600'
            >
              <ArrowLeft size={17} />
              Back
            </button>
          </div>
        </section>

        <div className='mx-auto max-w-[1280px] px-4 pt-8 sm:px-8 lg:px-14'>
          {/* TITLE */}

          <div className='mb-8'>
            <span className='text-xs font-bold uppercase tracking-wider text-red-600'>
              Almost There
            </span>

            <h1 className='mt-2 text-2xl font-extrabold text-[#242424] sm:text-4xl'>
              Confirm Your Subscription
            </h1>

            <p className='mt-2 text-sm leading-6 text-gray-500'>
              Review your selected meal plan and provide your delivery details.
            </p>
          </div>

          {/* MAIN GRID */}

          <div className='grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_380px]'>
            {/* LEFT: DELIVERY FORM */}

            <form
              id='subscription-confirmation-form'
              onSubmit={handleSubmit}
              className='space-y-6'
            >
              {/* CUSTOMER DETAILS */}

              <section className='rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'>
                <div className='mb-6 flex items-center gap-3'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                    <User size={21} />
                  </div>

                  <div>
                    <h2 className='text-lg font-extrabold text-[#242424]'>
                      Customer Information
                    </h2>

                    <p className='text-xs text-gray-400'>
                      Enter your contact details.
                    </p>
                  </div>
                </div>

                <div className='grid gap-5 sm:grid-cols-2'>
                  <FormField
                    label='Full Name'
                    name='fullName'
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder='Enter your full name'
                    icon={User}
                    error={formErrors.fullName}
                    required
                  />

                  <FormField
                    label='Mobile Number'
                    name='phone'
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder='Enter 10-digit mobile number'
                    icon={Phone}
                    error={formErrors.phone}
                    inputType='tel'
                    maxLength={10}
                    countryCode='+91'
                    required
                  />

                  <div className='sm:col-span-2'>
                    <FormField
                      label='Email Address'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      placeholder='Enter your email address (optional)'
                      icon={Mail}
                      error={formErrors.email}
                      inputType='email'
                    />
                  </div>
                </div>
              </section>

              {/* DELIVERY ADDRESS */}

              <section className='rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'>
                <div className='mb-6 flex items-center gap-3'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h2 className='text-lg font-extrabold text-[#242424]'>
                      Delivery Address
                    </h2>

                    <p className='text-xs text-gray-400'>
                      Where should we deliver your meals?
                    </p>
                  </div>
                </div>

                {savedAddresses.length > 0 && (
                  <div className='mb-5'>
                    <p className='mb-2 text-xs font-bold uppercase tracking-wide text-gray-500'>
                      Select a saved address
                    </p>

                    <div className='grid gap-2 sm:grid-cols-2'>
                      {savedAddresses.map((savedAddress, index) => {
                        const addressId = savedAddress._id || `saved-${index}`

                        const isSelected = selectedAddressId === addressId

                        return (
                          <button
                            key={addressId}
                            type='button'
                            onClick={() => applySavedAddress(savedAddress)}
                            className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                              isSelected
                                ? 'border-red-500 bg-red-50 ring-2 ring-red-100'
                                : 'border-gray-200 bg-white hover:border-red-200'
                            }`}
                          >
                            <span className='flex items-center justify-between gap-2'>
                              <span className='text-sm font-bold text-[#242424]'>
                                {savedAddress.label ||
                                  savedAddress.addressType ||
                                  'Saved Address'}
                              </span>

                              {isSelected && (
                                <Check size={16} className='text-red-600' />
                              )}
                            </span>

                            <span className='mt-1 block text-xs leading-5 text-gray-500'>
                              {formatSavedAddress(savedAddress)}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className='grid gap-5 sm:grid-cols-2'>
                  <FormField
                    label='House / Flat / Building'
                    name='houseNo'
                    value={formData.houseNo}
                    onChange={handleChange}
                    placeholder='Enter house / flat number'
                    icon={Home}
                    error={formErrors.houseNo}
                    required
                  />

                  <FormField
                    label='Street / Area'
                    name='street'
                    value={formData.street}
                    onChange={handleChange}
                    placeholder='Enter street / area'
                    error={formErrors.street}
                    required
                  />

                  <FormField
                    label='Landmark'
                    name='landmark'
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder='Nearby landmark (optional)'
                  />

                  <div className='min-w-0'>
                    <label
                      htmlFor='addressType'
                      className='mb-2 block text-sm font-semibold text-[#242424]'
                    >
                      Address Type
                      <span className='ml-1 text-red-500'>*</span>
                    </label>

                    <select
                      id='addressType'
                      name='addressType'
                      value={formData.addressType}
                      onChange={handleChange}
                      className='w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-700 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-50'
                    >
                      <option value='Home'>Home</option>
                      <option value='Work'>Work</option>
                      <option value='Other'>Other</option>
                    </select>
                  </div>

                  <FormField
                    label='City'
                    name='city'
                    value={formData.city}
                    onChange={handleChange}
                    placeholder='Enter city'
                    error={formErrors.city}
                    required
                  />

                  <FormField
                    label='State'
                    name='state'
                    value={formData.state}
                    onChange={handleChange}
                    placeholder='Enter state'
                    error={formErrors.state}
                    required
                  />

                  <FormField
                    label='PIN Code'
                    name='pincode'
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder='6-digit PIN code'
                    error={formErrors.pincode}
                    inputType='text'
                    maxLength={6}
                    required
                  />
                </div>
              </section>

              {/* SUBSCRIPTION START DATE */}

              <section className='rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'>
                <div className='mb-6 flex items-center gap-3'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                    <CalendarDays size={21} />
                  </div>

                  <div>
                    <h2 className='text-lg font-extrabold text-[#242424]'>
                      Subscription Start Date
                    </h2>

                    <p className='text-xs text-gray-400'>
                      Choose when you want your meal service to begin.
                    </p>
                  </div>
                </div>

                <FormField
                  label='Preferred Start Date'
                  name='startDate'
                  value={formData.startDate}
                  onChange={handleChange}
                  inputType='date'
                  error={formErrors.startDate}
                  min={getTodayDate()}
                  required
                />

                <div className='mt-4 flex gap-2 rounded-xl bg-[#FAF7F0] p-4'>
                  <Info size={17} className='mt-0.5 shrink-0 text-red-500' />

                  <p className='text-xs leading-5 text-gray-500'>
                    Your subscription start date will be subject to order
                    confirmation and delivery availability.
                  </p>
                </div>
              </section>

              {/* DELIVERY INSTRUCTIONS */}

              <section className='rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'>
                <h2 className='text-lg font-extrabold text-[#242424]'>
                  Additional Instructions
                </h2>

                <p className='mt-1 text-xs text-gray-400'>
                  Any special instructions for delivery? (Optional)
                </p>

                <textarea
                  name='instructions'
                  value={formData.instructions}
                  onChange={handleChange}
                  rows={3}
                  placeholder='Example: Please call before delivery...'
                  className='mt-5 w-full resize-none rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:ring-2 focus:ring-red-50'
                />
              </section>

              {/* DESKTOP SUBMIT */}

              <button
                type='submit'
                disabled={submitting}
                className='hidden w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 sm:flex'
              >
                {submitting ? 'Please wait...' : 'Continue to Payment'}
                <ArrowRight size={18} />
              </button>
            </form>

            {/* RIGHT: ORDER SUMMARY */}

            <aside className='space-y-5 lg:sticky lg:top-24'>
              {/* PACKAGE SUMMARY */}

              <section className='rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-6'>
                <div className='mb-5 flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                    <Package size={20} />
                  </div>

                  <div>
                    <h2 className='font-extrabold text-[#242424]'>
                      Order Summary
                    </h2>

                    <p className='text-xs text-gray-400'>
                      Review your selected package
                    </p>
                  </div>
                </div>

                <div className='rounded-xl bg-[#FAF7F0] p-4'>
                  <span className='rounded-full bg-white px-3 py-1 text-[10px] font-bold capitalize text-red-600'>
                    {currentPackage.planType} Plan
                  </span>

                  <h3 className='mt-3 text-lg font-extrabold text-[#242424]'>
                    {currentPackage.name}
                  </h3>

                  <p className='mt-1 text-xs text-gray-500'>
                    {durationDays} Days Subscription
                  </p>
                </div>

                <div className='mt-5 space-y-4'>
                  <SummaryRow label='Food Preference' value={foodLabel} />

                  <SummaryRow label='Meal Service' value={mealLabel} />

                  <SummaryRow label='Duration' value={`${durationDays} Days`} />

                  <SummaryRow label='Start Date' value={formData.startDate} />
                </div>

                <div className='my-5 border-t border-dashed border-gray-200' />

                <div className='flex items-center justify-between'>
                  <span className='text-sm font-bold text-gray-600'>
                    Package Total
                  </span>

                  <span className='text-xl font-extrabold text-[#242424]'>
                    ₹{formattedPrice}
                  </span>
                </div>

                <p className='mt-2 text-[11px] leading-5 text-gray-400'>
                  Final payable amount will be confirmed before payment.
                </p>
              </section>

              {/* TRUST INFORMATION */}

              <section className='rounded-2xl border border-green-100 bg-green-50/70 p-5'>
                <div className='flex items-center gap-2 text-green-700'>
                  <ShieldCheck size={20} />

                  <h3 className='text-sm font-bold'>
                    Your Subscription Details
                  </h3>
                </div>

                <ul className='mt-4 space-y-3'>
                  {[
                    'Freshly prepared meals',
                    'Selected food preference',
                    'Convenient home delivery',
                    'Clear subscription pricing'
                  ].map(item => (
                    <li
                      key={item}
                      className='flex items-start gap-2 text-xs text-gray-600'
                    >
                      <Check size={15} className='shrink-0 text-green-600' />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* MOBILE SUBMIT */}

              <button
                type='button'
                disabled={submitting}
                onClick={() => {
                  const form = document.getElementById(
                    'subscription-confirmation-form'
                  )

                  form?.requestSubmit()
                }}
                className='flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 sm:hidden'
              >
                {submitting ? 'Please wait...' : 'Continue to Payment'}
                <ArrowRight size={18} />
              </button>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}

// =====================================
// REUSABLE FORM FIELD
// =====================================

const FormField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  inputType = 'text',
  maxLength,
  min,
  required = false,
  countryCode
}) => {
  return (
    <div className='min-w-0'>
      <label
        htmlFor={name}
        className='mb-2 block text-sm font-semibold text-[#242424]'
      >
        {label}

        {required && <span className='ml-1 text-red-500'>*</span>}
      </label>

      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 transition focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-50 ${
          error ? 'border-red-400' : 'border-gray-200'
        }`}
      >
        {Icon && <Icon size={17} className='shrink-0 text-gray-400' />}

        {countryCode && (
          <span className='shrink-0 border-r border-gray-200 pr-3 text-sm font-semibold text-gray-600'>
            {countryCode}
          </span>
        )}

        <input
          id={name}
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          min={min}
          required={required}
          className='min-w-0 w-full bg-transparent py-3.5 text-sm text-gray-700 outline-none placeholder:text-gray-400'
        />
      </div>

      {error && <p className='mt-1.5 text-xs text-red-500'>{error}</p>}
    </div>
  )
}

// =====================================
// SUMMARY ROW
// =====================================

const SummaryRow = ({ label, value }) => {
  return (
    <div className='flex items-start justify-between gap-3'>
      <span className='text-xs text-gray-500'>{label}</span>

      <span className='text-right text-xs font-bold text-[#242424]'>
        {value}
      </span>
    </div>
  )
}

export default SubscriptionConfirmation
