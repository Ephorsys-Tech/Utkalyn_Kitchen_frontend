import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Leaf,
  Drumstick,
  Sun,
  Moon,
  Utensils,
  ShieldCheck,
  Info
} from 'lucide-react'

import { fetchSinglePackage } from '../../redux/features/package/packageThunk'
import { fetchPublicMealPlans } from '../../redux/features/mealPlan/mealPlanThunk'
import SEO from '../../components/SEO'

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const PackageDetails = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { slug } = useParams()

  // Redux: Package
  const {
    selectedPackage,
    loading: packageLoading,
    error: packageError
  } = useSelector(state => state.package)

  // Redux: Meal Plan
  const {
    publicMealPlans = [],
    publicLoading,
    publicError
  } = useSelector(state => state.mealPlan)

  // Redux: Customer Authentication
  const { isAuthenticated } = useSelector(state => state.customerAuth)

  // Local State
  const [foodPreference, setFoodPreference] = useState('veg')

  const [selectedDay, setSelectedDay] = useState(DAYS[new Date().getDay()])

  // Scroll Top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  // Fetch Package and Published Meal Plans
  useEffect(() => {
    if (!slug) return

    dispatch(fetchSinglePackage(slug))
    dispatch(fetchPublicMealPlans())
  }, [dispatch, slug])

  // Find Selected Meal Plan
  const currentMealPlan = useMemo(() => {
    return publicMealPlans.find(
      item =>
        item.foodPreference === foodPreference &&
        item.dayOfWeek === selectedDay &&
        item.status === 'published'
    )
  }, [publicMealPlans, foodPreference, selectedDay])

  // Package Meal Preference
  const mealPreference = selectedPackage?.mealPreference

  const showLunch = mealPreference === 'both' || mealPreference === 'lunch'

  const showDinner = mealPreference === 'both' || mealPreference === 'dinner'

  // Continue to Subscription
  const handleContinue = () => {
    if (!selectedPackage?._id || !selectedPackage.isActive) return

    const subscriptionData = {
      packageId: selectedPackage._id,
      packageSlug: selectedPackage.slug,
      packageName: selectedPackage.name,
      foodPreference
    }

    // Customer is not logged in
    if (!isAuthenticated) {
      navigate('/customer', {
        state: {
          from: {
            pathname: '/customer/subscription/confirm',
            state: subscriptionData
          }
        }
      })

      return
    }

    // Customer already logged in
    navigate('/customer/subscription/confirm', {
      state: subscriptionData
    })
  }

  // Loading
  if (packageLoading) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0]'>
        <div className='text-center'>
          <div className='mx-auto h-11 w-11 animate-spin rounded-full border-4 border-red-100 border-t-red-600' />
          <p className='mt-4 text-sm text-gray-500'>
            Loading package details...
          </p>
        </div>
      </div>
    )
  }

  // Error
  if (packageError || !selectedPackage) {
    return (
      <div className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0] px-5'>
        <div className='w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm'>
          <Info size={32} className='mx-auto text-red-500' />

          <h2 className='mt-5 text-xl font-extrabold text-[#242424]'>
            Package not found
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            {packageError || 'This package is unavailable.'}
          </p>

          <button
            type='button'
            onClick={() => navigate('/packages')}
            className='mt-6 cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700'
          >
            Back to Packages
          </button>
        </div>
      </div>
    )
  }

  // Package Information
  const packageImage = selectedPackage.image?.url

  const packageMealLabel =
    mealPreference === 'both'
      ? 'Lunch + Dinner'
      : mealPreference === 'lunch'
      ? 'Lunch Only'
      : 'Dinner Only'

  const features = selectedPackage.features || []

  const availableLunch =
    currentMealPlan?.meals?.lunch?.filter(item => item.isAvailable !== false) ||
    []

  const availableDinner =
    currentMealPlan?.meals?.dinner?.filter(
      item => item.isAvailable !== false
    ) || []

  return (
    <>
      <SEO
        title={`${selectedPackage.name} | Utkalyn Kitchen`}
        description={
          selectedPackage.description ||
          `Explore ${selectedPackage.name} at Utkalyn Kitchen.`
        }
      />

      <main className='min-h-screen bg-[#FAF7F0] pb-16'>
        {/* Back Navigation */}
        <section className='border-b border-gray-100 bg-white px-4 py-5 sm:px-8 lg:px-14'>
          <div className='mx-auto max-w-[1280px]'>
            <button
              type='button'
              onClick={() => navigate('/packages')}
              className='inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 hover:text-red-600'
            >
              <ArrowLeft size={17} />
              Back to Packages
            </button>
          </div>
        </section>

        <div className='mx-auto max-w-[1280px] px-4 pt-7 sm:px-8 lg:px-14 lg:pt-10'>
          {/* Package Overview */}
          <div className='grid gap-6 lg:grid-cols-[1.4fr_0.8fr]'>
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className='overflow-hidden rounded-3xl border border-[#eee5da] bg-white shadow-sm'
            >
              {packageImage && (
                <div className='h-48 overflow-hidden sm:h-64'>
                  <img
                    src={packageImage}
                    alt={selectedPackage.name}
                    className='h-full w-full object-cover'
                  />
                </div>
              )}

              <div className='p-5 sm:p-8'>
                <div className='flex flex-wrap gap-2'>
                  <span className='rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold capitalize text-red-600'>
                    {selectedPackage.planType} Plan
                  </span>

                  <span className='rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700'>
                    {selectedPackage.durationDays} Days
                  </span>
                </div>

                <h1 className='mt-4 text-2xl font-extrabold text-[#242424] sm:text-4xl'>
                  {selectedPackage.name}
                </h1>

                <p className='mt-3 text-sm leading-7 text-gray-500 sm:text-base'>
                  {selectedPackage.description ||
                    'Enjoy freshly prepared meals every day with Utkalyn Kitchen.'}
                </p>

                <div className='mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3'>
                  <InfoCard
                    icon={CalendarDays}
                    label='Duration'
                    value={`${selectedPackage.durationDays} Days`}
                  />

                  <InfoCard
                    icon={Utensils}
                    label='Meal Service'
                    value={packageMealLabel}
                  />

                  <InfoCard
                    icon={ShieldCheck}
                    label='Skip Policy'
                    value={
                      selectedPackage.skipPolicy?.allowed
                        ? 'Available'
                        : 'Not Available'
                    }
                  />
                </div>
              </div>
            </motion.section>

            {/* Price Summary */}
            <motion.aside
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className='h-fit rounded-3xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'
            >
              <p className='text-xs font-bold uppercase tracking-wider text-gray-400'>
                Package Price
              </p>

              <div className='mt-2 flex items-baseline gap-2'>
                <span className='text-4xl font-extrabold text-[#242424]'>
                  ₹{Number(selectedPackage.price || 0).toLocaleString('en-IN')}
                </span>

                <span className='text-sm text-gray-400'>
                  / {selectedPackage.durationDays} days
                </span>
              </div>

              <div className='my-6 border-t border-gray-100' />

              <h3 className='font-bold text-[#242424]'>What's Included?</h3>

              <div className='mt-4 space-y-3'>
                {features.length > 0 ? (
                  features.map((feature, index) => (
                    <Feature key={index} text={feature} />
                  ))
                ) : (
                  <>
                    {showLunch && <Feature text='Daily Lunch Service' />}
                    {showDinner && <Feature text='Daily Dinner Service' />}
                    <Feature text='Veg or Non-Veg Preference' />
                    <Feature
                      text={`${selectedPackage.durationDays} Days Meal Service`}
                    />
                  </>
                )}
              </div>

              {selectedPackage.skipPolicy?.allowed && (
                <div className='mt-5 rounded-xl bg-[#FAF7F0] p-4'>
                  <h4 className='text-sm font-bold text-[#242424]'>
                    Flexible Skip Policy
                  </h4>

                  <p className='mt-2 text-xs leading-6 text-gray-500'>
                    Advance notice:{' '}
                    {selectedPackage.skipPolicy.advanceNoticeDays} day(s).
                  </p>

                  <p className='text-xs leading-6 text-gray-500'>
                    {selectedPackage.skipPolicy.maxSkipDays === null
                      ? 'Unlimited skip days.'
                      : `Maximum skip days: ${selectedPackage.skipPolicy.maxSkipDays}.`}
                  </p>
                </div>
              )}

              <p className='mt-5 text-xs text-gray-400'>
                Your preference:{' '}
                <strong className='capitalize text-red-600'>
                  {foodPreference === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                </strong>
              </p>

              <button
                type='button'
                onClick={handleContinue}
                disabled={!selectedPackage.isActive}
                className='mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300'
              >
                Continue to Details
                <ArrowRight size={18} />
              </button>
            </motion.aside>
          </div>

          {/* Food Preference */}
          <section className='mt-12'>
            <span className='text-xs font-bold uppercase tracking-wider text-red-600'>
              Personalize Your Meals
            </span>

            <h2 className='mt-2 text-2xl font-extrabold text-[#242424] sm:text-3xl'>
              Choose Your Food Preference
            </h2>

            <p className='mt-2 text-sm text-gray-500'>
              Applies to your entire subscription.
            </p>

            <div className='mt-6 grid max-w-2xl gap-4 sm:grid-cols-2'>
              <FoodPreferenceCard
                active={foodPreference === 'veg'}
                onClick={() => setFoodPreference('veg')}
                icon={Leaf}
                title='Vegetarian'
                description='Fresh and delicious vegetarian meals.'
              />

              <FoodPreferenceCard
                active={foodPreference === 'nonVeg'}
                onClick={() => setFoodPreference('nonVeg')}
                icon={Drumstick}
                title='Non-Vegetarian'
                description='Delicious meals with non-vegetarian options.'
              />
            </div>
          </section>

          {/* Weekly Meal Preview */}
          <section className='mt-12'>
            <span className='text-xs font-bold uppercase tracking-wider text-red-600'>
              Explore Your Meals
            </span>

            <h2 className='mt-2 text-2xl font-extrabold text-[#242424] sm:text-3xl'>
              Your Weekly Meal Preview
            </h2>

            <p className='mt-2 text-sm text-gray-500'>
              Explore the published dishes included in your selected package.
            </p>

            {/* Day Selector */}
            <div className='mb-7 mt-6 flex gap-2 overflow-x-auto pb-2'>
              {DAYS.map(day => (
                <button
                  type='button'
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  aria-pressed={selectedDay === day}
                  className={`shrink-0 cursor-pointer rounded-xl border px-4 py-3 text-sm font-bold transition ${
                    selectedDay === day
                      ? 'border-red-600 bg-red-600 text-white'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-red-200 hover:text-red-600'
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>

            {publicLoading ? (
              <div className='rounded-2xl bg-white p-10 text-center'>
                <div className='mx-auto h-9 w-9 animate-spin rounded-full border-4 border-red-100 border-t-red-600' />
                <p className='mt-3 text-sm text-gray-500'>
                  Loading weekly menu...
                </p>
              </div>
            ) : publicError ? (
              <div className='rounded-2xl border border-red-100 bg-white p-10 text-center'>
                <Info size={32} className='mx-auto text-red-400' />
                <h3 className='mt-4 font-bold text-[#242424]'>
                  Unable to load menu
                </h3>
                <p className='mt-2 text-sm text-gray-500'>{publicError}</p>
              </div>
            ) : !currentMealPlan ? (
              <div className='rounded-2xl border border-red-100 bg-white px-5 py-12 text-center'>
                <Utensils size={35} className='mx-auto text-red-300' />
                <h3 className='mt-4 font-bold text-[#242424]'>
                  Menu Not Published Yet
                </h3>
                <p className='mt-2 text-sm text-gray-500'>
                  The{' '}
                  {foodPreference === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}{' '}
                  menu for {selectedDay} is not available right now.
                </p>
              </div>
            ) : (
              <div className='grid gap-7 lg:grid-cols-2'>
                {showLunch && (
                  <MealPreview
                    title='Lunch'
                    subtitle='Freshly prepared afternoon meals'
                    icon={Sun}
                    items={availableLunch}
                  />
                )}

                {showDinner && (
                  <MealPreview
                    title='Dinner'
                    subtitle='A delicious way to end your day'
                    icon={Moon}
                    items={availableDinner}
                  />
                )}
              </div>
            )}
          </section>

          {/* Continue Section */}
          <section className='mt-10 rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm sm:p-7'>
            <div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <h3 className='text-lg font-extrabold text-[#242424]'>
                  Ready to continue?
                </h3>

                <p className='mt-1 text-sm text-gray-500'>
                  Your selected preference:{' '}
                  <strong className='text-red-600'>
                    {foodPreference === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                  </strong>
                </p>

                <p className='mt-1 text-xs text-gray-400'>
                  {selectedPackage.name} · {selectedPackage.durationDays} Days
                </p>
              </div>

              <button
                type='button'
                onClick={handleContinue}
                disabled={!selectedPackage.isActive}
                className='flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto'
              >
                Continue to Details
                <ArrowRight size={18} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

// =====================================
// REUSABLE COMPONENTS
// =====================================

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className='rounded-xl bg-[#FAF7F0] p-3 sm:p-4'>
    <Icon size={19} className='text-red-600' />
    <p className='mt-3 text-[11px] font-medium text-gray-400'>{label}</p>
    <p className='mt-1 text-sm font-bold text-[#242424]'>{value}</p>
  </div>
)

const Feature = ({ text }) => (
  <div className='flex items-start gap-2.5'>
    <span className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600'>
      <Check size={13} strokeWidth={3} />
    </span>
    <p className='text-sm leading-5 text-gray-600'>{text}</p>
  </div>
)

const FoodPreferenceCard = ({
  active,
  onClick,
  icon: Icon,
  title,
  description
}) => (
  <button
    type='button'
    onClick={onClick}
    aria-pressed={active}
    className={`relative cursor-pointer rounded-2xl border p-5 text-left transition-all ${
      active
        ? 'border-red-500 bg-red-50 shadow-sm'
        : 'border-[#eee5da] bg-white hover:border-red-200 hover:shadow-sm'
    }`}
  >
    {active && (
      <span className='absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white'>
        <Check size={14} />
      </span>
    )}

    <Icon size={28} className={active ? 'text-red-600' : 'text-gray-400'} />

    <h3 className='mt-3 font-extrabold text-[#242424]'>{title}</h3>
    <p className='mt-1 text-xs leading-5 text-gray-500'>{description}</p>
  </button>
)

const MealPreview = ({ title, subtitle, icon: Icon, items }) => (
  <div className='overflow-hidden rounded-2xl border border-[#eee5da] bg-white shadow-sm'>
    <div className='flex items-center gap-3 border-b border-gray-100 p-4 sm:p-5'>
      <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600'>
        <Icon size={21} />
      </div>

      <div>
        <h3 className='font-extrabold text-[#242424]'>{title}</h3>
        <p className='text-xs text-gray-400'>{subtitle}</p>
      </div>

      <span className='ml-auto shrink-0 text-xs font-semibold text-gray-400'>
        {items.length} {items.length === 1 ? 'Dish' : 'Dishes'}
      </span>
    </div>

    <div className='space-y-4 p-4 sm:p-5'>
      {items.length > 0 ? (
        items.map((item, index) => (
          <div
            key={item._id || `${item.name}-${index}`}
            className='flex items-center gap-3'
          >
            <div className='h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#FAF7F0]'>
              {item.image?.url ? (
                <img
                  src={item.image.url}
                  alt={item.name}
                  loading='lazy'
                  className='h-full w-full object-cover'
                />
              ) : (
                <div className='flex h-full items-center justify-center'>
                  <Utensils size={20} className='text-gray-300' />
                </div>
              )}
            </div>

            <div className='min-w-0'>
              <h4 className='text-sm font-bold text-[#242424]'>{item.name}</h4>

              {item.description && (
                <p className='mt-1 line-clamp-2 text-xs leading-5 text-gray-500'>
                  {item.description}
                </p>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className='py-6 text-center'>
          <Utensils size={25} className='mx-auto text-gray-300' />
          <p className='mt-2 text-sm text-gray-400'>
            No dishes available for this meal.
          </p>
        </div>
      )}
    </div>
  </div>
)

export default PackageDetails
