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
  'w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:ring-2'

const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'

const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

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

            <div>
              <h1 className='text-xl font-extrabold text-gray-900 sm:text-2xl'>
                Welcome Back
              </h1>

              <p className='mt-1 text-xs text-gray-500 sm:text-sm'>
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
          className='mx-auto flex w-full max-w-2xl flex-col space-y-6 px-5 py-7 sm:px-8 sm:py-10'
        >
          {/* FORM HEADING */}

          <div>
            <h2 className='text-xl font-bold text-gray-900 sm:text-2xl'>
              Login to your account
            </h2>

            <p className='mt-1 text-sm text-gray-500'>
              Enter your registered email or mobile number.
            </p>
          </div>

          {/* ===================================
              EMAIL / MOBILE
          =================================== */}

          <div>
            <label
              htmlFor='identifier'
              className='mb-2 block text-sm font-semibold text-gray-700'
            >
              Email or mobile number
              <span className='ml-1 text-red-600'>*</span>
            </label>

            <div className='relative'>
              <User
                size={18}
                className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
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
                className='text-sm font-semibold text-gray-700'
              >
                Password
                <span className='ml-1 text-red-600'>*</span>
              </label>

              <Link
                to='/customer/forgot-password'
                className='text-xs font-semibold text-red-600 hover:underline sm:text-sm'
              >
                Forgot password?
              </Link>
            </div>

            <div className='relative'>
              <Lock
                size={18}
                className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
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
                className='absolute right-3 top-3 text-gray-400 transition hover:text-red-600'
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
              <p className='text-sm font-medium text-red-600'>{error}</p>
            </div>
          )}

          {/* ===================================
              REMEMBER ME
          =================================== */}

          <label className='flex cursor-pointer items-center gap-3 text-sm text-gray-600'>
            <input
              type='checkbox'
              name='remember'
              checked={form.remember}
              onChange={handleChange}
              className='h-4 w-4 accent-red-600'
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
            {loading ? 'Logging in...' : 'Login'}
          </button>

          {/* ===================================
              REGISTER OPTION
          =================================== */}

          <div className='flex items-center gap-3 text-xs text-gray-400'>
            <span className='h-px flex-1 bg-gray-200' />
            Don't have an account?
            <span className='h-px flex-1 bg-gray-200' />
          </div>

          <Link
            to='/customer/register'
            className='
              block
              w-full
              rounded-xl
              border-2
              border-red-600
              py-3
              text-center
              text-sm
              font-bold
              text-red-600
              transition-all
              duration-300
              hover:bg-red-600
              hover:text-white
              sm:rounded-full
            '
          >
            Create New Account
          </Link>

          {/* ===================================
              TERMS & PRIVACY
          =================================== */}

          <p className='text-center text-xs leading-6 text-gray-500'>
            By logging in, you agree to our{' '}
            <Link
              to='/terms'
              className='font-semibold text-red-600 hover:underline'
            >
              Terms
            </Link>{' '}
            and{' '}
            <Link
              to='/privacy'
              className='font-semibold text-red-600 hover:underline'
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
