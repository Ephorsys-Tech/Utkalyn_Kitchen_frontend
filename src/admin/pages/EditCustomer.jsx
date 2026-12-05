import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
  ArrowLeft,
  Save,
  Mail,
  Phone,
  MapPin,
  UserRound,
  Loader2,
  AlertCircle
} from 'lucide-react'

import {
  fetchAdminCustomerDetails,
  updateAdminCustomer
} from '../../redux/features/adminCustomer/adminCustomerThunk'

import {
  clearSelectedCustomer,
  clearCustomerErrors,
  clearCustomerSuccess
} from '../../redux/features/adminCustomer/adminCustomerSlice'

const PHONE_REGEX = /^[6-9]\d{9}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ADDRESS_TYPES = [
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
  { value: 'other', label: 'Other' }
]

// In fields mein sirf digits allowed hain
const DIGIT_ONLY = ['phone', 'altPhone', 'pincode']

// Field-wise validation - error us field ke neeche dikhta hai
const validators = {
  fullName: value => (value.trim() ? '' : 'Enter the customer name.'),
  email: value => {
    if (!value.trim()) return 'Enter an email address.'
    return EMAIL_REGEX.test(value.trim()) ? '' : 'Enter a valid email address.'
  },
  phone: value =>
    PHONE_REGEX.test(value)
      ? ''
      : 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
  altPhone: value =>
    !value || PHONE_REGEX.test(value)
      ? ''
      : 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.',
  pincode: value =>
    !value || /^\d{6}$/.test(value) ? '' : 'Enter a 6-digit pincode.'
}

const buildForm = customer => ({
  fullName: customer?.fullName || '',
  email: customer?.email || '',
  phone: customer?.phone || '',
  altPhone: customer?.altPhone || '',
  address: {
    houseNo: customer?.address?.houseNo || '',
    street: customer?.address?.street || '',
    landmark: customer?.address?.landmark || '',
    city: customer?.address?.city || '',
    state: customer?.address?.state || '',
    pincode: customer?.address?.pincode || '',
    addressType: customer?.address?.addressType || '',
    instructions: customer?.address?.instructions || ''
  }
})

const inputBase =
  'w-full rounded-lg border bg-white py-3 pr-4 text-sm text-[#242424] outline-none transition placeholder:text-gray-400 focus:ring-2'

/* ---------- Reusable field ---------- */

const TextField = ({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  icon: Icon,
  required,
  hint,
  ...props
}) => (
  <div>
    <label htmlFor={name} className='text-sm font-semibold text-gray-700'>
      {label}
      {required && <span className='text-[#B91C1C]'> *</span>}
    </label>

    <div className='relative mt-1.5'>
      {Icon && (
        <Icon
          size={16}
          className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400'
        />
      )}

      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputBase} ${Icon ? 'pl-10' : 'pl-4'} ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
            : 'border-gray-200 focus:border-[#B91C1C] focus:ring-red-100'
        }`}
        {...props}
      />
    </div>

    {error ? (
      <p id={`${name}-error`} className='mt-1.5 text-xs text-red-600'>
        {error}
      </p>
    ) : (
      hint && <p className='mt-1.5 text-xs text-gray-500'>{hint}</p>
    )}
  </div>
)

const Section = ({ icon: Icon, title, description, children }) => (
  <section className='rounded-2xl bg-white p-5 shadow-sm md:p-7'>
    <div className='mb-6 flex items-center gap-3'>
      <div className='rounded-xl bg-red-50 p-2 text-[#B91C1C]'>
        <Icon size={20} />
      </div>

      <div>
        <h2 className='text-lg font-bold text-[#242424]'>{title}</h2>
        <p className='text-sm text-gray-500'>{description}</p>
      </div>
    </div>

    {children}
  </section>
)

/* ---------- Main ---------- */

const AdminCustomerEdit = () => {
  const { customerId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {
    selectedCustomer,
    detailsLoading,
    detailsError,
    updateLoading,
    updateError
  } = useSelector(state => state.adminCustomer)

  const [formData, setFormData] = useState(buildForm())
  const [original, setOriginal] = useState(buildForm()) // dirty check ke liye
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  // Fetch customer
  useEffect(() => {
    if (customerId) {
      dispatch(fetchAdminCustomerDetails(customerId))
    }

    return () => {
      dispatch(clearSelectedCustomer())
      dispatch(clearCustomerErrors())
      dispatch(clearCustomerSuccess())
    }
  }, [dispatch, customerId])

  // Form populate
  useEffect(() => {
    if (selectedCustomer) {
      const form = buildForm(selectedCustomer)
      setFormData(form)
      setOriginal(form)
    }
  }, [selectedCustomer])

  const isDirty = JSON.stringify(formData) !== JSON.stringify(original)

  const setFieldError = (name, message) =>
    setErrors(previous => ({ ...previous, [name]: message }))

  const handleChange = e => {
    const { name } = e.target
    const value = DIGIT_ONLY.includes(name)
      ? e.target.value.replace(/\D/g, '')
      : e.target.value

    setFormData(previous => ({ ...previous, [name]: value }))

    // Error dikh raha ho to typing ke saath turant hata do
    if (errors[name]) setFieldError(name, validators[name]?.(value) || '')
  }

  const handleAddressChange = e => {
    const { name } = e.target
    const value = DIGIT_ONLY.includes(name)
      ? e.target.value.replace(/\D/g, '')
      : e.target.value

    setFormData(previous => ({
      ...previous,
      address: { ...previous.address, [name]: value }
    }))

    if (errors[name]) setFieldError(name, validators[name]?.(value) || '')
  }

  // Field chhodte hi validate
  const handleBlur = e => {
    const { name, value } = e.target
    if (validators[name]) setFieldError(name, validators[name](value))
  }

  const validateForm = () => {
    const next = {
      fullName: validators.fullName(formData.fullName),
      email: validators.email(formData.email),
      phone: validators.phone(formData.phone),
      altPhone: validators.altPhone(formData.altPhone),
      pincode: validators.pincode(formData.address.pincode)
    }

    setErrors(next)

    // Pehle invalid field pe focus
    const firstInvalid = Object.keys(next).find(key => next[key])
    if (firstInvalid) document.getElementById(firstInvalid)?.focus()

    return !firstInvalid
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setFormError('')

    if (!validateForm()) return

    const updateData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      altPhone: formData.altPhone.trim(),
      address: formData.address
    }

    try {
      await dispatch(updateAdminCustomer({ customerId, updateData })).unwrap()
      navigate(`/admin/customers/${customerId}`)
    } catch (error) {
      setFormError(
        typeof error === 'string' ? error : 'Unable to update customer details.'
      )
    }
  }

  const goBack = () => navigate(`/admin/customers/${customerId}`)

  if (detailsLoading) {
    return (
      <div className='flex min-h-[60vh] items-center justify-center'>
        <Loader2 className='animate-spin text-[#B91C1C]' size={34} />
      </div>
    )
  }

  if (detailsError || !selectedCustomer) {
    return (
      <div className='flex min-h-[60vh] flex-col items-center justify-center px-4 text-center'>
        <AlertCircle size={42} className='text-red-500' />

        <h2 className='mt-4 text-xl font-bold text-[#242424]'>
          Customer not found
        </h2>

        <p className='mt-2 text-sm text-gray-500'>
          {detailsError || 'We could not load this customer. Please try again.'}
        </p>

        <button
          onClick={() => navigate('/admin/customers')}
          className='mt-5 cursor-pointer rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800'
        >
          Back to customers
        </button>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-[#FAF7F0] p-4 md:p-6'>
      <div className='mx-auto max-w-4xl'>
        {/* Header */}
        <div className='mb-6'>
          <button
            type='button'
            onClick={goBack}
            className='mb-3 flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#B91C1C]'
          >
            <ArrowLeft size={17} />
            Back to customer
          </button>

          <h1 className='text-2xl font-bold text-[#242424] md:text-3xl'>
            Edit customer
          </h1>

          <p className='mt-1 text-sm text-gray-500'>
            Fields marked with * are required.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className='space-y-6'>
          {/* Personal Information */}
          <Section
            icon={UserRound}
            title='Contact details'
            description='Name, email and phone numbers'
          >
            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
              <TextField
                name='fullName'
                label='Full name'
                required
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.fullName}
                placeholder='Enter full name'
                autoComplete='off'
              />

              <TextField
                name='email'
                type='email'
                label='Email address'
                required
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.email}
                placeholder='name@example.com'
                autoComplete='off'
              />

              <TextField
                name='phone'
                type='tel'
                inputMode='numeric'
                label='Phone number'
                required
                icon={Phone}
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.phone}
                placeholder='10-digit mobile number'
                maxLength={10}
              />

              <TextField
                name='altPhone'
                type='tel'
                inputMode='numeric'
                label='Alternative phone'
                icon={Phone}
                value={formData.altPhone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.altPhone}
                placeholder='Optional'
                maxLength={10}
              />
            </div>
          </Section>

          {/* Address Information */}
          <Section
            icon={MapPin}
            title='Delivery address'
            description='Where meals get delivered'
          >
            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
              <TextField
                name='houseNo'
                label='House / flat number'
                value={formData.address.houseNo}
                onChange={handleAddressChange}
                placeholder='e.g. 12B'
              />

              <TextField
                name='street'
                label='Street / area'
                value={formData.address.street}
                onChange={handleAddressChange}
                placeholder='Street or area name'
              />

              <TextField
                name='landmark'
                label='Landmark'
                value={formData.address.landmark}
                onChange={handleAddressChange}
                placeholder='Near temple, school, etc.'
              />

              <TextField
                name='city'
                label='City'
                value={formData.address.city}
                onChange={handleAddressChange}
                placeholder='City'
              />

              <TextField
                name='state'
                label='State'
                value={formData.address.state}
                onChange={handleAddressChange}
                placeholder='State'
              />

              <TextField
                name='pincode'
                inputMode='numeric'
                label='Pincode'
                value={formData.address.pincode}
                onChange={handleAddressChange}
                onBlur={handleBlur}
                error={errors.pincode}
                placeholder='6-digit pincode'
                maxLength={6}
              />

              {/* Address type - dropdown ki jagah ek-click buttons */}
              <div>
                <p className='text-sm font-semibold text-gray-700'>
                  Address type
                </p>

                <div
                  role='radiogroup'
                  aria-label='Address type'
                  className='mt-1.5 grid grid-cols-3 gap-2'
                >
                  {ADDRESS_TYPES.map(type => {
                    const selected = formData.address.addressType === type.value

                    return (
                      <button
                        key={type.value}
                        type='button'
                        role='radio'
                        aria-checked={selected}
                        onClick={() =>
                          // Dobara click karne pe selection hat jata hai
                          setFormData(previous => ({
                            ...previous,
                            address: {
                              ...previous.address,
                              addressType: selected ? '' : type.value
                            }
                          }))
                        }
                        className={`cursor-pointer rounded-lg border px-3 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200 ${
                          selected
                            ? 'border-[#B91C1C] bg-red-50 text-[#B91C1C]'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-[#B91C1C]/40 hover:bg-[#FAF7F0]'
                        }`}
                      >
                        {type.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className='md:col-span-2'>
                <label
                  htmlFor='instructions'
                  className='text-sm font-semibold text-gray-700'
                >
                  Delivery instructions
                </label>

                <textarea
                  id='instructions'
                  name='instructions'
                  rows={3}
                  maxLength={200}
                  value={formData.address.instructions}
                  onChange={handleAddressChange}
                  placeholder='e.g. Call on arrival, leave at the gate'
                  className={`${inputBase} mt-1.5 resize-none border-gray-200 pl-4 focus:border-[#B91C1C] focus:ring-red-100`}
                />

                <p className='mt-1.5 text-right text-xs text-gray-400'>
                  {formData.address.instructions.length}/200
                </p>
              </div>
            </div>
          </Section>

          {/* Error */}
          {(formError || updateError) && (
            <div
              role='alert'
              className='flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700'
            >
              <AlertCircle size={19} className='mt-0.5 shrink-0' />
              <p>{formError || updateError}</p>
            </div>
          )}

          {/* Sticky action bar - scroll karne pe bhi Save hamesha dikhta hai */}
          <div className='sticky bottom-0 -mx-4 border-t border-[#E8DFD1] bg-white/95 px-4 py-3 backdrop-blur md:-mx-6 md:px-6'>
            <div className='mx-auto flex max-w-4xl flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center'>
              <p className='text-center text-xs text-gray-500 sm:text-left'>
                {isDirty ? 'You have unsaved changes.' : 'No changes yet.'}
              </p>

              <div className='flex flex-col-reverse gap-3 sm:flex-row'>
                <button
                  type='button'
                  disabled={updateLoading}
                  onClick={goBack}
                  className='cursor-pointer rounded-lg border border-gray-300 bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  Cancel
                </button>

                <button
                  type='submit'
                  disabled={updateLoading || !isDirty}
                  className='flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B91C1C] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {updateLoading ? (
                    <>
                      <Loader2 size={17} className='animate-spin' />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      Save changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminCustomerEdit
