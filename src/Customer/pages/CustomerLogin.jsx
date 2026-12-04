
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Eye, EyeOff, Lock, User, UtensilsCrossed } from 'lucide-react'

import { loginCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import { clearCustomerError } from '../../redux/features/customerAuth/customerAuthSlice'

// =============================================
// INPUT STYLES
// =============================================

const inputBase =
  'h-12 w-full rounded-xl border bg-[#FFFEFC] py-3 pl-11 pr-4 text-sm text-[#242424] outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-4'

const inputOk =
  'border-[#E8E1D7] focus:border-[#B91C1C] focus:ring-red-600/10'

const inputErr =
  'border-red-500 focus:border-red-500 focus:ring-red-100'

// =============================================
// NORMALIZE INDIAN MOBILE NUMBER
// =============================================

const normalizePhone = value => {
  const phone = value.trim()

  // 10 digit: 6371287364
  if (/^[6-9]\d{9}$/.test(phone)) {
    return `+91${phone}`
  }

  // 12 digit: 916371287364
  if (/^91[6-9]\d{9}$/.test(phone)) {
    return `+${phone}`
  }

  // E.164: +916371287364
  if (/^\+91[6-9]\d{9}$/.test(phone)) {
    return phone
  }

  return phone
}

// =============================================
// VALIDATE EMAIL OR INDIAN MOBILE NUMBER
// =============================================

const isValidIdentifier = value => {
  const id = value.trim()

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id)

  const isPhone =
    /^[6-9]\d{9}$/.test(id) ||
    /^91[6-9]\d{9}$/.test(id) ||
    /^\+91[6-9]\d{9}$/.test(id)

  return isEmail || isPhone
}

// =============================================
// CUSTOMER LOGIN
// =============================================

const CustomerLogin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ===========================================
  // REDUX STATE
  // ===========================================

  const { loading, error } = useSelector(state => state.customerAuth)

  // ===========================================
  // LOCAL STATE
  // ===========================================

  const [form, setForm] = useState({
    identifier: '',
    password: '',
    remember: true
  })

  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // ===========================================
  // CLEAR PREVIOUS ERROR
  // ===========================================

  useEffect(() => {
    dispatch(clearCustomerError())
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

    // Clear field validation error
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // Clear previous API error
    if (error) {
      dispatch(clearCustomerError())
    }
  }

  // ===========================================
  // VALIDATION
  // ===========================================

  const validate = () => {
    const e = {}
    const id = form.identifier.trim()

    if (!id) {
      e.identifier = 'Enter your email or mobile number'
    } else if (!isValidIdentifier(id)) {
      e.identifier = 'Enter a valid email or Indian mobile number'
    }

    if (!form.password) {
      e.password = 'Password is required'
    }

    return e
  }

  // ===========================================
  // LOGIN SUBMIT
  // ===========================================

  const handleSubmit = async ev => {
    ev.preventDefault()

    // Clear previous API error
    dispatch(clearCustomerError())

    const validationErrors = validate()

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    try {
      const identifier = form.identifier.trim()

      // Normalize phone number before API request
      const loginIdentifier =
        isValidIdentifier(identifier) && /^[+0-9]+$/.test(identifier)
          ? normalizePhone(identifier)
          : identifier.toLowerCase()

      // =======================================
      // REDUX LOGIN API
      // =======================================

      await dispatch(
        loginCustomer({
          identifier: loginIdentifier,
          password: form.password
        })
      ).unwrap()

      // =======================================
      // LOGIN SUCCESS
      // =======================================

      navigate('/customer/dashboard', {
        replace: true
      })
    } catch (err) {
      console.error('Customer Login Error:', err)
    }
  }

  // ===========================================
  // INPUT CLASS
  // ===========================================

  const cls = name => `${inputBase} ${errors[name] ? inputErr : inputOk}`

  // ===========================================
  // UI
  // ===========================================

  return (
    <section
      className='
        min-h-screen
        bg-[#FAF7F0]
        px-4
        pt-28
        pb-16
        sm:px-6
        sm:pt-32
        lg:px-8
      '
    >
      <div
        className='
          mx-auto
          w-full
          max-w-xl
          overflow-hidden
          rounded-2xl
          border
          border-[#E9E1D6]
          bg-white
          shadow-[0_12px_45px_rgba(36,36,36,0.07)]
          sm:rounded-3xl
        '
      >
        {/* TOP ACCENT */}
        <div className='h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#F4C542] to-[#B91C1C]' />

        {/* =====================================
            HEADER
        ===================================== */}

        <div className='border-b border-[#F0EBE3] bg-white px-6 py-6 sm:px-9 sm:py-7'>
          <div className='flex items-center gap-3'>
            <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-[#F4C542] shadow-sm'>
              <UtensilsCrossed size={21} strokeWidth={2.2} />
            </div>

            <div className='min-w-0'>
              <h1 className='text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl'>
                Welcome Back
              </h1>

              <p className='mt-1 text-xs leading-5 text-[#898176] sm:text-sm'>
                Login to manage your meals and subscriptions.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================
            LOGIN FORM
        ===================================== */}

        <form
          onSubmit={handleSubmit}
          noValidate
          className='mx-auto flex w-full flex-col space-y-5 px-6 py-7 sm:space-y-6 sm:px-9 sm:py-9'
        >
          {/* FORM HEADING */}

          <div>
            <h2 className='text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl'>
              Login to your account
            </h2>

            <p className='mt-1 text-xs leading-5 text-[#898176] sm:text-sm'>
              Enter your registered email or mobile number.
            </p>
          </div>

          {/* ===================================
              EMAIL / MOBILE
          =================================== */}

          <div>
            <label
              htmlFor='identifier'
              className='mb-2 block text-xs font-bold text-[#39332D] sm:text-sm'
            >
              Email or mobile number
              <span className='ml-1 text-[#B91C1C]'>*</span>
            </label>

            <div className='relative'>
              <User
                size={18}
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49B90]'
              />

              <input
                id='identifier'
                type='text'
                name='identifier'
                value={form.identifier}
                onChange={handleChange}
                placeholder='you@example.com or 9876543210'
                autoComplete='username'
                className={cls('identifier')}
              />
            </div>

            {errors.identifier && (
              <p className='mt-1.5 text-xs font-medium text-red-600'>
                {errors.identifier}
              </p>
            )}
          </div>

          {/* ===================================
              PASSWORD
          =================================== */}

          <div>
            <div className='mb-2 flex items-center justify-between gap-2'>
              <label
                htmlFor='password'
                className='text-xs font-bold text-[#39332D] sm:text-sm'
              >
                Password
                <span className='ml-1 text-[#B91C1C]'>*</span>
              </label>

              <Link
                to='/customer/forgot-password'
                className='text-[11px] font-bold text-[#B91C1C] transition-colors hover:text-[#8F1717] hover:underline sm:text-xs'
              >
                Forgot password?
              </Link>
            </div>

            <div className='relative'>
              <Lock
                size={18}
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49B90]'
              />

              <input
                id='password'
                type={showPassword ? 'text' : 'password'}
                name='password'
                value={form.password}
                onChange={handleChange}
                placeholder='Enter your password'
                autoComplete='current-password'
                className={`${cls('password')} pr-11`}
              />

              <button
                type='button'
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-[#A49B90] transition-colors hover:text-[#B91C1C]'
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className='mt-1.5 text-xs font-medium text-red-600'>
                {errors.password}
              </p>
            )}
          </div>

          {/* ===================================
              API ERROR
          =================================== */}

          {error && (
            <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3'>
              <p className='text-xs font-medium leading-5 text-red-700 sm:text-sm'>
                {error}
              </p>
            </div>
          )}

          {/* ===================================
              REMEMBER ME
          =================================== */}

          <label className='flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#625B53] sm:text-sm'>
            <input
              type='checkbox'
              name='remember'
              checked={form.remember}
              onChange={handleChange}
              className='h-4 w-4 rounded accent-[#B91C1C]'
            />
            Keep me logged in
          </label>

          {/* ===================================
              LOGIN BUTTON
          =================================== */}

          <button
            type='submit'
            disabled={loading}
            className='
              flex
              h-12
              w-full
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-r
              from-[#B91C1C]
              to-[#D94822]
              text-sm
              font-bold
              text-white
              shadow-[0_5px_15px_rgba(185,28,28,0.18)]
              transition-all
              duration-200
              hover:-translate-y-0.5
              hover:shadow-[0_8px_20px_rgba(185,28,28,0.24)]
              disabled:cursor-not-allowed
              disabled:opacity-60
            '
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {/* ===================================
              REGISTER OPTION
          =================================== */}

          <div className='flex items-center gap-3 text-xs text-[#A49B90]'>
            <span className='h-px flex-1 bg-[#EAE4DA]' />
            Don't have an account?
            <span className='h-px flex-1 bg-[#EAE4DA]' />
          </div>

          <Link
            to='/customer/register'
            className='
              flex
              h-12
              w-full
              items-center
              justify-center
              rounded-xl
              border
              border-[#B91C1C]
              bg-white
              text-sm
              font-bold
              text-[#B91C1C]
              transition-all
              duration-200
              hover:bg-[#B91C1C]
              hover:text-white
            '
          >
            Create New Account
          </Link>

          {/* ===================================
              TERMS & PRIVACY
          =================================== */}

          <p className='text-center text-[11px] leading-5 text-[#898176] sm:text-xs'>
            By logging in, you agree to our{' '}
            <Link
              to='/terms'
              className='font-bold text-[#B91C1C] hover:underline'
            >
              Terms
            </Link>{' '}
            and{' '}
            <Link
              to='/privacy'
              className='font-bold text-[#B91C1C] hover:underline'
            >
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  )
}

export default CustomerLogin
