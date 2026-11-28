import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
  UtensilsCrossed
} from 'lucide-react'

const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
]

const addressTypes = ['Home', 'Work', 'Other']

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  altPhone: '',
  password: '',
  confirmPassword: '',
  houseNo: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  addressType: 'Home',
  instructions: '',
  acceptTerms: false
}

const inputBase =
  'w-full rounded-xl border bg-white py-3 pr-4 text-sm text-[#252525] outline-none transition-all placeholder:text-gray-400 focus:ring-2'
const inputOk = 'border-gray-200 focus:border-red-500 focus:ring-red-100'
const inputErr = 'border-red-500 focus:border-red-500 focus:ring-red-100'

// Reusable field: label + icon + input + error message
const Field = ({ label, icon: Icon, error, required, children }) => (
  <div>
    <label className='mb-1.5 block text-sm font-semibold text-[#252525]'>
      {label} {required && <span className='text-red-600'>*</span>}
    </label>
    <div className='relative'>
      {Icon && (
        <Icon
          size={18}
          className='pointer-events-none absolute left-3.5 top-3.5 text-gray-400'
        />
      )}
      {children}
    </div>
    {error && <p className='mt-1 text-xs font-medium text-red-600'>{error}</p>}
  </div>
)

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className='flex items-center gap-3 border-b border-red-100 pb-3'>
    <div className='flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white'>
      <Icon size={18} />
    </div>
    <div>
      <h2 className='text-base font-bold text-[#252525]'>{title}</h2>
      <p className='text-xs text-gray-500'>{subtitle}</p>
    </div>
  </div>
)

const CustomerRegister = () => {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Type karte hi us field ka error hata do
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!/^[6-9]\d{9}$/.test(form.phone))
      e.phone = 'Enter a valid 10-digit mobile number'
    if (form.altPhone && !/^[6-9]\d{9}$/.test(form.altPhone))
      e.altPhone = 'Enter a valid 10-digit mobile number'
    if (form.password.length < 8)
      e.password = 'Password must be at least 8 characters'
    if (form.confirmPassword !== form.password)
      e.confirmPassword = 'Passwords do not match'
    if (!form.houseNo.trim()) e.houseNo = 'House / flat number is required'
    if (!form.street.trim()) e.street = 'Street / area is required'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.state) e.state = 'Select your state'
    if (!/^\d{6}$/.test(form.pincode))
      e.pincode = 'Enter a valid 6-digit PIN code'
    if (!form.acceptTerms)
      e.acceptTerms = 'Please accept the Terms and Conditions'
    return e
  }

  const handleSubmit = async ev => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setSubmitting(true)
    try {
      // TODO: yaha backend API call lagana, e.g.
      // await axios.post("/api/customers/register", payload)
      const { confirmPassword, acceptTerms, ...payload } = form
      console.log('Register payload:', payload)
    } finally {
      setSubmitting(false)
    }
  }

  const cls = (name, withIcon = true) =>
    `${inputBase} ${withIcon ? 'pl-11' : 'pl-4'} ${
      errors[name] ? inputErr : inputOk
    }`

  return (
    <section className='min-h-screen bg-[#FAF7F0] px-4 pb-16 pt-28 sm:px-8 lg:px-14 xl:px-20'>
      <div className='mx-auto grid max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(220,38,38,0.12)] lg:grid-cols-[2fr_3fr]'>
        {/* ===== Left: brand panel (desktop only) ===== */}
        <aside className='relative isolate hidden overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 p-10 text-white lg:block'>
          <div className='pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full border-[55px] border-white/10' />
          <div className='pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full border-[55px] border-white/10' />

          <div className='sticky top-32'>
            <div className='flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-red-900'>
              <UtensilsCrossed size={26} />
            </div>
            <h1 className='mt-6 text-3xl font-extrabold leading-tight'>
              Create your account and start ordering.
            </h1>
            <p className='mt-4 text-sm leading-7 text-red-100'>
              Save your delivery address once. Next time, your fresh meal
              reaches you faster, with no repeated typing.
            </p>

            <ul className='mt-8 space-y-4 text-sm text-red-50'>
              {[
                'Fresh, home-style meals every day',
                'Daily, weekly and monthly plans',
                'Track your orders in one place',
                'Exclusive offers for members'
              ].map(item => (
                <li key={item} className='flex items-center gap-3'>
                  <span className='h-2 w-2 shrink-0 rounded-full bg-amber-300' />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ===== Right: form ===== */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className='space-y-8 p-6 sm:p-10'
        >
          <div>
            <h2 className='text-2xl font-extrabold text-[#252525] sm:text-3xl'>
              Create account
            </h2>
            <p className='mt-1 text-sm text-gray-500'>
              Fill in your details to get started.
            </p>
          </div>

          {/* ---- Account details ---- */}
          <div className='space-y-5'>
            <SectionTitle
              icon={User}
              title='Your details'
              subtitle='We use these to create your account'
            />

            <div className='grid gap-5 sm:grid-cols-2'>
              <div className='sm:col-span-2'>
                <Field
                  label='Full name'
                  icon={User}
                  required
                  error={errors.fullName}
                >
                  <input
                    name='fullName'
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder='e.g. Rahul Sharma'
                    autoComplete='name'
                    className={cls('fullName')}
                  />
                </Field>
              </div>

              <Field label='Email' icon={Mail} required error={errors.email}>
                <input
                  type='email'
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder='you@example.com'
                  autoComplete='email'
                  className={cls('email')}
                />
              </Field>

              <Field
                label='Mobile number'
                icon={Phone}
                required
                error={errors.phone}
              >
                <input
                  type='tel'
                  inputMode='numeric'
                  maxLength={10}
                  name='phone'
                  value={form.phone}
                  onChange={handleChange}
                  placeholder='10-digit number'
                  autoComplete='tel'
                  className={cls('phone')}
                />
              </Field>

              <Field
                label='Password'
                icon={Lock}
                required
                error={errors.password}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                  placeholder='Minimum 8 characters'
                  autoComplete='new-password'
                  className={`${cls('password')} pr-11`}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(s => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute right-3 top-3 text-gray-400 hover:text-red-600'
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </Field>

              <Field
                label='Confirm password'
                icon={Lock}
                required
                error={errors.confirmPassword}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='confirmPassword'
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder='Re-enter password'
                  autoComplete='new-password'
                  className={cls('confirmPassword')}
                />
              </Field>
            </div>
          </div>

          {/* ---- Delivery address ---- */}
          <div className='space-y-5'>
            <SectionTitle
              icon={MapPin}
              title='Delivery address'
              subtitle='Complete address helps our rider reach you quickly'
            />

            <div className='grid gap-5 sm:grid-cols-2'>
              <Field
                label='House / Flat / Building no.'
                icon={Building2}
                required
                error={errors.houseNo}
              >
                <input
                  name='houseNo'
                  value={form.houseNo}
                  onChange={handleChange}
                  placeholder='e.g. Flat 402, Sai Residency'
                  className={cls('houseNo')}
                />
              </Field>

              <Field
                label='Street / Area / Locality'
                icon={MapPin}
                required
                error={errors.street}
              >
                <input
                  name='street'
                  value={form.street}
                  onChange={handleChange}
                  placeholder='e.g. Saheed Nagar'
                  className={cls('street')}
                />
              </Field>

              <div className='sm:col-span-2'>
                <Field label='Landmark' icon={Landmark} error={errors.landmark}>
                  <input
                    name='landmark'
                    value={form.landmark}
                    onChange={handleChange}
                    placeholder='e.g. Near City Hospital (optional)'
                    className={cls('landmark')}
                  />
                </Field>
              </div>

              <Field label='City' required error={errors.city}>
                <input
                  name='city'
                  value={form.city}
                  onChange={handleChange}
                  placeholder='e.g. Bhubaneswar'
                  autoComplete='address-level2'
                  className={cls('city', false)}
                />
              </Field>

              <Field label='State' required error={errors.state}>
                <select
                  name='state'
                  value={form.state}
                  onChange={handleChange}
                  autoComplete='address-level1'
                  className={cls('state', false)}
                >
                  <option value=''>Select state</option>
                  {states.map(s => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label='PIN code' required error={errors.pincode}>
                <input
                  inputMode='numeric'
                  maxLength={6}
                  name='pincode'
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder='6-digit PIN'
                  autoComplete='postal-code'
                  className={cls('pincode', false)}
                />
              </Field>

              <Field label='Alternate phone' error={errors.altPhone}>
                <input
                  type='tel'
                  inputMode='numeric'
                  maxLength={10}
                  name='altPhone'
                  value={form.altPhone}
                  onChange={handleChange}
                  placeholder='Optional'
                  className={cls('altPhone', false)}
                />
              </Field>
            </div>

            {/* Address type */}
            <div>
              <p className='mb-2 text-sm font-semibold text-[#252525]'>
                Save address as
              </p>
              <div className='flex flex-wrap gap-2'>
                {addressTypes.map(type => (
                  <button
                    key={type}
                    type='button'
                    onClick={() => setForm(p => ({ ...p, addressType: type }))}
                    aria-pressed={form.addressType === type}
                    className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                      form.addressType === type
                        ? 'border-red-600 bg-red-600 text-white shadow-md shadow-red-600/25'
                        : 'border-gray-200 bg-white text-[#252525] hover:border-red-400 hover:text-red-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery instructions */}
            <Field label='Delivery instructions'>
              <textarea
                name='instructions'
                value={form.instructions}
                onChange={handleChange}
                rows={3}
                placeholder='e.g. Ring the bell twice, leave at the gate (optional)'
                className={`${inputBase} ${inputOk} resize-none pl-4`}
              />
            </Field>
          </div>

          {/* ---- Terms ---- */}
          <div>
            <label className='flex cursor-pointer items-start gap-3 text-sm text-gray-600'>
              <input
                type='checkbox'
                name='acceptTerms'
                checked={form.acceptTerms}
                onChange={handleChange}
                className='mt-0.5 h-4 w-4 shrink-0 accent-red-600'
              />
              <span>
                I agree to the{' '}
                <Link
                  to='/terms'
                  className='font-semibold text-red-600 hover:underline'
                >
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link
                  to='/privacy'
                  className='font-semibold text-red-600 hover:underline'
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.acceptTerms && (
              <p className='mt-1 text-xs font-medium text-red-600'>
                {errors.acceptTerms}
              </p>
            )}
          </div>

          <button
            type='submit'
            disabled={submitting}
            className='w-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
          >
            {submitting ? 'Creating account...' : 'Create account'}
          </button>

          {/* ---- Login option ---- */}
          <div className='flex items-center gap-3 text-xs text-gray-400'>
            <span className='h-px flex-1 bg-gray-200' />
            Already have an account?
            <span className='h-px flex-1 bg-gray-200' />
          </div>

          <Link
            to='/customer'
            className='block w-full rounded-full border-2 border-red-600 py-3 text-center text-sm font-bold text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white'
          >
            Login
          </Link>
        </form>
      </div>
    </section>
  )
}

export default CustomerRegister
