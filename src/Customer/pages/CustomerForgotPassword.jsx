import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react'

import { forgotPasswordCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import { clearCustomerError } from '../../redux/features/customerAuth/customerAuthSlice'

const normalizeIdentifier = value => {
  const id = value.trim()

  if (/^[6-9]\d{9}$/.test(id)) return `+91${id}`
  if (/^91[6-9]\d{9}$/.test(id)) return `+${id}`

  return id.toLowerCase()
}

const CustomerForgotPassword = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error } = useSelector(state => state.customerAuth)

  const [identifier, setIdentifier] = useState('')
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    dispatch(clearCustomerError())
  }, [dispatch])

  const handleSubmit = async e => {
    e.preventDefault()

    setValidationError('')
    dispatch(clearCustomerError())

    const value = identifier.trim()

    if (!value) {
      setValidationError('Please enter your registered email or mobile number.')
      return
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

    const isPhone =
      /^[6-9]\d{9}$/.test(value) ||
      /^91[6-9]\d{9}$/.test(value) ||
      /^\+91[6-9]\d{9}$/.test(value)

    if (!isEmail && !isPhone) {
      setValidationError('Please enter a valid email or Indian mobile number.')
      return
    }

    const normalizedIdentifier = normalizeIdentifier(value)

    try {
      await dispatch(
        forgotPasswordCustomer({
          identifier: normalizedIdentifier
        })
      ).unwrap()

      navigate('/customer/forgot-password-otp', {
        state: {
          identifier: normalizedIdentifier,
          flow: 'forgot-password'
        }
      })
    } catch (err) {
      console.error('Forgot Password Error:', err)
    }
  }

  return (
    <section className='min-h-screen bg-[#FAF7F0] px-4 pb-28 pt-28 sm:px-8 sm:pb-16 lg:px-14 xl:px-20'>
      <div className='mx-auto max-w-5xl'>
        <div className='rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 sm:p-10 lg:p-14'>
          <div className='mx-auto max-w-xl'>
            <Link
              to='/customer'
              className='mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-red-600'
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>

            <div className='mb-8 text-center'>
              <h1 className='text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl'>
                Forgot Password?
              </h1>

              <p className='mt-3 text-sm leading-6 text-gray-500 sm:text-base'>
                Enter your registered email or mobile number. We'll help you
                reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label className='mb-2 block text-sm font-semibold text-gray-700'>
                  Email Address / Mobile Number
                </label>

                <div className='relative'>
                  <Mail
                    size={19}
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
                  />

                  <input
                    type='text'
                    value={identifier}
                    onChange={e => {
                      setIdentifier(e.target.value)
                      setValidationError('')
                      if (error) dispatch(clearCustomerError())
                    }}
                    placeholder='Enter email or mobile number'
                    autoComplete='username'
                    className='w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100'
                  />
                </div>
              </div>

              {(validationError || error) && (
                <p className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
                  {validationError || error}
                </p>
              )}

              <button
                type='submit'
                disabled={loading}
                className='flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-red-200 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? 'Sending...' : 'Send OTP'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className='mt-8 text-center text-sm text-gray-500'>
              Remember your password?{' '}
              <Link
                to='/customer'
                className='font-bold text-red-600 hover:text-orange-600'
              >
                Login Now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomerForgotPassword
