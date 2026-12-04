import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import Modal from '../../../ui/Modal'

const emptyForm = {
  fullName: '',
  altPhone: ''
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
      fullName: customer?.fullName || '',
      altPhone: customer?.altPhone || ''
    })
  }, [isOpen, customer])

  const handleChange = event => {
    const { name, value } = event.target
    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = event => {
    event.preventDefault()

    onSave({
      fullName: form.fullName.trim(),
      altPhone: form.altPhone.trim()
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
      size='max-w-xl'
      closeDisabled={saving}
    >
      <form onSubmit={handleSubmit} className='space-y-5'>
        <div>
          <label className={labelClass}>Full Name</label>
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
          <label className={labelClass}>Alternate Phone</label>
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

        <div className='rounded-xl bg-[#FAF7F0] p-3 text-xs leading-5 text-gray-600'>
          Your registered delivery address is managed separately under My
          Addresses.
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
            className='cursor-pointer rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50'
          >
            Cancel
          </button>

          <button
            type='submit'
            disabled={saving}
            className='inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60'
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
