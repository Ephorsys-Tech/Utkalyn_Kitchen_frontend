import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'

const inputBase =
  'w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:ring-2'
const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'
const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    if (serverError) setServerError('')
  }

  const validate = () => {
    const e = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      e.email = 'Enter a valid admin email'
    if (!form.password) e.password = 'Password is required'
    return e
  }

  const handleSubmit = async ev => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setSubmitting(true)
    setServerError('')
    try {
      // TODO: yaha admin login API call lagana, e.g.
      // const { data } = await axios.post('/api/admin/login', { email, password })
      // token save karke navigate('/admin/dashboard')
      console.log('Admin login payload:', form)
    } catch (err) {
      // API error message yaha dikhao
      setServerError(
        err?.response?.data?.message || 'Invalid email or password'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className='relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-4 py-10'>
      {/* Decorative rings */}
      <div className='pointer-events-none absolute -right-36 -top-48 -z-10 h-[500px] w-[500px] rounded-full border-[75px] border-white/10' />
      <div className='pointer-events-none absolute -bottom-56 -left-32 -z-10 h-[460px] w-[460px] rounded-full border-[60px] border-white/10' />

      <div className='w-full max-w-md'>
        {/* Card */}
        <div className='rounded-[28px] bg-white p-6 shadow-2xl shadow-black/30 sm:p-10'>
          <div className='flex flex-col items-center text-center'>
            <div className='flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-orange-500 text-white shadow-lg shadow-red-600/30'>
              <ShieldCheck size={30} />
            </div>
            <h1 className='mt-5 text-2xl font-extrabold text-[#252525] sm:text-3xl'>
              Admin Login
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Sign in to manage orders, menu and customers.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className='mt-8 space-y-5'>
            {/* Server error */}
            {serverError && (
              <div
                role='alert'
                className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700'
              >
                {serverError}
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
                  onClick={() => setShowPassword(s => !s)}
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

            {/* Remember */}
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

            <button
              type='submit'
              disabled={submitting}
              className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
            >
              {submitting ? 'Signing in...' : 'Sign in'}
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
