import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'

import { loginAdmin } from '../../redux/features/auth/authThunk'

const inputBase =
  'w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:ring-2'

const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'

const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

const AdminLogin = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { loading, error } = useSelector(state => state.auth)

  const [form, setForm] = useState({
    email: '',
    password: '',
    remember: false
  })

  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // =========================================
  // HANDLE INPUT CHANGE
  // =========================================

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
  }

  // =========================================
  // VALIDATION
  // =========================================

  const validate = () => {
    const validationErrors = {}

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      validationErrors.email = 'Enter a valid admin email'
    }

    if (!form.password) {
      validationErrors.password = 'Password is required'
    }

    return validationErrors
  }

  // =========================================
  // LOGIN SUBMIT
  // =========================================

  const handleSubmit = async e => {
    e.preventDefault()

    const validationErrors = validate()

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    try {
      await dispatch(
        loginAdmin({
          email: form.email.trim(),
          password: form.password
        })
      ).unwrap()

      navigate('/admin/dashboard', {
        replace: true
      })
    } catch (err) {
      console.error('Admin Login Error:', err)
    }
  }

  return (
    <section className='relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-4 py-10'>
      {/* Decorative Rings */}

      <div className='pointer-events-none absolute -right-36 -top-48 -z-10 h-[500px] w-[500px] rounded-full border-[75px] border-white/10' />

      <div className='pointer-events-none absolute -bottom-56 -left-32 -z-10 h-[460px] w-[460px] rounded-full border-[60px] border-white/10' />

      <div className='w-full max-w-md'>
        {/* Login Card */}

        <div className='rounded-[28px] bg-white p-6 shadow-2xl shadow-black/30 sm:p-10'>
          {/* Header */}

          <div className='flex flex-col items-center text-center'>

            <h1 className='mt-5 text-2xl font-extrabold text-[#252525] sm:text-3xl'>
              Admin Login
            </h1>

            <p className='mt-1 text-sm text-gray-500'>
              Sign in to manage orders, menu and customers.
            </p>
          </div>

          {/* Login Form */}

          <form onSubmit={handleSubmit} noValidate className='mt-8 space-y-5'>
            {/* API Error */}

            {error && (
              <div
                role='alert'
                className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700'
              >
                {error}
              </div>
            )}

            {/* Email */}

            <div>
              <label
                htmlFor='email'
                className='mb-1.5 block text-sm font-semibold text-[#252525]'
              >
                Email
              </label>

              <div className='relative'>
                <Mail
                  size={18}
                  className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
                />

                <input
                  id='email'
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='admin@example.com'
                  autoComplete='username'
                  className={`${inputBase} ${
                    errors.email ? inputErr : inputOk
                  }`}
                />
              </div>

              {errors.email && (
                <p className='mt-1 text-xs font-medium text-red-600'>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <div className='mb-1.5 flex items-center justify-between'>
                <label
                  htmlFor='password'
                  className='text-sm font-semibold text-[#252525]'
                >
                  Password
                </label>

                <Link
                  to='/admin/forgot-password'
                  className='text-xs font-semibold text-red-600 hover:underline'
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
                  className={`${inputBase} pr-11 ${
                    errors.password ? inputErr : inputOk
                  }`}
                />

                <button
                  type='button'
                  onClick={() => setShowPassword(prev => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute right-3 top-3 text-gray-400 hover:text-red-600'
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className='mt-1 text-xs font-medium text-red-600'>
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me */}

            <label className='flex cursor-pointer items-center gap-3 text-sm text-gray-600'>
              <input
                type='checkbox'
                name='remember'
                checked={form.remember}
                onChange={handleChange}
                className='h-4 w-4 accent-red-600'
              />
              Remember me on this device
            </label>

            {/* Submit Button */}

            <button
              type='submit'
              disabled={loading}
              className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className='mt-6 text-center text-xs text-red-100'>
          Authorized staff only. Activity on this panel may be monitored.
        </p>
      </div>
    </section>
  )
}

export default AdminLogin
