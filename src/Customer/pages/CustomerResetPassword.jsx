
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
      <section className='min-h-screen bg-[#FAF7F0] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8'>
        <div className='mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#E9E1D6] bg-white shadow-[0_12px_45px_rgba(36,36,36,0.07)]'>
          <div className='h-1.5 bg-gradient-to-r from-[#B91C1C] via-[#F4C542] to-[#D94822]' />

          <div className='px-6 py-10 text-center sm:px-10 sm:py-12'>
            <div className='mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B91C1C] text-[#F4C542]'>
              <KeyRound size={26} />
            </div>

            <h2 className='text-xl font-extrabold text-[#242424] sm:text-2xl'>
              Verification session expired
            </h2>

            <p className='mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500'>
              Please verify your OTP again before resetting your password.
            </p>

            <Link
              to='/customer/forgot-password'
              className='mt-7 inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#B91C1C] to-[#D94822] px-7 text-sm font-bold text-white shadow-md shadow-red-900/10 transition hover:-translate-y-0.5'
            >
              Start Again
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className='min-h-screen bg-[#FAF7F0] px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8'>
      <div className='mx-auto max-w-xl overflow-hidden rounded-3xl border border-[#E9E1D6] bg-white shadow-[0_12px_45px_rgba(36,36,36,0.07)]'>

        {/* Top Accent */}
        <div className='h-1.5 bg-gradient-to-r from-[#B91C1C] via-[#F4C542] to-[#D94822]' />

        <div className='p-6 sm:p-9'>
          <div className='mx-auto max-w-md'>

            {/* Back Link */}
            <Link
              to='/customer/forgot-password-otp'
              state={{ identifier }}
              className='mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-[#B91C1C]'
            >
              <ArrowLeft size={17} />
              Back
            </Link>

            {/* Header */}
            <div className='mb-8 text-center'>
              <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B91C1C] text-[#F4C542] shadow-sm'>
                <KeyRound size={27} />
              </div>

              <h1 className='text-2xl font-extrabold tracking-tight text-[#242424] sm:text-3xl'>
                Reset Password
              </h1>

              <p className='mt-2 text-sm leading-6 text-gray-500'>
                Create a new password for your account.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className='space-y-5'>

              {/* New Password */}
              <div>
                <label className='mb-2 block text-sm font-bold text-[#242424]'>
                  New Password
                </label>

                <div className='relative'>
                  <LockKeyhole
                    size={18}
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name='password'
                    value={formData.password}
                    onChange={handleChange}
                    placeholder='Enter new password'
                    className='h-12 w-full rounded-xl border border-[#E8E1D7] bg-[#FFFEFC] pl-11 pr-12 text-sm text-[#242424] outline-none transition placeholder:text-gray-400 focus:border-[#B91C1C] focus:ring-4 focus:ring-red-100/70'
                  />

                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#B91C1C]'
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <p className='mt-2 text-xs text-gray-400'>
                  Password must contain at least 8 characters.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className='mb-2 block text-sm font-bold text-[#242424]'>
                  Confirm New Password
                </label>

                <div className='relative'>
                  <LockKeyhole
                    size={18}
                    className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name='confirmPassword'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder='Confirm new password'
                    className='h-12 w-full rounded-xl border border-[#E8E1D7] bg-[#FFFEFC] pl-11 pr-12 text-sm text-[#242424] outline-none transition placeholder:text-gray-400 focus:border-[#B91C1C] focus:ring-4 focus:ring-red-100/70'
                  />

                  <button
                    type='button'
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#B91C1C]'
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {(validationError || error) && (
                <p className='rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600'>
                  {validationError || error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type='submit'
                disabled={loading}
                className='flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B91C1C] to-[#D94822] px-6 text-sm font-bold text-white shadow-md shadow-red-900/15 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? 'Resetting...' : 'Reset Password'}

                {!loading && <CheckCircle2 size={18} />}
              </button>
            </form>

            {/* Footer */}
            <div className='mt-7 rounded-xl bg-[#FAF7F0] px-4 py-3.5 text-center'>
              <p className='text-sm text-gray-600'>
                Remember your password?{' '}
                <Link
                  to='/customer'
                  className='font-bold text-[#B91C1C] transition-colors hover:text-[#D94822]'
                >
                  Login Now
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default CustomerResetPassword
