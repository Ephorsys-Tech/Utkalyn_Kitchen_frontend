import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Plus,
  Utensils,
  Sun,
  Moon,
  Pencil,
  Trash2,
  Search,
  Leaf,
  Drumstick,
  Image as ImageIcon,
  RefreshCw,
  Send,
  EyeOff,
  Archive,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react'

import toast from 'react-hot-toast'

import Modal from '../../ui/Modal'
import AddMenuModal from '../components/Modal/AddMenuModal'

import {
  fetchAllMealPlans,
  createMealPlan,
  updateMealPlan,
  publishMealPlan,
  unpublishMealPlan,
  archiveMealPlan
} from '../../redux/features/mealPlan/mealPlanThunk'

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

// Aaj ka din — page khulte hi yehi tab selected rahega
const todayName = days[new Date().getDay()]

const categoryConfig = {
  veg: {
    label: 'Veg',
    icon: Leaf,
    color: 'text-green-700',
    background: 'bg-green-50',
    border: 'border-green-200'
  },
  nonVeg: {
    label: 'Non-Veg',
    icon: Drumstick,
    color: 'text-red-700',
    background: 'bg-red-50',
    border: 'border-red-200'
  }
}

const mealConfig = {
  lunch: { label: 'Lunch', icon: Sun },
  dinner: { label: 'Dinner', icon: Moon }
}

const viewOptions = [
  { value: 'all', label: 'Both' },
  { value: 'veg', label: 'Veg' },
  { value: 'nonVeg', label: 'Non-Veg' }
]

// ======================================
// HELPERS
// ======================================

const getPlan = (plans, foodPreference, dayOfWeek) =>
  plans.find(
    plan =>
      plan.foodPreference === foodPreference &&
      plan.dayOfWeek === dayOfWeek &&
      plan.status !== 'archived'
  )

const getPlanItems = (plan, meal) => plan?.meals?.[meal] || []

const countPlanItems = plan =>
  getPlanItems(plan, 'lunch').length + getPlanItems(plan, 'dinner').length

const getStatusStyle = status => {
  switch (status) {
    case 'published':
      return 'bg-green-50 text-green-700 border-green-200'
    case 'archived':
      return 'bg-gray-100 text-gray-600 border-gray-200'
    default:
      return 'bg-amber-50 text-amber-700 border-amber-200'
  }
}

// Reusable focus ring — keyboard users ke liye
const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-1'

// ======================================
// STATUS BADGE
// ======================================

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(
      status
    )}`}
  >
    {status === 'published' ? (
      <CheckCircle2 size={13} />
    ) : (
      <AlertCircle size={13} />
    )}
    {status === 'published' ? 'Live' : 'Draft'}
  </span>
)

// ======================================
// FOOD ITEM CARD
// ======================================

const FoodItemCard = ({ item, onEdit, onDelete }) => (
  <div className='flex gap-3 rounded-xl border border-stone-200 bg-white p-3 transition hover:border-red-200 hover:shadow-sm'>
    <div className='h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-stone-100'>
      {item.image?.url ? (
        <img
          src={item.image.url}
          alt={item.name}
          className='h-full w-full object-cover'
        />
      ) : (
        <div className='flex h-full items-center justify-center text-stone-400'>
          <ImageIcon size={22} />
        </div>
      )}
    </div>

    <div className='min-w-0 flex-1'>
      <h4 className='break-words text-sm font-semibold text-stone-900'>
        {item.name}
      </h4>

      {item.description && (
        <p className='mt-0.5 line-clamp-2 text-xs leading-5 text-stone-500'>
          {item.description}
        </p>
      )}

      <span
        className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
          item.isAvailable === false
            ? 'bg-stone-100 text-stone-500'
            : 'bg-green-50 text-green-700'
        }`}
      >
        {item.isAvailable === false ? 'Unavailable' : 'Available'}
      </span>
    </div>

    <div className='flex shrink-0 flex-col gap-1'>
      <button
        type='button'
        onClick={() => onEdit(item)}
        title='Edit'
        aria-label={`Edit ${item.name}`}
        className={`cursor-pointer rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900 ${focusRing}`}
      >
        <Pencil size={16} />
      </button>

      <button
        type='button'
        onClick={() => onDelete(item)}
        title='Delete'
        aria-label={`Delete ${item.name}`}
        className={`cursor-pointer rounded-lg p-2 text-stone-500 transition hover:bg-red-50 hover:text-red-700 ${focusRing}`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  </div>
)

// ======================================
// MEAL BLOCK (Lunch / Dinner)
// ======================================

const MealBlock = ({ plan, category, meal, term, onAdd, onEdit, onDelete }) => {
  const { label, icon: Icon } = mealConfig[meal]
  const items = getPlanItems(plan, meal)

  // Original index save rakho taaki edit/delete sahi item pe lage (search ke baad bhi)
  const visible = items
    .map((item, index) => ({
      ...item,
      _planId: plan?._id,
      _mealKey: meal,
      _itemIndex: index,
      _foodPreference: category,
      _dayOfWeek: plan?.dayOfWeek
    }))
    .filter(
      item =>
        !term ||
        item.name?.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term)
    )

  return (
    <div>
      <div className='mb-2 flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2'>
          <Icon size={17} className='text-amber-600' />
          <h4 className='text-sm font-semibold text-stone-800'>{label}</h4>
          <span className='rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-500'>
            {items.length}
          </span>
        </div>

        <button
          type='button'
          onClick={onAdd}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-800 ${focusRing}`}
        >
          <Plus size={14} />
          Add item
        </button>
      </div>

      {visible.length > 0 ? (
        <div className='space-y-2'>
          {visible.map(item => (
            <FoodItemCard
              key={`${item._planId}-${item._mealKey}-${item._itemIndex}`}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : items.length > 0 ? (
        <p className='rounded-xl bg-stone-50 px-3 py-5 text-center text-xs text-stone-500'>
          Search se koi item match nahi hua
        </p>
      ) : (
        <button
          type='button'
          onClick={onAdd}
          className={`flex w-full cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed border-stone-200 px-3 py-5 text-stone-500 transition hover:border-red-300 hover:bg-red-50/50 hover:text-red-700 ${focusRing}`}
        >
          <Plus size={20} />
          <span className='text-xs font-medium'>
            Add first {label.toLowerCase()} item
          </span>
        </button>
      )}
    </div>
  )
}

// ======================================
// CATEGORY COLUMN (Veg / Non-Veg)
// ======================================

const CategoryColumn = ({
  plan,
  category,
  day,
  term,
  actionLoading,
  onAdd,
  onEdit,
  onDelete,
  onPublish,
  onUnpublish,
  onArchive
}) => {
  const config = categoryConfig[category]
  const CategoryIcon = config.icon

  return (
    <section
      className={`overflow-hidden rounded-2xl border bg-white ${config.border}`}
    >
      {/* Header: category + status + main action */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 ${config.background}`}
      >
        <div className='flex items-center gap-2'>
          <CategoryIcon size={20} className={config.color} />
          <h3 className={`text-base font-bold ${config.color}`}>
            {config.label} menu
          </h3>
          {plan ? (
            <StatusBadge status={plan.status} />
          ) : (
            <span className='rounded-full bg-white/80 px-2.5 py-1 text-xs text-stone-500'>
              Not created
            </span>
          )}
        </div>

        {plan && (
          <div className='flex items-center gap-2'>
            {plan.status === 'published' ? (
              <button
                type='button'
                disabled={actionLoading}
                onClick={() => onUnpublish(plan._id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
              >
                <EyeOff size={14} />
                Unpublish
              </button>
            ) : (
              <button
                type='button'
                disabled={actionLoading}
                onClick={() => onPublish(plan._id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-green-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
              >
                <Send size={14} />
                Publish
              </button>
            )}

            <button
              type='button'
              disabled={actionLoading}
              onClick={() => onArchive(plan._id)}
              title={`Archive ${day} ${config.label} plan`}
              aria-label={`Archive ${day} ${config.label} plan`}
              className={`cursor-pointer rounded-lg border border-stone-300 bg-white p-2 text-stone-600 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
            >
              <Archive size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Lunch + Dinner */}
      <div className='space-y-5 p-4'>
        {['lunch', 'dinner'].map(meal => (
          <MealBlock
            key={meal}
            plan={plan}
            category={category}
            meal={meal}
            term={term}
            onAdd={() => onAdd(day, category, meal)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {plan?.updatedAt && (
        <p className='border-t border-stone-100 bg-stone-50 px-4 py-2 text-xs text-stone-500'>
          Last updated {new Date(plan.updatedAt).toLocaleDateString('en-IN')}
        </p>
      )}
    </section>
  )
}

// ======================================
// MAIN PAGE
// ======================================

const MenuManagement = () => {
  const dispatch = useDispatch()

  const { mealPlans, loading, submitLoading, actionLoading, error } =
    useSelector(state => state.mealPlan)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [search, setSearch] = useState('')
  const [view, setView] = useState('all') // all | veg | nonVeg
  const [selectedDay, setSelectedDay] = useState(todayName)
  const [confirmAction, setConfirmAction] = useState(null)

  // ==================================
  // FETCH MEAL PLANS
  // ==================================

  useEffect(() => {
    dispatch(fetchAllMealPlans())
  }, [dispatch])

  // ==================================
  // DERIVED DATA
  // ==================================

  const visiblePlans = useMemo(
    () => (mealPlans || []).filter(plan => plan.status !== 'archived'),
    [mealPlans]
  )

  const stats = useMemo(() => {
    const countFor = pref =>
      visiblePlans
        .filter(plan => plan.foodPreference === pref)
        .reduce((sum, plan) => sum + countPlanItems(plan), 0)

    return {
      veg: countFor('veg'),
      nonVeg: countFor('nonVeg'),
      published: visiblePlans.filter(plan => plan.status === 'published').length
    }
  }, [visiblePlans])

  const term = search.trim().toLowerCase()
  const shownCategories = view === 'all' ? ['veg', 'nonVeg'] : [view]

  // ==================================
  // MODAL HANDLERS
  // ==================================

  const openAddModal = (
    day = selectedDay,
    category = 'veg',
    meal = 'lunch'
  ) => {
    setEditingItem({ isNew: true, day, category, meal })
    setModalOpen(true)
  }

  const openEditModal = item => {
    setEditingItem(item)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingItem(null)
  }

  // ==================================
  // SAVE FOOD ITEM
  // ==================================

  const handleSaveMenu = async formData => {
    try {
      const foodPreference = formData.category
      const dayOfWeek = formData.day
      const meal = formData.meal.toLowerCase()

      const newFoodItem = {
        name: formData.name.trim(),
        description: formData.description?.trim() || '',
        image: formData.image,
        isAvailable: formData.isAvailable ?? true
      }

      // EDIT EXISTING ITEM
      if (editingItem && !editingItem.isNew) {
        const plan = mealPlans.find(item => item._id === editingItem._planId)

        if (!plan) {
          toast.error('Meal plan not found. Please refresh.')
          return false
        }

        const updatedMeals = {
          lunch: [...(plan.meals?.lunch || [])],
          dinner: [...(plan.meals?.dinner || [])]
        }

        updatedMeals[editingItem._mealKey][editingItem._itemIndex] = newFoodItem

        await dispatch(
          updateMealPlan({
            id: plan._id,
            mealPlanData: { meals: updatedMeals }
          })
        ).unwrap()

        toast.success('Food item updated successfully.')
      } else {
        // ADD NEW ITEM
        const existingPlan = getPlan(mealPlans, foodPreference, dayOfWeek)

        if (existingPlan) {
          const updatedMeals = {
            lunch: [...(existingPlan.meals?.lunch || [])],
            dinner: [...(existingPlan.meals?.dinner || [])]
          }

          updatedMeals[meal].push(newFoodItem)

          await dispatch(
            updateMealPlan({
              id: existingPlan._id,
              mealPlanData: { meals: updatedMeals }
            })
          ).unwrap()
        } else {
          const meals = { lunch: [], dinner: [] }
          meals[meal].push(newFoodItem)

          await dispatch(
            createMealPlan({ foodPreference, dayOfWeek, meals })
          ).unwrap()
        }

        toast.success('Food item added successfully.')
      }

      closeModal()
      dispatch(fetchAllMealPlans())
      return true
    } catch (error) {
      toast.error(
        typeof error === 'string' ? error : 'Unable to save food item.'
      )
      return false
    }
  }

  // ==================================
  // DELETE / ARCHIVE (confirmation modal ke saath)
  // ==================================

  const handleDeleteItem = item => {
    setConfirmAction({
      type: 'deleteItem',
      item,
      title: 'Delete food item?',
      description: `"${item.name}" is meal se remove ho jayega.`,
      confirmLabel: 'Delete'
    })
  }

  const handleArchivePlan = id => {
    setConfirmAction({
      type: 'archivePlan',
      id,
      title: 'Archive this menu?',
      description:
        'Poora menu archive ho jayega aur active schedule me nahi dikhega.',
      confirmLabel: 'Archive'
    })
  }

  const executeConfirmAction = async () => {
    if (!confirmAction) return

    try {
      if (confirmAction.type === 'deleteItem') {
        const item = confirmAction.item
        const plan = mealPlans.find(entry => entry._id === item._planId)

        if (!plan) {
          toast.error('Meal plan not found.')
          return
        }

        const updatedMeals = {
          lunch: [...(plan.meals?.lunch || [])],
          dinner: [...(plan.meals?.dinner || [])]
        }

        updatedMeals[item._mealKey].splice(item._itemIndex, 1)

        await dispatch(
          updateMealPlan({
            id: plan._id,
            mealPlanData: { meals: updatedMeals }
          })
        ).unwrap()

        toast.success('Food item deleted successfully.')
      }

      if (confirmAction.type === 'archivePlan') {
        await dispatch(archiveMealPlan(confirmAction.id)).unwrap()
        toast.success('Meal plan archived successfully.')
      }

      setConfirmAction(null)
      dispatch(fetchAllMealPlans())
    } catch (error) {
      toast.error(
        typeof error === 'string' ? error : 'Action could not be completed.'
      )
    }
  }

  // ==================================
  // PUBLISH / UNPUBLISH
  // ==================================

  const handlePublish = async id => {
    try {
      await dispatch(publishMealPlan(id)).unwrap()
      toast.success('Meal plan published successfully.')
      dispatch(fetchAllMealPlans())
    } catch (error) {
      toast.error(
        typeof error === 'string' ? error : 'Failed to publish meal plan.'
      )
    }
  }

  const handleUnpublish = async id => {
    try {
      await dispatch(unpublishMealPlan(id)).unwrap()
      toast.success('Meal plan unpublished successfully.')
      dispatch(fetchAllMealPlans())
    } catch (error) {
      toast.error(
        typeof error === 'string' ? error : 'Failed to unpublish meal plan.'
      )
    }
  }

  // ==================================
  // RENDER
  // ==================================

  const isArchive = confirmAction?.type === 'archivePlan'

  return (
    <main className='min-h-screen px-3 py-5 text-stone-900 sm:px-5 lg:px-1'>
      {/* HEADER */}
      <header className='mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex items-center gap-3'>
          <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-red-700 text-white'>
            <Utensils size={22} />
          </span>

          <div>
            <h1 className='text-xl font-bold text-stone-900 sm:text-2xl'>
              Meal plan
            </h1>
            <p className='text-sm text-stone-500'>
              Har din ka Veg aur Non-Veg lunch/dinner menu yahan manage karo.
            </p>
          </div>
        </div>

        <div className='flex gap-2'>
          <button
            type='button'
            onClick={() => dispatch(fetchAllMealPlans())}
            disabled={loading}
            className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            type='button'
            onClick={() => openAddModal()}
            className={`inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-700 px-5 text-sm font-semibold text-white transition hover:bg-red-800 sm:flex-none ${focusRing}`}
          >
            <Plus size={18} />
            Add food item
          </button>
        </div>
      </header>

      {/* ERROR */}
      {error && (
        <div className='mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* QUICK STATS */}
      <section className='mb-5 grid grid-cols-3 gap-3'>
        {[
          {
            label: 'Veg items',
            value: stats.veg,
            icon: Leaf,
            color: 'text-green-700'
          },
          {
            label: 'Non-Veg items',
            value: stats.nonVeg,
            icon: Drumstick,
            color: 'text-red-700'
          },
          {
            label: 'Live menus',
            value: `${stats.published}/14`,
            icon: CheckCircle2,
            color: 'text-green-700'
          }
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className='flex items-center gap-3 rounded-xl border border-stone-200 bg-white px-3 py-3 sm:px-4'
          >
            <Icon size={22} className={`hidden shrink-0 sm:block ${color}`} />
            <div>
              <p className='text-xl font-bold leading-6 text-stone-900'>
                {value}
              </p>
              <p className='text-xs text-stone-500'>{label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* DAY TABS */}
      <nav
        role='tablist'
        aria-label='Select day'
        className='mb-4 flex gap-2 overflow-x-auto pb-1'
      >
        {days.map(day => {
          const dayPlans = ['veg', 'nonVeg'].map(pref =>
            getPlan(visiblePlans, pref, day)
          )
          const itemCount = dayPlans.reduce(
            (sum, plan) => sum + countPlanItems(plan),
            0
          )
          const liveCount = dayPlans.filter(
            plan => plan?.status === 'published'
          ).length
          const active = day === selectedDay

          return (
            <button
              key={day}
              type='button'
              role='tab'
              aria-selected={active}
              onClick={() => setSelectedDay(day)}
              className={`min-w-[104px] flex-1 cursor-pointer rounded-xl border px-3 py-2.5 text-left transition ${focusRing} ${
                active
                  ? 'border-red-700 bg-red-700 text-white shadow-sm'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-red-300 hover:bg-red-50/50'
              }`}
            >
              <span className='flex items-center justify-between gap-1 text-sm font-bold'>
                {day.slice(0, 3)}
                {day === todayName && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    Today
                  </span>
                )}
              </span>
              <span
                className={`mt-0.5 block text-xs ${
                  active ? 'text-red-100' : 'text-stone-500'
                }`}
              >
                {itemCount} items
              </span>
              <span
                className={`block text-xs ${
                  active ? 'text-red-100' : 'text-stone-500'
                }`}
              >
                {liveCount}/2 live
              </span>
            </button>
          )
        })}
      </nav>

      {/* TOOLBAR: search + Veg/Non-Veg toggle */}
      <section className='mb-4 flex flex-col gap-3 rounded-xl border border-stone-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='relative sm:w-72'>
          <Search
            size={16}
            className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400'
          />

          <input
            type='text'
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={`Search in ${selectedDay}'s menu`}
            className='h-11 w-full rounded-lg border border-stone-300 bg-white pl-9 pr-9 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100'
          />

          {search && (
            <button
              type='button'
              onClick={() => setSearch('')}
              aria-label='Clear search'
              className={`absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 ${focusRing}`}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div
          role='group'
          aria-label='Food type'
          className='inline-flex rounded-lg bg-stone-100 p-1'
        >
          {viewOptions.map(option => (
            <button
              key={option.value}
              type='button'
              aria-pressed={view === option.value}
              onClick={() => setView(option.value)}
              className={`flex-1 cursor-pointer rounded-md px-4 py-2 text-sm font-semibold transition sm:flex-none ${focusRing} ${
                view === option.value
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      {/* SELECTED DAY CONTENT */}
      {loading && mealPlans.length === 0 ? (
        <div className='flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-2xl border border-stone-200 bg-white'>
          <LoaderCircle size={32} className='animate-spin text-red-700' />
          <p className='text-sm text-stone-500'>Loading meal plans...</p>
        </div>
      ) : (
        <>
          <h2 className='mb-3 text-lg font-bold text-stone-800'>
            {selectedDay}&apos;s menu
          </h2>

          <div
            className={`grid gap-4 ${
              view === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {shownCategories.map(category => (
              <CategoryColumn
                key={`${selectedDay}-${category}`}
                plan={getPlan(visiblePlans, category, selectedDay)}
                category={category}
                day={selectedDay}
                term={term}
                actionLoading={actionLoading}
                onAdd={openAddModal}
                onEdit={openEditModal}
                onDelete={handleDeleteItem}
                onPublish={handlePublish}
                onUnpublish={handleUnpublish}
                onArchive={handleArchivePlan}
              />
            ))}
          </div>

          <p className='mt-6 text-center text-xs font-semibold tracking-widest text-red-700'>
            UTKALYN KITCHEN
          </p>
        </>
      )}

      {/* ADD / EDIT MODAL */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingItem?.isNew ? 'Add Food Item' : 'Edit Food Item'}
        size='max-w-[560px]'
      >
        <AddMenuModal
          onClose={closeModal}
          onSave={handleSaveMenu}
          editingItem={editingItem}
        />
      </Modal>

      {/* CONFIRMATION MODAL */}
      <Modal
        isOpen={Boolean(confirmAction)}
        onClose={() => setConfirmAction(null)}
        title={confirmAction?.title || 'Confirm Action'}
        size='max-w-[420px]'
      >
        <div className='p-1'>
          <p className='text-sm leading-6 text-stone-600'>
            {confirmAction?.description}
          </p>

          <div className='mt-6 flex justify-end gap-2'>
            <button
              type='button'
              onClick={() => setConfirmAction(null)}
              className={`cursor-pointer rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 ${focusRing}`}
            >
              Cancel
            </button>

            <button
              type='button'
              onClick={executeConfirmAction}
              disabled={actionLoading || submitLoading}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
            >
              {actionLoading || submitLoading ? (
                <LoaderCircle size={16} className='animate-spin' />
              ) : isArchive ? (
                <Archive size={16} />
              ) : (
                <Trash2 size={16} />
              )}
              {confirmAction?.confirmLabel || 'Confirm'}
            </button>
          </div>
        </div>
      </Modal>
    </main>
  )
}

export default MenuManagement
