import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  ImagePlus,
  X,
  LoaderCircle,
  Utensils,
  Leaf,
  Drumstick,
  Sun,
  Moon,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Lock
} from 'lucide-react'

import { uploadMealPlanImage } from '../../../redux/features/mealPlan/mealPlanThunk'

// ======================================
// CONSTANTS
// ======================================

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const categoryOptions = [
  {
    value: 'veg',
    label: 'Veg',
    icon: Leaf,
    active: 'border-green-500 bg-green-50 text-green-700'
  },
  {
    value: 'nonVeg',
    label: 'Non-Veg',
    icon: Drumstick,
    active: 'border-red-500 bg-red-50 text-red-700'
  }
]

const mealOptions = [
  {
    value: 'lunch',
    label: 'Lunch',
    icon: Sun,
    active: 'border-amber-500 bg-amber-50 text-amber-800'
  },
  {
    value: 'dinner',
    label: 'Dinner',
    icon: Moon,
    active: 'border-indigo-500 bg-indigo-50 text-indigo-700'
  }
]

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-1'

// ======================================
// SMALL UI PIECES
// ======================================

const Field = ({ label, required, hint, htmlFor, children }) => (
  <div>
    <label
      htmlFor={htmlFor}
      className='mb-1.5 block text-sm font-semibold text-stone-800'
    >
      {label} {required && <span className='text-red-600'>*</span>}
    </label>
    {children}
    {hint && <p className='mt-1.5 text-xs text-stone-500'>{hint}</p>}
  </div>
)

// Veg/Non-Veg aur Lunch/Dinner dono ke liye same button
const ChoiceButton = ({ option, selected, disabled, onClick }) => {
  const Icon = option.icon

  return (
    <button
      type='button'
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${focusRing} ${
        selected
          ? option.active
          : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50'
      }`}
    >
      <Icon size={17} />
      {option.label}
      {selected && <CheckCircle2 size={15} />}
    </button>
  )
}

// ======================================
// ADD / EDIT FOOD MODAL
// ======================================

const AddMenuModal = ({ onClose, onSave, editingItem }) => {
  const dispatch = useDispatch()

  const { imageUploadLoading, submitLoading } = useSelector(
    state => state.mealPlan
  )

  const isEditing = Boolean(editingItem && !editingItem.isNew)
  const busy = imageUploadLoading || submitLoading

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    day: 'Monday',
    category: 'veg',
    meal: 'lunch',
    isAvailable: true,
    image: null
  })

  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [validationError, setValidationError] = useState('')

  const previewUrlRef = useRef('') // blob URL yaad rakhne ke liye (memory leak se bachne)

  // ==================================
  // INITIALIZE FORM
  // ==================================

  useEffect(() => {
    if (editingItem && !editingItem.isNew) {
      setFormData({
        name: editingItem.name || '',
        description: editingItem.description || '',
        day: editingItem._dayOfWeek || 'Monday',
        category: editingItem._foodPreference || 'veg',
        meal: editingItem._mealKey || 'lunch',
        isAvailable: editingItem.isAvailable !== false,
        image: editingItem.image || null
      })

      setPreview(editingItem.image?.url || '')
    } else if (editingItem?.isNew) {
      setFormData({
        name: '',
        description: '',
        day: editingItem.day || 'Monday',
        category: editingItem.category || 'veg',
        meal: editingItem.meal || 'lunch',
        isAvailable: true,
        image: null
      })

      setPreview('')
    }

    setImageFile(null)
    setValidationError('')
  }, [editingItem])

  // Unmount pe blob URL clean karo
  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    }
  }, [])

  // ==================================
  // HANDLERS
  // ==================================

  const setField = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
    setValidationError('')
  }

  const handleChange = e => setField(e.target.name, e.target.value)

  const processFile = file => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setValidationError('Sirf image file select karo (JPG, PNG ya WEBP).')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setValidationError('Image 5 MB se chhoti honi chahiye.')
      return
    }

    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)

    const url = URL.createObjectURL(file)
    previewUrlRef.current = url

    setImageFile(file)
    setPreview(url)
    setValidationError('')
  }

  const handleImageChange = e => {
    processFile(e.target.files?.[0])
    e.target.value = '' // same file dobara choose karne par bhi onChange chale
  }

  const handleDrop = e => {
    e.preventDefault()
    setDragOver(false)
    processFile(e.dataTransfer.files?.[0])
  }

  const removeImage = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = ''
    }

    setImageFile(null)
    setPreview('')
    setFormData(prev => ({ ...prev, image: null }))
  }

  // ==================================
  // SUBMIT FORM
  // ==================================

  const handleSubmit = async e => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setValidationError('Food ka naam daalo.')
      return
    }

    if (!imageFile && !formData.image?.url) {
      setValidationError('Food ki image upload karo.')
      return
    }

    try {
      let uploadedImage = formData.image

      // Nayi file select ki hai tabhi Cloudinary pe upload karo
      if (imageFile) {
        const uploadResult = await dispatch(
          uploadMealPlanImage(imageFile)
        ).unwrap()

        uploadedImage = uploadResult.image
      }

      const saved = await onSave({
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        image: uploadedImage
      })

      if (saved === false) return
    } catch (error) {
      setValidationError(
        typeof error === 'string'
          ? error
          : 'Image upload ya save nahi ho paya. Dobara try karo.'
      )
    }
  }

  // ==================================
  // RENDER
  // ==================================

  return (
    <form onSubmit={handleSubmit} className='space-y-5 p-1'>
      {/* Edit mode me day/type/meal lock hota hai — user ko batao kyun */}
      {isEditing && (
        <p className='flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-800'>
          <Lock size={14} className='mt-0.5 shrink-0' />
          Day, Veg/Non-Veg aur meal edit me change nahi hote. Inhe badalna ho to
          item delete karke naya add karo.
        </p>
      )}

      {/* FOOD NAME */}
      <Field label='Food name' required htmlFor='food-name'>
        <div className='relative'>
          <Utensils
            size={16}
            className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400'
          />

          <input
            id='food-name'
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            placeholder='e.g. Paneer Butter Masala'
            autoFocus
            className='h-12 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
          />
        </div>
      </Field>

      {/* DESCRIPTION */}
      <Field label='Description' htmlFor='food-description' hint='Optional'>
        <textarea
          id='food-description'
          name='description'
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder='Short description likho, jaise ingredients ya taste...'
          className='w-full resize-none rounded-xl border border-stone-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
        />
      </Field>

      {/* DAY */}
      <Field label='Day'>
        <div className='grid grid-cols-4 gap-2 sm:grid-cols-7'>
          {days.map(day => (
            <button
              key={day}
              type='button'
              disabled={isEditing}
              aria-pressed={formData.day === day}
              onClick={() => setField('day', day)}
              className={`h-11 cursor-pointer rounded-xl border-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${focusRing} ${
                formData.day === day
                  ? 'border-red-600 bg-red-50 text-red-700'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
      </Field>

      {/* CATEGORY + MEAL */}
      <div className='grid gap-5 sm:grid-cols-2'>
        <Field label='Food type'>
          <div className='grid grid-cols-2 gap-2'>
            {categoryOptions.map(option => (
              <ChoiceButton
                key={option.value}
                option={option}
                selected={formData.category === option.value}
                disabled={isEditing}
                onClick={() => setField('category', option.value)}
              />
            ))}
          </div>
        </Field>

        <Field label='Meal'>
          <div className='grid grid-cols-2 gap-2'>
            {mealOptions.map(option => (
              <ChoiceButton
                key={option.value}
                option={option}
                selected={formData.meal === option.value}
                disabled={isEditing}
                onClick={() => setField('meal', option.value)}
              />
            ))}
          </div>
        </Field>
      </div>

      {/* IMAGE UPLOAD */}
      <Field label='Food image' required>
        {preview ? (
          <div className='overflow-hidden rounded-xl border border-stone-200 bg-stone-50'>
            <div className='relative'>
              <img
                src={preview}
                alt='Food preview'
                className='h-48 w-full object-cover'
              />

              <button
                type='button'
                onClick={removeImage}
                title='Remove image'
                aria-label='Remove image'
                className={`absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-red-700 ${focusRing}`}
              >
                <X size={16} />
              </button>
            </div>

            <label className='flex cursor-pointer items-center justify-center gap-2 border-t border-stone-200 px-3 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50'>
              <RefreshCw size={15} />
              Change image
              <input
                type='file'
                accept='image/*'
                onChange={handleImageChange}
                className='hidden'
              />
            </label>
          </div>
        ) : (
          <label
            onDragOver={e => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 transition ${
              dragOver
                ? 'border-red-500 bg-red-50'
                : 'border-stone-300 bg-stone-50 hover:border-red-400 hover:bg-red-50/40'
            }`}
          >
            <span className='mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-700'>
              <ImagePlus size={24} />
            </span>

            <span className='text-sm font-semibold text-stone-800'>
              Image choose karo ya yahan drag karo
            </span>

            <span className='mt-1 text-xs text-stone-500'>
              JPG, PNG ya WEBP, maximum 5 MB
            </span>

            <input
              type='file'
              accept='image/*'
              onChange={handleImageChange}
              className='hidden'
            />
          </label>
        )}
      </Field>

      {/* AVAILABILITY — toggle switch */}
      <div className='flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3'>
        <div>
          <p className='text-sm font-semibold text-stone-800'>Available</p>
          <p className='mt-0.5 text-xs text-stone-500'>
            Off karne par customers ye item order nahi kar payenge.
          </p>
        </div>

        <button
          type='button'
          role='switch'
          aria-checked={formData.isAvailable}
          aria-label='Food availability'
          onClick={() => setField('isAvailable', !formData.isAvailable)}
          className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition ${focusRing} ${
            formData.isAvailable ? 'bg-green-600' : 'bg-stone-300'
          }`}
        >
          <span
            className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${
              formData.isAvailable ? 'left-[22px]' : 'left-0.5'
            }`}
          />
        </button>
      </div>

      {/* VALIDATION */}
      {validationError && (
        <p
          role='alert'
          className='flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700'
        >
          <AlertCircle size={16} className='shrink-0' />
          {validationError}
        </p>
      )}

      {/* FOOTER */}
      <div className='flex flex-col-reverse gap-2 border-t border-stone-200 pt-4 sm:flex-row sm:justify-end'>
        <button
          type='button'
          onClick={onClose}
          disabled={busy}
          className={`h-12 cursor-pointer rounded-xl border border-stone-300 px-6 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
        >
          Cancel
        </button>

        <button
          type='submit'
          disabled={busy}
          className={`inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-700 px-7 text-sm font-semibold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
        >
          {busy ? (
            <>
              <LoaderCircle size={16} className='animate-spin' />
              Saving...
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              {isEditing ? 'Update item' : 'Save item'}
            </>
          )}
        </button>
      </div>
    </form>
  )
}

export default AddMenuModal
