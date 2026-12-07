import { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  MapPin,
  Plus,
  Home,
  Briefcase,
  MapPinned,
  LoaderCircle
} from 'lucide-react'
import { addCustomerAddress } from '../../redux/features/customerAuth/customerAuthThunk'

const initialForm = {
  label: 'Home',
  houseNo: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  instructions: ''
}

const MyAddresses = () => {
  const dispatch = useDispatch()

  const { customer, profileUpdating, profileError, profileMessage } =
    useSelector(state => state.customerAuth)

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [formError, setFormError] = useState('')

  const formRef = useRef(null)

useEffect(() => {
  if (showForm && formRef.current) {
    formRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}, [showForm])

  const registeredAddress = customer?.address
    ? {
        ...customer.address,
        _id: 'registered-address',
        label: customer.address.addressType || 'Home',
        isRegisteredAddress: true
      }
    : null

  const addresses = [
    ...(registeredAddress ? [registeredAddress] : []),
    ...(customer?.savedAddresses || [])
  ]

  const handleChange = event => {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
    setFormError('')
  }

  const handleSubmit = async event => {
    event.preventDefault()

    if (
      !form.houseNo.trim() ||
      !form.street.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !/^\d{6}$/.test(form.pincode)
    ) {
      setFormError('Please fill all required fields with valid details.')
      return
    }

    try {
      await dispatch(addCustomerAddress(form)).unwrap()
      setForm(initialForm)
      setShowForm(false)
    } catch (error) {
      setFormError(
        typeof error === 'string'
          ? error
          : 'Unable to save address. Please try again.'
      )
    }
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'

  const getIcon = label => {
    if (label === 'Home') return Home
    if (label === 'Work') return Briefcase
    return MapPinned
  }

  return (
    <section className='rounded-2xl bg-white p-4 shadow-sm sm:p-6'>
      <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
        <div>
          <h2 className='text-lg font-extrabold text-[#242424]'>
            My Addresses
          </h2>
          <p className='mt-1 text-xs text-gray-500'>
            Manage your saved delivery locations.
          </p>
        </div>

        <button
          type='button'
          onClick={() => {
            setShowForm(previous => !previous)
            setFormError('')
          }}
          className='inline-flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700'
        >
          <Plus size={16} />
          Add New Address
        </button>
      </div>

      {addresses.length === 0 && (
        <div className='rounded-xl border border-dashed border-gray-300 p-6 text-center'>
          <MapPin className='mx-auto text-gray-400' size={28} />
          <p className='mt-2 text-sm font-semibold text-gray-700'>
            No saved address found
          </p>
          <p className='mt-1 text-xs text-gray-500'>
            Add a delivery address to continue.
          </p>
        </div>
      )}

      <div className='grid gap-3 sm:grid-cols-2'>
        {addresses.map(address => {
          const Icon = getIcon(address.label)

          return (
            <div
              key={address._id}
              className='rounded-xl border border-gray-200 bg-[#FAF7F0]/60 p-4'
            >
              <div className='flex items-center justify-between gap-2'>
                <div className='flex items-center gap-2'>
                  <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600'>
                    <Icon size={17} />
                  </div>
                  <h3 className='text-sm font-bold text-[#242424]'>
                    {address.label}
                  </h3>
                </div>

                {address.isRegisteredAddress && (
                  <span className='rounded-full bg-green-50 px-2 py-1 text-[9px] font-bold text-green-700'>
                    Registered
                  </span>
                )}
              </div>

              <p className='mt-3 text-xs leading-5 text-gray-600'>
                {[
                  address.houseNo,
                  address.street,
                  address.landmark,
                  address.city,
                  address.state,
                  address.pincode
                ]
                  .filter(Boolean)
                  .join(', ')}
              </p>

              {address.instructions && (
                <p className='mt-2 text-[10px] text-gray-500'>
                  Instructions: {address.instructions}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {showForm && (
        <form
         ref={formRef}
          onSubmit={handleSubmit}
          className='mt-6 space-y-4 rounded-xl border border-gray-200 p-4 sm:p-5'
        >
          <h3 className='font-bold text-[#242424]'>Add Delivery Address</h3>

          <div>
            <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
              Address Type
            </label>
            <select
              name='label'
              value={form.label}
              onChange={handleChange}
              className={inputClass}
            >
              <option value='Home'>Home</option>
              <option value='Work'>Work</option>
              <option value='Other'>Other</option>
            </select>
          </div>

          <div className='grid gap-3 sm:grid-cols-2'>
            {[
              ['houseNo', 'House / Flat No.', true],
              ['street', 'Street / Area', true],
              ['landmark', 'Landmark', false],
              ['city', 'City', true],
              ['state', 'State', true],
              ['pincode', 'PIN Code', true]
            ].map(([name, label, required]) => (
              <div key={name}>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  {label}
                </label>
                <input
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={required}
                  maxLength={name === 'pincode' ? 6 : undefined}
                  inputMode={name === 'pincode' ? 'numeric' : 'text'}
                  className={inputClass}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>

          <div>
            <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
              Delivery Instructions (Optional)
            </label>
            <textarea
              name='instructions'
              value={form.instructions}
              onChange={handleChange}
              rows={2}
              className={inputClass}
              placeholder='Any special delivery instructions...'
            />
          </div>

          {(formError || profileError) && (
            <p className='rounded-lg bg-red-50 p-3 text-xs text-red-600'>
              {formError || profileError}
            </p>
          )}

          <div className='flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
            <button
              type='button'
              onClick={() => setShowForm(false)}
              className='cursor-pointer rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600'
            >
              Cancel
            </button>

            <button
              type='submit'
              disabled={profileUpdating}
              className='inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {profileUpdating && (
                <LoaderCircle size={16} className='animate-spin' />
              )}
              {profileUpdating ? 'Saving...' : 'Save Address'}
            </button>
          </div>
        </form>
      )}

      {profileMessage && (
        <p className='mt-3 text-xs font-medium text-green-600'>
          {profileMessage}
        </p>
      )}
    </section>
  )
}

export default MyAddresses
