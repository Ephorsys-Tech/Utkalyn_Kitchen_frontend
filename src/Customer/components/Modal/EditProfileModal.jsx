import { useEffect, useState } from 'react'
import { Save, UserRound } from 'lucide-react'
import Modal from '../../../ui/Modal'

const emptyForm = {
  fullName: '',
  altPhone: '',
  houseNo: '',
  street: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
  addressType: 'Home',
  instructions: ''
}

const EditProfileModal = ({
  isOpen,
  onClose,
  customer,
  onSave,
  saving = false,
  error
}) => {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (!isOpen) return
    setForm({
      ...emptyForm,
      fullName: customer?.fullName || '',
      altPhone: customer?.altPhone || '',
      houseNo: customer?.address?.houseNo || '',
      street: customer?.address?.street || '',
      landmark: customer?.address?.landmark || '',
      city: customer?.address?.city || '',
      state: customer?.address?.state || '',
      pincode: customer?.address?.pincode || '',
      addressType: customer?.address?.addressType || 'Home',
      instructions: customer?.address?.instructions || ''
    })
  }, [isOpen, customer])

  const handleChange = event => {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
  }

  const handleSubmit = event => {
    event.preventDefault()
    onSave({
      fullName: form.fullName.trim(),
      altPhone: form.altPhone.trim(),
      address: {
        houseNo: form.houseNo.trim(),
        street: form.street.trim(),
        landmark: form.landmark.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
        addressType: form.addressType,
        instructions: form.instructions.trim()
      }
    })
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
  const labelClass = 'mb-1.5 block text-xs font-semibold text-gray-600'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title='Edit Profile'
      size='max-w-2xl'
      closeDisabled={saving}
    >
      <form onSubmit={handleSubmit} className='space-y-5'>

        <div className='grid gap-4 sm:grid-cols-2'>
          <div>
            <label className={labelClass}>Full name</label>
            <input
              className={inputClass}
              name='fullName'
              value={form.fullName}
              onChange={handleChange}
              required
              maxLength={80}
            />
          </div>
          <div>
            <label className={labelClass}>Alternate phone</label>
            <input
              className={inputClass}
              name='altPhone'
              value={form.altPhone}
              onChange={handleChange}
              inputMode='numeric'
              maxLength={10}
              placeholder='Optional'
            />
          </div>
        </div>

        <div className='border-t border-gray-100 pt-4'>
          <h3 className='mb-3 text-sm font-bold text-gray-800'>
            Delivery address
          </h3>
          <div className='grid gap-4 sm:grid-cols-2'>
            <div>
              <label className={labelClass}>House / Flat No.</label>
              <input
                className={inputClass}
                name='houseNo'
                value={form.houseNo}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Street / Area</label>
              <input
                className={inputClass}
                name='street'
                value={form.street}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Landmark</label>
              <input
                className={inputClass}
                name='landmark'
                value={form.landmark}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className={labelClass}>City</label>
              <input
                className={inputClass}
                name='city'
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelClass}>State</label>
              <input
                className={inputClass}
                name='state'
                value={form.state}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className={labelClass}>PIN code</label>
              <input
                className={inputClass}
                name='pincode'
                value={form.pincode}
                onChange={handleChange}
                inputMode='numeric'
                maxLength={6}
                required
              />
            </div>
          </div>
          <div className='mt-4 grid gap-4 sm:grid-cols-2'>
            <div>
              <label className={labelClass}>Address type</label>
              <select
                className={inputClass}
                name='addressType'
                value={form.addressType}
                onChange={handleChange}
              >
                <option>Home</option>
                <option>Work</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Delivery instructions</label>
              <input
                className={inputClass}
                name='instructions'
                value={form.instructions}
                onChange={handleChange}
                placeholder='Optional'
              />
            </div>
          </div>
        </div>

        {error && (
          <p className='rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600'>
            {error}
          </p>
        )}
        <div className='flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end'>
          <button
            type='button'
            onClick={onClose}
            disabled={saving}
            className='rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50'
          >
            Cancel
          </button>
          <button
            type='submit'
            disabled={saving}
            className='inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-800 px-5 py-3 text-sm font-bold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60'
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditProfileModal
