import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'

import { ArrowLeft, ArrowRight, Mail, UtensilsCrossed } from 'lucide-react'

import { forgotPasswordCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import { clearCustomerError } from '../../redux/features/customerAuth/customerAuthSlice'

// =============================================
// NORMALIZE IDENTIFIER
// =============================================

const normalizeIdentifier = value => {
  const id = value.trim()

  if (/^[6-9]\d{9}$/.test(id)) return `+91${id}`
  if (/^91[6-9]\d{9}$/.test(id)) return `+${id}`

  return id.toLowerCase()
}

// =============================================
// VALIDATE EMAIL OR INDIAN MOBILE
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
// CUSTOMER FORGOT PASSWORD
// =============================================

const CustomerForgotPassword = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error } = useSelector(state => state.customerAuth)

  const [identifier, setIdentifier] = useState('')
  const [validationError, setValidationError] = useState('')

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
    setIdentifier(e.target.value)
    setValidationError('')

    if (error) {
      dispatch(clearCustomerError())
    }
  }

  // ===========================================
  // SUBMIT FORM
  // ===========================================

  const handleSubmit = async e => {
    e.preventDefault()

    setValidationError('')
    dispatch(clearCustomerError())

    const value = identifier.trim()

    // REQUIRED VALIDATION

    if (!value) {
      const message = 'Please enter your registered email or mobile number.'

      setValidationError(message)
      toast.error(message)
      return
    }

    // EMAIL / PHONE VALIDATION

    if (!isValidIdentifier(value)) {
      const message = 'Please enter a valid email or Indian mobile number.'

      setValidationError(message)
      toast.error(message)
      return
    }

    const normalizedIdentifier = normalizeIdentifier(value)

    try {
      // STEP 1: SEND FORGOT PASSWORD OTP

      const result = await dispatch(
        forgotPasswordCustomer({
          identifier: normalizedIdentifier
        })
      ).unwrap()

      // STEP 2: SUCCESS TOAST

      toast.success(
        result?.message ||
          'OTP sent successfully to your registered mobile number.'
      )

      // STEP 3: NAVIGATE TO OTP PAGE

      navigate('/customer/forgot-password-otp', {
        state: {
          identifier: normalizedIdentifier,
          flow: 'forgot-password'
        }
      })
    } catch (err) {
      console.error('Forgot Password Error:', err)

      // API ERROR TOAST

      toast.error(
        typeof err === 'string'
          ? err
          : err?.message || 'Unable to send OTP. Please try again.'
      )
    }
  }

  // ===========================================
  // UI
  // ===========================================

  return (
    <section className='min-h-screen bg-[#FAF7F0] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8'>
      <div className='mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#E9E1D6] bg-white shadow-[0_12px_45px_rgba(36,36,36,0.07)] sm:rounded-3xl'>
        {/* TOP ACCENT */}

        <div className='h-1 w-full bg-gradient-to-r from-[#B91C1C] via-[#F4C542] to-[#B91C1C]' />

        {/* HEADER */}

        <div className='border-b border-[#F0EBE3] bg-white px-6 py-6 sm:px-9 sm:py-7'>
          <div className='flex items-center gap-3'>
            <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-[#F4C542] shadow-sm'>
              <UtensilsCrossed size={21} strokeWidth={2.2} />
            </div>

            <div className='min-w-0'>
              <h1 className='text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl'>
                Forgot Password?
              </h1>

              <p className='mt-1 text-xs leading-5 text-[#898176] sm:text-sm'>
                Recover your Utkalyn Kitchen account.
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}

        <div className='px-6 py-7 sm:px-9 sm:py-9'>
          <div className='mx-auto w-full max-w-md'>
            {/* BACK TO LOGIN */}

            <Link
              to='/customer'
              className='mb-7 inline-flex items-center gap-2 text-xs font-bold text-[#898176] transition-colors hover:text-[#B91C1C] sm:text-sm'
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>

            {/* FORM HEADING */}

            <div className='mb-6'>
              <h2 className='text-lg font-extrabold tracking-tight text-[#242424] sm:text-xl'>
                Reset your password
              </h2>

              <p className='mt-1.5 text-xs leading-6 text-[#898176] sm:text-sm'>
                Enter your registered email or mobile number. We'll send you an
                OTP to continue.
              </p>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} noValidate className='space-y-5'>
              {/* EMAIL / MOBILE */}

              <div>
                <label
                  htmlFor='identifier'
                  className='mb-2 block text-xs font-bold text-[#39332D] sm:text-sm'
                >
                  Email address / Mobile number
                  <span className='ml-1 text-[#B91C1C]'>*</span>
                </label>

                <div className='relative'>
                  <Mail
                    size={18}
                    className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A49B90]'
                  />

                  <input
                    id='identifier'
                    type='text'
                    value={identifier}
                    onChange={handleChange}
                    placeholder='Enter email or mobile number'
                    autoComplete='username'
                    className={`h-12 w-full rounded-xl border bg-[#FFFEFC] py-3 pl-11 pr-4 text-sm text-[#242424] outline-none transition-all duration-200 placeholder:text-gray-400 focus:ring-4 focus:ring-red-600/10 ${
                      validationError
                        ? 'border-red-500'
                        : 'border-[#E8E1D7] focus:border-[#B91C1C]'
                    }`}
                  />
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {(validationError || error) && (
                <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3'>
                  <p className='text-xs font-medium leading-5 text-red-700 sm:text-sm'>
                    {validationError || error}
                  </p>
                </div>
              )}

              {/* SEND OTP BUTTON */}

              <button
                type='submit'
                disabled={loading}
                className='
                  flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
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
                {loading ? 'Sending...' : 'Send OTP'}

                {!loading && <ArrowRight size={17} />}
              </button>
            </form>

            {/* LOGIN OPTION */}

            <div className='mt-7 rounded-xl border border-[#EEE7DC] bg-[#FAF7F0]/70 px-4 py-4 text-center'>
              <p className='text-xs text-[#625B53]'>Remember your password?</p>

              <Link
                to='/customer'
                className='mt-1 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B91C1C] transition-colors hover:text-[#8F1717] hover:underline'
              >
                Login to Your Account
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomerForgotPassword
