import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ShieldCheck, ArrowLeft } from 'lucide-react'

import { verifyForgotOtpCustomer } from '../../redux/features/customerAuth/customerAuthThunk'
import {
  clearCustomerError,
  clearCustomerSuccess
} from '../../redux/features/customerAuth/customerAuthSlice'

const CustomerForgotPasswordOtp = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { loading, error } = useSelector(state => state.customerAuth)

  const [identifier, setIdentifier] = useState(
    location.state?.identifier ||
      sessionStorage.getItem('forgotPasswordIdentifier') ||
      ''
  )

  const [otp, setOtp] = useState('')
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    if (location.state?.identifier) {
      sessionStorage.setItem(
        'forgotPasswordIdentifier',
        location.state.identifier
      )
      setIdentifier(location.state.identifier)
    }

    dispatch(clearCustomerError())
    dispatch(clearCustomerSuccess())
  }, [dispatch, location.state])

  const handleOtpChange = value => {
    setOtp(value.replace(/\D/g, '').slice(0, 6))
    setValidationError('')
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!identifier) {
      setValidationError('Verification session expired. Please start again.')
      return
    }

    if (otp.length !== 6) {
      setValidationError('Please enter a valid 6-digit OTP.')
      return
    }

    try {
      const result = await dispatch(
        verifyForgotOtpCustomer({
          identifier,
          otp
        })
      ).unwrap()

      // Supports common API response nesting patterns.
      const resetToken =
        result?.resetToken ||
        result?.data?.resetToken ||
        result?.data?.data?.resetToken

      if (!resetToken) {
        setValidationError('Reset token was not received. Please try again.')
        return
      }

      sessionStorage.setItem('forgotPasswordIdentifier', identifier)
      sessionStorage.setItem('customerPasswordResetToken', resetToken)

      navigate('/customer/reset-password', {
        replace: true,
        state: {
          identifier,
          resetToken
        }
      })
    } catch (err) {
      // Redux error is displayed below.
    }
  }

  return (
    <div className='min-h-screen bg-[#FAF7F0] flex items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md bg-white rounded-3xl shadow-xl p-7 sm:p-9'>
        <div className='flex justify-center mb-5'>
          <div className='w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center'>
            <ShieldCheck size={32} className='text-orange-600' />
          </div>
        </div>

        <h1 className='text-2xl font-bold text-center text-gray-900'>
          Verify Forgot Password OTP
        </h1>

        <p className='text-gray-500 text-center mt-3 text-sm leading-6'>
          Enter the 6-digit OTP sent to your registered mobile number to
          continue resetting your password.
        </p>

        {identifier && (
          <p className='text-center text-sm font-semibold text-gray-700 mt-3 break-all'>
            {identifier}
          </p>
        )}

        <form onSubmit={handleSubmit} className='mt-8'>
          <label className='block text-sm font-semibold text-gray-700 mb-2'>
            Enter OTP
          </label>

          <input
            type='text'
            inputMode='numeric'
            autoComplete='one-time-code'
            maxLength={6}
            value={otp}
            onChange={e => handleOtpChange(e.target.value)}
            placeholder='Enter 6-digit OTP'
            className='w-full border border-gray-300 rounded-xl px-4 py-4 text-center text-xl tracking-[0.5em] font-bold outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100'
          />

          {(validationError || error) && (
            <p className='text-red-600 text-sm mt-3 text-center'>
              {validationError || error}
            </p>
          )}

          <button
            type='submit'
            disabled={loading || otp.length !== 6}
            className='w-full mt-6 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-red-600 to-orange-500 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition'
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>

        <div className='mt-7 text-center'>
          <Link
            to='/customer/forgot-password'
            className='inline-flex items-center gap-2 text-sm text-gray-600 hover:text-orange-600'
          >
            <ArrowLeft size={16} />
            Back to Forgot Password
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CustomerForgotPasswordOtp
