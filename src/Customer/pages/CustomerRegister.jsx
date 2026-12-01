import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Building2,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  UtensilsCrossed
} from 'lucide-react'

import { registerCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import {
  clearCustomerError,
  clearCustomerSuccess
} from '../../redux/features/customerAuth/customerAuthSlice'

// =============================================
// STATES
// =============================================

const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
]

const addressTypes = ['Home', 'Work', 'Other']

// =============================================
// INITIAL FORM
// =============================================

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  altPhone: '',
  password: '',
  confirmPassword: '',
  houseNo: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  addressType: 'Home',
  instructions: '',
  acceptTerms: false
}

// =============================================
// INPUT STYLES
// =============================================

const inputBase =
  'w-full min-w-0 rounded-xl border bg-white py-3 pl-4 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:ring-2'

const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'

const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

// =============================================
// NORMALIZE INDIAN PHONE NUMBER
// =============================================

const normalizePhone = phone => {
  const value = phone.trim()

  if (/^[6-9]\d{9}$/.test(value)) {
    return `+91${value}`
  }

  return value
}

// =============================================
// REUSABLE FIELD
// =============================================

const Field = ({ label, icon: Icon, error, required, children }) => (
  <div className='min-w-0'>
    <label className='mb-2 block text-sm font-semibold text-gray-700'>
      {label}
      {required && <span className='ml-1 text-red-600'>*</span>}
    </label>

    <div className='relative'>
      {Icon && (
        <Icon
          size={18}
          className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
        />
      )}

      {children}
    </div>

    {error && (
      <p className='mt-1.5 text-xs font-medium text-red-600'>{error}</p>
    )}
  </div>
)

// =============================================
// SECTION TITLE
// =============================================

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className='flex items-center gap-3 border-b border-gray-100 pb-4'>
    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600'>
      <Icon size={19} />
    </div>

    <div className='min-w-0'>
      <h2 className='text-base font-bold text-gray-800 sm:text-lg'>{title}</h2>

      <p className='mt-0.5 text-xs text-gray-500 sm:text-sm'>{subtitle}</p>
    </div>
  </div>
)

// =============================================
// CUSTOMER REGISTER
// =============================================

const CustomerRegister = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ===========================================
  // REDUX STATE
  // ===========================================

  const { loading, error } = useSelector(state => state.customerAuth)

  // ===========================================
  // LOCAL STATE
  // ===========================================

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // ===========================================
  // CLEAR PREVIOUS ERRORS
  // ===========================================

  useEffect(() => {
    dispatch(clearCustomerError())
    dispatch(clearCustomerSuccess())
  }, [dispatch])

  // ===========================================
  // HANDLE INPUT CHANGE
  // ===========================================

  const handleChange = e => {
    const { name, value, type, checked } = e.target

    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    if (error) {
      dispatch(clearCustomerError())
    }
  }

  // ===========================================
  // VALIDATION
  // ===========================================

  const validate = () => {
    const e = {}

    if (!form.fullName.trim()) {
      e.fullName = 'Full name is required'
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      e.email = 'Enter a valid email'
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      e.phone = 'Enter a valid 10-digit mobile number'
    }

    if (form.altPhone && !/^[6-9]\d{9}$/.test(form.altPhone.trim())) {
      e.altPhone = 'Enter a valid 10-digit mobile number'
    }

    if (form.password.length < 8) {
      e.password = 'Password must be at least 8 characters'
    }

    if (form.confirmPassword !== form.password) {
      e.confirmPassword = 'Passwords do not match'
    }

    if (!form.houseNo.trim()) {
      e.houseNo = 'House / flat number is required'
    }

    if (!form.street.trim()) {
      e.street = 'Street / area is required'
    }

    if (!form.city.trim()) {
      e.city = 'City is required'
    }

    if (!form.state) {
      e.state = 'Select your state'
    }

    if (!/^\d{6}$/.test(form.pincode.trim())) {
      e.pincode = 'Enter a valid 6-digit PIN code'
    }

    if (!form.acceptTerms) {
      e.acceptTerms = 'Please accept the Terms and Conditions'
    }

    return e
  }

  // ===========================================
  // SUBMIT FORM
  // ===========================================

  const handleSubmit = async ev => {
    ev.preventDefault()

    dispatch(clearCustomerError())

    const validationErrors = validate()

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    try {
      // =======================================
      // NORMALIZE PHONE NUMBERS
      // =======================================

      const phone = normalizePhone(form.phone)

      const altPhone = form.altPhone ? normalizePhone(form.altPhone) : ''

      // =======================================
      // PREPARE BACKEND PAYLOAD
      // =======================================

      const payload = {
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone,
        altPhone,
        password: form.password,

        address: {
          houseNo: form.houseNo.trim(),
          street: form.street.trim(),
          landmark: form.landmark.trim(),
          city: form.city.trim(),
          state: form.state,
          pincode: form.pincode.trim(),
          addressType: form.addressType,
          instructions: form.instructions.trim()
        }
      }

      // =======================================
      // REGISTER CUSTOMER API
      // =======================================

      await dispatch(registerCustomer(payload)).unwrap()

      // =======================================
      // NAVIGATE TO OTP VERIFICATION
      // =======================================

      navigate('/customer/verify-phone-otp', {
        replace: true,
        state: {
          phone
        }
      })
    } catch (err) {
      console.error('Customer Registration Error:', err)
    }
  }

  // ===========================================
  // INPUT CLASS
  // ===========================================

  const cls = (name, withIcon = false) =>
    `${inputBase} ${withIcon ? 'pl-11' : ''} ${
      errors[name] ? inputErr : inputOk
    }`

  // ===========================================
  // UI
  // ===========================================

  return (
    <section
      className='
        min-h-screen
        bg-gray-50
        px-3
        pt-28
        pb-28
        sm:px-6
        sm:pt-28
        sm:pb-16
        lg:px-10
      '
    >
      <div
        className='
          mx-auto
          w-full
          max-w-5xl
          overflow-hidden
          rounded-2xl
          border
          border-gray-100
          bg-white
          shadow-sm
          sm:rounded-3xl
        '
      >
        {/* =====================================
            HEADER
        ===================================== */}

        <div className='border-b border-gray-100 px-5 py-6 sm:px-8 sm:py-8 lg:px-10'>
          <div className='flex items-center gap-3'>
            <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600'>
              <UtensilsCrossed size={23} />
            </div>

            <div className='min-w-0'>
              <h1 className='text-xl font-extrabold text-gray-900 sm:text-2xl'>
                Create your account
              </h1>

              <p className='mt-1 text-xs text-gray-500 sm:text-sm'>
                Register to enjoy fresh meals and flexible subscriptions.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================
            REGISTRATION FORM
        ===================================== */}

        <form
          onSubmit={handleSubmit}
          noValidate
          className='space-y-8 px-5 py-7 sm:px-8 sm:py-9 lg:px-10'
        >
          {/* ===================================
              PERSONAL INFORMATION
          =================================== */}

          <div className='space-y-5'>
            <SectionTitle
              icon={User}
              title='Personal Information'
              subtitle='Enter your basic account details'
            />

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              {/* Full Name */}

              <div className='sm:col-span-2'>
                <Field
                  label='Full name'
                  icon={User}
                  required
                  error={errors.fullName}
                >
                  <input
                    type='text'
                    name='fullName'
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder='Enter your full name'
                    autoComplete='name'
                    className={cls('fullName', true)}
                  />
                </Field>
              </div>

              {/* Email */}

              <Field
                label='Email address'
                icon={Mail}
                required
                error={errors.email}
              >
                <input
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='you@example.com'
                  autoComplete='email'
                  className={cls('email', true)}
                />
              </Field>

              {/* Mobile */}

              <Field
                label='Mobile number'
                icon={Phone}
                required
                error={errors.phone}
              >
                <input
                  type='tel'
                  inputMode='numeric'
                  maxLength={10}
                  name='phone'
                  value={form.phone}
                  onChange={handleChange}
                  placeholder='10-digit mobile number'
                  autoComplete='tel'
                  className={cls('phone', true)}
                />
              </Field>

              {/* Password */}

              <Field
                label='Password'
                icon={Lock}
                required
                error={errors.password}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                  placeholder='Minimum 8 characters'
                  autoComplete='new-password'
                  className={`${cls('password', true)} pr-11`}
                />

                <button
                  type='button'
                  onClick={() => setShowPassword(prev => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute right-3 top-3 text-gray-400 hover:text-red-600'
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </Field>

              {/* Confirm Password */}

              <Field
                label='Confirm password'
                icon={Lock}
                required
                error={errors.confirmPassword}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='confirmPassword'
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder='Re-enter password'
                  autoComplete='new-password'
                  className={cls('confirmPassword', true)}
                />
              </Field>
            </div>
          </div>

          {/* ===================================
              DELIVERY ADDRESS
          =================================== */}

          <div className='space-y-5'>
            <SectionTitle
              icon={MapPin}
              title='Delivery Address'
              subtitle='Where should we deliver your meals?'
            />

            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
              {/* House Number */}

              <Field
                label='House / Flat / Building'
                icon={Building2}
                required
                error={errors.houseNo}
              >
                <input
                  name='houseNo'
                  value={form.houseNo}
                  onChange={handleChange}
                  placeholder='Enter house or flat number'
                  className={cls('houseNo', true)}
                />
              </Field>

              {/* Street */}

              <Field
                label='Street / Area / Locality'
                icon={MapPin}
                required
                error={errors.street}
              >
                <input
                  name='street'
                  value={form.street}
                  onChange={handleChange}
                  placeholder='Enter street or area'
                  className={cls('street', true)}
                />
              </Field>

              {/* Landmark */}

              <Field label='Landmark' icon={Landmark} error={errors.landmark}>
                <input
                  name='landmark'
                  value={form.landmark}
                  onChange={handleChange}
                  placeholder='Nearby landmark (optional)'
                  className={cls('landmark', true)}
                />
              </Field>

              {/* City */}

              <Field label='City' required error={errors.city}>
                <input
                  name='city'
                  value={form.city}
                  onChange={handleChange}
                  placeholder='Enter your city'
                  autoComplete='address-level2'
                  className={cls('city')}
                />
              </Field>

              {/* State */}

              <Field label='State' required error={errors.state}>
                <select
                  name='state'
                  value={form.state}
                  onChange={handleChange}
                  autoComplete='address-level1'
                  className={cls('state')}
                >
                  <option value=''>Select state</option>

                  {states.map(state => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </Field>

              {/* PIN Code */}

              <Field label='PIN code' required error={errors.pincode}>
                <input
                  inputMode='numeric'
                  maxLength={6}
                  name='pincode'
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder='6-digit PIN code'
                  autoComplete='postal-code'
                  className={cls('pincode')}
                />
              </Field>

              {/* Alternate Phone */}

              <Field label='Alternate phone' error={errors.altPhone}>
                <input
                  type='tel'
                  inputMode='numeric'
                  maxLength={10}
                  name='altPhone'
                  value={form.altPhone}
                  onChange={handleChange}
                  placeholder='Optional mobile number'
                  className={cls('altPhone')}
                />
              </Field>
            </div>

            {/* =================================
                ADDRESS TYPE
            ================================= */}

            <div>
              <p className='mb-3 text-sm font-semibold text-gray-700'>
                Save address as
              </p>

              <div className='grid grid-cols-3 gap-2 sm:flex'>
                {addressTypes.map(type => (
                  <button
                    key={type}
                    type='button'
                    onClick={() =>
                      setForm(prev => ({
                        ...prev,
                        addressType: type
                      }))
                    }
                    aria-pressed={form.addressType === type}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                      form.addressType === type
                        ? 'border-red-600 bg-red-600 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-red-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* =================================
                DELIVERY INSTRUCTIONS
            ================================= */}

            <Field label='Delivery instructions'>
              <textarea
                name='instructions'
                value={form.instructions}
                onChange={handleChange}
                rows={3}
                placeholder='Any special delivery instructions? (Optional)'
                className={`${inputBase} ${inputOk} resize-none`}
              />
            </Field>
          </div>

          {/* ===================================
              TERMS AND CONDITIONS
          =================================== */}

          <div>
            <label className='flex cursor-pointer items-start gap-3 text-sm text-gray-600'>
              <input
                type='checkbox'
                name='acceptTerms'
                checked={form.acceptTerms}
                onChange={handleChange}
                className='mt-1 h-4 w-4 shrink-0 accent-red-600'
              />

              <span>
                I agree to the{' '}
                <Link
                  to='/terms'
                  className='font-semibold text-red-600 hover:underline'
                >
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link
                  to='/privacy'
                  className='font-semibold text-red-600 hover:underline'
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {errors.acceptTerms && (
              <p className='mt-2 text-xs font-medium text-red-600'>
                {errors.acceptTerms}
              </p>
            )}
          </div>

          {/* ===================================
              API ERROR
          =================================== */}

          {error && (
            <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3'>
              <p className='text-sm font-medium text-red-600'>{error}</p>
            </div>
          )}

          {/* ===================================
              SUBMIT BUTTON
          =================================== */}

          <div className='space-y-4 border-t border-gray-100 pt-6'>
            <button
              type='submit'
              disabled={loading}
              className='
                w-full
                rounded-xl
                bg-gradient-to-r
                from-red-600
                to-orange-500
                py-3.5
                text-sm
                font-bold
                text-white
                shadow-lg
                shadow-red-600/20
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:shadow-xl
                disabled:cursor-not-allowed
                disabled:opacity-60
                sm:rounded-full
              '
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>

            {/* LOGIN */}

            <p className='text-center text-sm text-gray-500'>
              Already have an account?{' '}
              <Link
                to='/customer'
                className='font-bold text-red-600 hover:underline'
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default CustomerRegister
