import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  CalendarDays,
  Utensils,
  Sun,
  Moon,
  IndianRupee,
  LoaderCircle,
  Lock,
  Leaf,
  Drumstick
} from 'lucide-react'
import toast from 'react-hot-toast'

import Modal from '../../../ui/Modal'

import {
  createPackage,
  updatePackage
} from '../../../redux/features/package/packageThunk'

const initialForm = {
  name: '',
  planType: 'monthly',
  foodPreference: 'veg',
  mealPreference: 'both',
  description: '',
  price: '',
  features: '',
  sortOrder: 0,
  isActive: true
}

const planDurations = {
  trial: 7,
  weekly: 7,
  monthly: 30
}

const planOptions = ['trial', 'weekly', 'monthly']

const foodOptions = [
  {
    value: 'veg',
    label: 'Only Veg',
    sub: 'Vegetarian meals only',
    icon: Leaf
  },
  {
    value: 'nonVeg',
    label: 'Only Non-Veg',
    sub: 'Non-vegetarian meals',
    icon: Drumstick
  }
]

const mealOptions = [
  {
    value: 'both',
    label: 'Both Meals',
    sub: 'Lunch + Dinner',
    icon: Utensils
  },
  {
    value: 'lunch',
    label: 'Lunch Only',
    sub: 'Lunch',
    icon: Sun
  },
  {
    value: 'dinner',
    label: 'Dinner Only',
    sub: 'Dinner',
    icon: Moon
  }
]

const labelCls = 'mb-1.5 block text-sm font-semibold text-gray-700'

const inputCls = hasError =>
  `h-10 w-full rounded-lg border bg-white text-sm outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100 ${
    hasError ? 'border-red-500' : 'border-gray-200'
  }`

const textareaCls =
  'w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100'

const CreatePackageModal = ({
  isOpen,
  onClose,
  editingPackage = null,
  onSuccess
}) => {
  const dispatch = useDispatch()

  const { submitLoading } = useSelector(state => state.package)

  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const isEditing = Boolean(editingPackage)

  // Initialize form for create/edit.
  useEffect(() => {
    if (!isOpen) return

    if (editingPackage) {
      setFormData({
        name: editingPackage.name || '',
        planType: editingPackage.planType || 'monthly',
        foodPreference: editingPackage.foodPreference || 'veg',
        mealPreference: editingPackage.mealPreference || 'both',
        description: editingPackage.description || '',
        price: editingPackage.price ?? '',
        features: Array.isArray(editingPackage.features)
          ? editingPackage.features.join('\n')
          : '',
        sortOrder: editingPackage.sortOrder ?? 0,
        isActive: editingPackage.isActive ?? true
      })
    } else {
      setFormData(initialForm)
    }

    setErrors({})
  }, [isOpen, editingPackage])

  const handleChange = e => {
    const { name, value, type, checked } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    setErrors(prev => ({
      ...prev,
      [name]: ''
    }))
  }

  // Validation
  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Package name is required.'
    }

    if (!['veg', 'nonVeg'].includes(formData.foodPreference)) {
      newErrors.foodPreference = 'Please select the package food type.'
    }

    if (
      formData.price === '' ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      newErrors.price = 'Enter a valid package price.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Submit
  const handleSubmit = async e => {
    e.preventDefault()

    if (!validateForm()) return

    const packageData = {
      name: formData.name.trim(),
      foodPreference: formData.foodPreference,
      mealPreference: formData.mealPreference,
      description: formData.description.trim(),
      price: Number(formData.price),
      features: formData.features
        .split('\n')
        .map(feature => feature.trim())
        .filter(Boolean),
      sortOrder: Number(formData.sortOrder) || 0,
      isActive: formData.isActive
    }

    try {
      if (isEditing) {
        await dispatch(
          updatePackage({
            slug: editingPackage.slug,
            packageData
          })
        ).unwrap()

        toast.success('Package updated successfully.')
      } else {
        await dispatch(
          createPackage({
            ...packageData,
            planType: formData.planType
          })
        ).unwrap()

        toast.success('Package created successfully.')
      }

      onSuccess?.()
      onClose?.()
    } catch (error) {
      const message =
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to save package.'

      toast.error(message)
    }
  }

  const duration = planDurations[formData.planType]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Package' : 'Create New Package'}
      size='max-w-2xl'
      closeDisabled={submitLoading}
    >
      <form onSubmit={handleSubmit} className='space-y-4'>
        {/* Name + Price */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <div className='sm:col-span-2'>
            <label className={labelCls}>
              Package Name <span className='text-red-600'>*</span>
            </label>

            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              placeholder='e.g. Monthly Veg Lunch + Dinner'
              className={`${inputCls(errors.name)} px-3`}
            />

            {errors.name && (
              <p className='mt-1 text-xs text-red-600'>{errors.name}</p>
            )}
          </div>

          <div>
            <label className={labelCls}>
              Price <span className='text-red-600'>*</span>
            </label>

            <div className='relative'>
              <IndianRupee
                size={15}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
              />

              <input
                type='number'
                name='price'
                min='0'
                value={formData.price}
                onChange={handleChange}
                placeholder='3299'
                className={`${inputCls(errors.price)} pl-8 pr-3`}
              />
            </div>

            {errors.price && (
              <p className='mt-1 text-xs text-red-600'>{errors.price}</p>
            )}
          </div>
        </div>

        {/* Plan Setup */}
        <div className='rounded-xl border border-gray-200 bg-[#fffdfa] p-4'>
          <div className='mb-3 flex items-center justify-between'>
            <p className='text-sm font-semibold text-gray-800'>Plan Setup</p>

            {isEditing && (
              <span className='inline-flex items-center gap-1 text-xs text-gray-400'>
                <Lock size={12} />
                Duration type cannot be changed while editing
              </span>
            )}
          </div>

          {/* Duration */}
          <label className={labelCls}>Subscription Duration</label>

          <div className='grid grid-cols-3 gap-2'>
            {planOptions.map(type => (
              <button
                key={type}
                type='button'
                disabled={isEditing}
                onClick={() =>
                  setFormData(prev => ({
                    ...prev,
                    planType: type
                  }))
                }
                className={`cursor-pointer rounded-lg border px-2 py-2.5 text-sm font-semibold capitalize transition ${
                  formData.planType === type
                    ? 'border-red-700 bg-red-50 text-red-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-red-300'
                } disabled:cursor-not-allowed disabled:opacity-70`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Food Type */}
          <label className={`${labelCls} mt-4`}>
            Package Food Type <span className='text-red-600'>*</span>
          </label>

          <div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
            {foodOptions.map(food => {
              const Icon = food.icon
              const selected = formData.foodPreference === food.value

              return (
                <button
                  key={food.value}
                  type='button'
                  onClick={() =>
                    setFormData(prev => ({
                      ...prev,
                      foodPreference: food.value
                    }))
                  }
                  aria-pressed={selected}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-3 text-left transition ${
                    selected
                      ? 'border-red-700 bg-red-50 text-red-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-red-300'
                  }`}
                >
                  <Icon size={20} />

                  <div>
                    <p className='text-sm font-semibold'>{food.label}</p>
                    <p className='text-[11px] opacity-70'>{food.sub}</p>
                  </div>

                  {selected && (
                    <span className='ml-auto text-xs font-bold'>Selected</span>
                  )}
                </button>
              )
            })}
          </div>

          {errors.foodPreference && (
            <p className='mt-1 text-xs text-red-600'>{errors.foodPreference}</p>
          )}

          {/* Meal Timing */}
          <label className={`${labelCls} mt-4`}>Meal Timing</label>

          <div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
            {mealOptions.map(meal => {
              const Icon = meal.icon
              const selected = formData.mealPreference === meal.value

              return (
                <button
                  key={meal.value}
                  type='button'
                  onClick={() =>
                    setFormData(prev => ({
                      ...prev,
                      mealPreference: meal.value
                    }))
                  }
                  aria-pressed={selected}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition ${
                    selected
                      ? 'border-red-700 bg-red-50 text-red-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-red-300'
                  }`}
                >
                  <Icon size={18} />

                  <div>
                    <p className='text-[13px] font-semibold leading-tight'>
                      {meal.label}
                    </p>
                    <p className='text-[11px] opacity-70'>{meal.sub}</p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Duration Info */}
          <div className='mt-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs text-gray-500 ring-1 ring-[#f0e5d9]'>
            <CalendarDays size={15} className='text-[#a91d24]' />

            <span>
              Package duration: <b className='text-gray-700'>{duration} Days</b>{' '}
              (auto set by plan)
            </span>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className={labelCls}>Description</label>

          <textarea
            name='description'
            rows={2}
            value={formData.description}
            onChange={handleChange}
            placeholder='Write a short description...'
            className={textareaCls}
          />
        </div>

        {/* Features + Order */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <div className='sm:col-span-2'>
            <label className={labelCls}>Package Features</label>

            <textarea
              name='features'
              rows={4}
              value={formData.features}
              onChange={handleChange}
              placeholder={'Daily Lunch\nDaily Dinner\nFreshly prepared meals'}
              className={textareaCls}
            />

            <p className='mt-1 text-xs text-gray-400'>
              Enter one feature per line.
            </p>
          </div>

          <div>
            <label className={labelCls}>Display Order</label>

            <input
              type='number'
              name='sortOrder'
              min='0'
              value={formData.sortOrder}
              onChange={handleChange}
              className={`${inputCls(false)} px-3`}
            />

            <p className='mt-1 text-xs text-gray-400'>
              Chhota number pehle dikhega.
            </p>
          </div>
        </div>

        {/* Status */}
        <div className='flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-[#fffdfa] px-4 py-3'>
          <div>
            <p className='text-sm font-semibold text-gray-700'>
              Package Status
            </p>

            <p className='mt-0.5 text-xs text-gray-500'>
              Control package visibility for customers.
            </p>
          </div>

          <button
            type='button'
            role='switch'
            aria-checked={formData.isActive}
            onClick={() =>
              setFormData(prev => ({
                ...prev,
                isActive: !prev.isActive
              }))
            }
            className='flex cursor-pointer items-center gap-2.5'
          >
            <span
              className={`text-sm font-semibold ${
                formData.isActive ? 'text-green-700' : 'text-red-600'
              }`}
            >
              {formData.isActive ? 'Active' : 'Inactive'}
            </span>

            <span
              className={`relative h-6 w-11 rounded-full transition ${
                formData.isActive ? 'bg-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  formData.isActive ? 'left-6' : 'left-1'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Actions */}
        <div className='flex flex-col-reverse gap-2.5 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end'>
          <button
            type='button'
            onClick={onClose}
            disabled={submitLoading}
            className='inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-gray-200 px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50'
          >
            Cancel
          </button>

          <button
            type='submit'
            disabled={submitLoading}
            className='inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-700 px-6 text-sm font-semibold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60'
          >
            {submitLoading ? (
              <>
                <LoaderCircle size={16} className='animate-spin' />
                Saving...
              </>
            ) : isEditing ? (
              'Update Package'
            ) : (
              'Create Package'
            )}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default CreatePackageModal
