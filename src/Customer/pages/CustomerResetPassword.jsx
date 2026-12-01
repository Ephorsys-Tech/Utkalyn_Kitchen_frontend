import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole
} from 'lucide-react'

import { resetPasswordCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import {
  clearCustomerError,
  clearResetToken
} from '../../redux/features/customerAuth/customerAuthSlice'

const CustomerResetPassword = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { loading, error } = useSelector(state => state.customerAuth)

  const identifier =
    location.state?.identifier ||
    sessionStorage.getItem('forgotPasswordIdentifier')

  const resetToken =
    location.state?.resetToken ||
    sessionStorage.getItem('customerPasswordResetToken')

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [validationError, setValidationError] = useState('')

  const handleChange = e => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    setValidationError('')
  }

  const handleSubmit = async e => {
    e.preventDefault()

    setValidationError('')
    dispatch(clearCustomerError())

    const { password, confirmPassword } = formData

    if (!identifier || !resetToken) {
      setValidationError(
        'Verification session expired. Please verify your OTP again.'
      )
      return
    }

    if (password.length < 8) {
      setValidationError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.')
      return
    }

    try {
      await dispatch(
        resetPasswordCustomer({
          identifier,
          resetToken,
          password,
          confirmPassword
        })
      ).unwrap()

      sessionStorage.removeItem('forgotPasswordIdentifier')
      sessionStorage.removeItem('customerPasswordResetToken')

      dispatch(clearResetToken())

      navigate('/customer', {
        replace: true,
        state: {
          message: 'Password reset successfully. Please login.'
        }
      })
    } catch (err) {
      // Redux error is displayed below.
    }
  }

  if (!identifier || !resetToken) {
    return (
      <section className='min-h-screen bg-[#FAF7F0] px-4 pb-28 pt-28 sm:pb-16'>
        <div className='mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl'>
          <h2 className='text-xl font-bold text-gray-900'>
            Verification session expired
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            Please verify your OTP again before resetting your password.
          </p>

          <Link
            to='/customer/forgot-password'
            className='mt-6 inline-block rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3 font-bold text-white'
          >
            Start Again
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className='min-h-screen bg-[#FAF7F0] px-4 pb-28 pt-28 sm:px-8 sm:pb-16 lg:px-14 xl:px-20'>
      <div className='mx-auto max-w-5xl'>
        <div className='rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/50 sm:p-10 lg:p-14'>
          <div className='mx-auto max-w-xl'>
            <Link
              to='/customer/forgot-password-otp'
              state={{ identifier }}
              className='mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-red-600'
            >
              <ArrowLeft size={17} />
              Back
            </Link>

            <div className='mb-8 text-center'>
              <div className='mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 text-white shadow-lg shadow-red-200'>
                <KeyRound size={30} />
              </div>

              <h1 className='text-3xl font-extrabold text-gray-900 sm:text-4xl'>
                Reset Password
              </h1>

              <p className='mt-3 text-sm leading-6 text-gray-500 sm:text-base'>
                Create a new password for your account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-5'>
              <div>
                <label className='mb-2 block text-sm font-semibold text-gray-700'>
                  New Password
                </label>

                <div className='relative'>
                  <LockKeyhole
                    size={19}
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    placeholder='Enter new password'
                    className='w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100'
                  />

                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600'
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <p className='mt-2 text-xs text-gray-400'>
                  Password must contain at least 8 characters.
                </p>
              </div>

              <div>
                <label className='mb-2 block text-sm font-semibold text-gray-700'>
                  Confirm New Password
                </label>

                <div className='relative'>
                  <LockKeyhole
                    size={19}
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name='confirmPassword'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder='Confirm new password'
                    className='w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100'
                  />

                  <button
                    type='button'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600'
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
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
                {loading ? 'Resetting...' : 'Reset Password'}

                {!loading && <CheckCircle2 size={18} />}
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

export default CustomerResetPassword
