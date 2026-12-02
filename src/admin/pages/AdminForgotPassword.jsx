import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'

import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react'

import {
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetPasswordAdmin
} from '../../redux/features/auth/authThunk'

const AdminForgotPassword = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error, otpSent, otpVerified, resetEmail, successMessage } =
    useSelector(state => state.auth)

  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [localError, setLocalError] = useState('')

  // =========================================
  // HELPER: ERROR MESSAGE
  // =========================================

  const showError = (err, fallback) => {
    const message = typeof err === 'string' ? err : err?.message || fallback

    toast.error(message)
  }

  // =========================================
  // SEND OTP
  // =========================================

  const handleSendOtp = async e => {
    e.preventDefault()

    setLocalError('')

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      const message = 'Please enter a valid email address'

      setLocalError(message)
      toast.error(message)
      return
    }

    try {
      const result = await dispatch(
        sendForgotPasswordOtp(email.trim())
      ).unwrap()

      toast.success(result?.message || 'OTP sent successfully.')
    } catch (err) {
      console.error('Send OTP Error:', err)

      showError(err, 'Unable to send OTP.')
    }
  }

  // =========================================
  // VERIFY OTP
  // =========================================

  const handleVerifyOtp = async e => {
    e.preventDefault()

    setLocalError('')

    if (!/^\d{6}$/.test(otp)) {
      const message = 'Enter a valid 6-digit OTP'

      setLocalError(message)
      toast.error(message)
      return
    }

    try {
      const result = await dispatch(
        verifyForgotPasswordOtp({
          email: resetEmail || email.trim(),
          otp
        })
      ).unwrap()

      toast.success(result?.message || 'OTP verified successfully.')
    } catch (err) {
      console.error('Verify OTP Error:', err)

      showError(err, 'OTP verification failed.')
    }
  }

  // =========================================
  // RESET PASSWORD
  // =========================================

  const handleResetPassword = async e => {
    e.preventDefault()

    setLocalError('')

    if (newPassword.length < 8) {
      const message = 'Password must contain at least 8 characters'

      setLocalError(message)
      toast.error(message)
      return
    }

    if (newPassword !== confirmPassword) {
      const message = 'Passwords do not match'

      setLocalError(message)
      toast.error(message)
      return
    }

    try {
      const result = await dispatch(
        resetPasswordAdmin({
          email: resetEmail || email.trim(),
          newPassword,
          confirmPassword
        })
      ).unwrap()

      toast.success(result?.message || 'Password reset successfully!')

      setTimeout(() => {
        navigate('/admin/login', {
          replace: true
        })
      }, 1000)
    } catch (err) {
      console.error('Reset Password Error:', err)

      showError(err, 'Password reset failed.')
    }
  }

  // =========================================
  // UI
  // =========================================

  return (
    <section className='relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-4 py-10'>
      {/* Decorative Rings */}

      <div className='pointer-events-none absolute -right-36 -top-48 -z-10 h-[500px] w-[500px] rounded-full border-[75px] border-white/10' />

      <div className='pointer-events-none absolute -bottom-56 -left-32 -z-10 h-[460px] w-[460px] rounded-full border-[60px] border-white/10' />

      <div className='w-full max-w-md'>
        <div className='rounded-[28px] bg-white p-6 shadow-2xl shadow-black/30 sm:p-10'>
          {/* Header */}

          <div className='flex flex-col items-center text-center'>

            <h1 className='mt-5 text-2xl font-extrabold text-[#252525] sm:text-3xl'>
              {otpVerified
                ? 'Reset Password'
                : otpSent
                ? 'Verify OTP'
                : 'Forgot Password'}
            </h1>

            <p className='mt-2 text-sm leading-relaxed text-gray-500'>
              {otpVerified
                ? 'Create a new secure password for your admin account.'
                : otpSent
                ? `Enter the 6-digit OTP sent to ${resetEmail || email}`
                : 'Enter your registered admin email address to receive a password reset OTP.'}
            </p>
          </div>

          {/* Error Messages */}

          {(error || localError) && (
            <div
              role='alert'
              className='mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700'
            >
              {localError || error}
            </div>
          )}

          {/* ================================= */}
          {/* STEP 1 - SEND OTP */}
          {/* ================================= */}

          {!otpSent && (
            <form
              onSubmit={handleSendOtp}
              className='mt-8 space-y-5'
              noValidate
            >
              <div>
                <label className='mb-1.5 block text-sm font-semibold text-[#252525]'>
                  Registered Email
                </label>

                <div className='relative'>
                  <Mail
                    size={18}
                    className='absolute left-3.5 top-3.5 text-gray-400'
                  />

                  <input
                    type='email'
                    value={email}
                    onChange={e => {
                      setEmail(e.target.value)
                      setLocalError('')
                    }}
                    placeholder='admin@example.com'
                    autoComplete='email'
                    required
                    className='w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  />
                </div>
              </div>

              <button
                type='submit'
                disabled={loading}
                className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </form>
          )}

          {/* ================================= */}
          {/* STEP 2 - VERIFY OTP */}
          {/* ================================= */}

          {otpSent && !otpVerified && (
            <form
              onSubmit={handleVerifyOtp}
              className='mt-8 space-y-5'
              noValidate
            >
              <div>
                <label className='mb-1.5 block text-sm font-semibold text-[#252525]'>
                  Enter OTP
                </label>

                <input
                  type='text'
                  inputMode='numeric'
                  maxLength={6}
                  value={otp}
                  onChange={e => {
                    setOtp(e.target.value.replace(/\D/g, ''))
                    setLocalError('')
                  }}
                  placeholder='Enter 6-digit OTP'
                  autoComplete='one-time-code'
                  className='w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-center text-xl font-bold tracking-[0.5em] text-[#252525] outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-100'
                />
              </div>

              <button
                type='submit'
                disabled={loading}
                className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <button
                type='button'
                disabled={loading}
                onClick={handleSendOtp}
                className='w-full text-sm font-semibold text-red-600 hover:underline disabled:opacity-50'
              >
                Resend OTP
              </button>
            </form>
          )}

          {/* ================================= */}
          {/* STEP 3 - RESET PASSWORD */}
          {/* ================================= */}

          {otpVerified && (
            <form
              onSubmit={handleResetPassword}
              className='mt-8 space-y-5'
              noValidate
            >
              {/* New Password */}

              <div>
                <label className='mb-1.5 block text-sm font-semibold text-[#252525]'>
                  New Password
                </label>

                <div className='relative'>
                  <Lock
                    size={18}
                    className='absolute left-3.5 top-3.5 text-gray-400'
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={e => {
                      setNewPassword(e.target.value)
                      setLocalError('')
                    }}
                    placeholder='Enter new password'
                    autoComplete='new-password'
                    className='w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  />

                  <button
                    type='button'
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    className='absolute right-3 top-3 text-gray-400 hover:text-red-600'
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}

              <div>
                <label className='mb-1.5 block text-sm font-semibold text-[#252525]'>
                  Confirm Password
                </label>

                <div className='relative'>
                  <Lock
                    size={18}
                    className='absolute left-3.5 top-3.5 text-gray-400'
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={e => {
                      setConfirmPassword(e.target.value)
                      setLocalError('')
                    }}
                    placeholder='Confirm new password'
                    autoComplete='new-password'
                    className='w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                  />

                  <button
                    type='button'
                    onClick={() => setShowConfirmPassword(prev => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                    className='absolute right-3 top-3 text-gray-400 hover:text-red-600'
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type='submit'
                disabled={loading}
                className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60'
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </button>
            </form>
          )}

          {/* Back to Login */}

          <div className='mt-7 border-t border-gray-100 pt-5'>
            <Link
              to='/admin'
              className='flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 transition-colors hover:text-red-600'
            >
              <ArrowLeft size={16} />
              Back to Admin Login
            </Link>
          </div>
        </div>

        <p className='mt-6 text-center text-xs text-red-100'>
          Authorized staff only. Keep your credentials secure.
        </p>
      </div>
    </section>
  )
}

export default AdminForgotPassword
