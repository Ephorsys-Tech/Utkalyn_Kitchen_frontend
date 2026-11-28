import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Lock, User, UtensilsCrossed } from 'lucide-react'

const inputBase =
  'w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:ring-2'
const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'
const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

const CustomerLogin = () => {
  const [form, setForm] = useState({
    identifier: '',
    password: '',
    remember: true
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    const id = form.identifier.trim()
    // Email ya 10-digit mobile number dono chalega
    if (!id) e.identifier = 'Enter your email or mobile number'
    else if (!/^\S+@\S+\.\S+$/.test(id) && !/^[6-9]\d{9}$/.test(id))
      e.identifier = 'Enter a valid email or 10-digit mobile number'
    if (!form.password) e.password = 'Password is required'
    return e
  }

  const handleSubmit = async ev => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setSubmitting(true)
    try {
      // TODO: yaha backend login API call lagana, e.g.
      // await axios.post("/api/customers/login", { identifier, password })
      console.log('Login payload:', form)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className='flex min-h-screen items-center bg-[#FAF7F0] px-4 pb-16 pt-28 sm:px-8 lg:px-14 xl:px-20'>
      <div className='mx-auto grid w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(220,38,38,0.12)] lg:grid-cols-2'>
        {/* ===== Left: brand panel (desktop only) ===== */}
        <aside className='relative isolate hidden overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 p-10 text-white lg:flex lg:flex-col lg:justify-center'>
          <div className='pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full border-[55px] border-white/10' />
          <div className='pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full border-[55px] border-white/10' />

          <div className='flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-red-900'>
            <UtensilsCrossed size={26} />
          </div>
          <h1 className='mt-6 text-3xl font-extrabold leading-tight'>
            Welcome back. Your next meal is waiting.
          </h1>
          <p className='mt-4 max-w-sm text-sm leading-7 text-red-100'>
            Login to reorder your favourites, manage your meal plans and track
            deliveries in one place.
          </p>

          <ul className='mt-8 space-y-4 text-sm text-red-50'>
            {[
              'Reorder in just a few taps',
              'Saved delivery addresses',
              'Live order tracking'
            ].map(item => (
              <li key={item} className='flex items-center gap-3'>
                <span className='h-2 w-2 shrink-0 rounded-full bg-amber-300' />
                {item}
              </li>
            ))}
          </ul>
        </aside>

        {/* ===== Right: form ===== */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className='flex flex-col justify-center space-y-6 p-6 sm:p-10'
        >
          <div>
            <h2 className='text-2xl font-extrabold text-[#252525] sm:text-3xl'>
              Login
            </h2>
            <p className='mt-1 text-sm text-gray-500'>
              Welcome back! Login to continue.
            </p>
          </div>

          {/* Email / Phone */}
          <div>
            <label
              htmlFor='identifier'
              className='mb-1.5 block text-sm font-semibold text-[#252525]'
            >
              Email or mobile number
            </label>
            <div className='relative'>
              <User
                size={18}
                className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
              />
              <input
                id='identifier'
                name='identifier'
                value={form.identifier}
                onChange={handleChange}
                placeholder='you@example.com or 9876543210'
                autoComplete='username'
                className={`${inputBase} ${
                  errors.identifier ? inputErr : inputOk
                }`}
              />
            </div>
            {errors.identifier && (
              <p className='mt-1 text-xs font-medium text-red-600'>
                {errors.identifier}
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
                to='/forgot-password'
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

          {/* Remember me */}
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

          <button
            type='submit'
            disabled={submitting}
            className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
          >
            {submitting ? 'Logging in...' : 'Login'}
          </button>

          {/* Register option */}
          <div className='flex items-center gap-3 text-xs text-gray-400'>
            <span className='h-px flex-1 bg-gray-200' />
            Don't have an account?
            <span className='h-px flex-1 bg-gray-200' />
          </div>

          <Link
            to='/customer/register'
            className='block w-full rounded-full border-2 border-red-600 py-3 text-center text-sm font-bold text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white'
          >
            Register now
          </Link>

          <p className='text-center text-xs text-gray-500'>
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
