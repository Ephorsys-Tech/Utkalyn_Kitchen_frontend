import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
  ArrowRight,
  Check,
  CalendarRange,
  CalendarCheck,
  ChevronDown,
  Clock,
  Utensils,
  Sun,
  Moon,
  LoaderCircle,
  Package
} from 'lucide-react'

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

// IMPORT PATH apne project ke hisaab se change karna
import { fetchAllPackages } from '../../redux/features/package/packageThunk'

// ==================================
// CONSTANTS
// ==================================

const PLAN_TABS = [
  { key: 'trial', label: 'Trial', icon: Clock },
  { key: 'weekly', label: 'Weekly', icon: CalendarRange },
  { key: 'monthly', label: 'Monthly', icon: CalendarCheck }
]

const planIcons = {
  trial: Clock,
  weekly: CalendarRange,
  monthly: CalendarCheck
}

const mealMeta = {
  both: { icon: Utensils, label: 'Lunch + Dinner' },
  lunch: { icon: Sun, label: 'Lunch only' },
  dinner: { icon: Moon, label: 'Dinner only' }
}

// Mobile pe itne features pehle dikhenge, baaki "Show all" se
const FEATURES_PREVIEW = 3

const formatPrice = price => Number(price || 0).toLocaleString('en-IN')

const getDuration = pkg =>
  pkg.durationDays || (pkg.planType === 'monthly' ? 30 : 7)

// ==================================
// PLAN CARD
// ==================================

const PlanCard = ({ plan, index, reduceMotion }) => {
  const [showAll, setShowAll] = useState(false)

  const PlanIcon = planIcons[plan.planType] || Package
  const meal = mealMeta[plan.mealPreference] || {
    icon: Utensils,
    label: plan.mealPreference
  }
  const MealIcon = meal.icon

  const isPopular = plan.planType === 'weekly' && plan.mealPreference === 'both'

  const duration = getDuration(plan)
  const perDay = Math.round(Number(plan.price || 0) / duration)

  const features = plan.features || []
  const visibleFeatures = showAll
    ? features
    : features.slice(0, FEATURES_PREVIEW)
  const hiddenCount = features.length - FEATURES_PREVIEW

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`relative flex flex-col overflow-hidden rounded-3xl bg-white ${
        isPopular
          ? 'ring-2 ring-red-600 shadow-xl shadow-red-100'
          : 'ring-1 ring-gray-200 shadow-sm'
      }`}
    >
      {/* BODY */}
      <div className='flex flex-1 flex-col p-5 sm:p-6'>
        {/* TOP ROW: plan icon + meal chip + popular badge */}
        <div className='mb-4 flex flex-wrap items-center gap-2'>
          <span className='flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600'>
            <PlanIcon size={20} strokeWidth={1.8} />
          </span>

          <span className='inline-flex items-center gap-1.5 rounded-full bg-[#FFF9ED] px-3 py-1.5 text-xs font-semibold text-gray-800 ring-1 ring-red-100'>
            <MealIcon size={14} className='text-red-600' />
            {meal.label}
          </span>

          {/* {isPopular && (
            <span className='ml-auto rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white'>
              Most popular
            </span>
          )} */}
        </div>

        <h3 className='text-lg font-bold leading-snug text-[#242424] sm:text-xl'>
          {plan.name}
        </h3>

        {plan.description && (
          <p className='mt-1.5 line-clamp-2 text-sm leading-6 text-gray-500'>
            {plan.description}
          </p>
        )}

        {/* PRICE BLOCK */}
        <div className='mt-4 flex items-end justify-between gap-3 rounded-2xl bg-[#FFF9ED] px-4 py-3'>
          <div>
            <p className='text-3xl font-extrabold leading-none text-[#242424]'>
              ₹{formatPrice(plan.price)}
            </p>
            <p className='mt-1.5 text-xs font-medium text-gray-500'>
              for {duration} {duration === 1 ? 'day' : 'days'}
            </p>
          </div>

          {perDay > 0 && duration > 1 && (
            <p className='rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-100'>
              ≈ ₹{formatPrice(perDay)}/day
            </p>
          )}
        </div>

        {/* FEATURES */}
        {features.length > 0 && (
          <div className='mt-5'>
            <ul className='space-y-2.5'>
              {visibleFeatures.map((feature, i) => (
                <li
                  key={`${plan._id}-${i}`}
                  className='flex items-start gap-3 text-sm leading-6 text-gray-700'
                >
                  <span className='mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700'>
                    <Check size={11} strokeWidth={3.5} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            {hiddenCount > 0 && (
              <button
                type='button'
                onClick={() => setShowAll(v => !v)}
                aria-expanded={showAll}
                className='mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 rounded-lg'
              >
                {showAll ? 'Show less' : `Show ${hiddenCount} more`}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    showAll ? 'rotate-180' : ''
                  }`}
                />
              </button>
            )}
          </div>
        )}

        {/* CTA - mobile pe full width, bada tap target (min 48px) */}
        <Link
          to={`/menu?package=${encodeURIComponent(plan.slug)}`}
          className={`group mt-auto flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 ${
            features.length > 0 ? 'mt-6' : 'mt-5'
          } ${'bg-green-600 text-white hover:bg-green-600 active:bg-green-700'}`}
        >
          Choose this plan
          <ArrowRight
            size={16}
            className='transition-transform duration-200 group-hover:translate-x-1'
          />
        </Link>
      </div>
    </motion.article>
  )
}

// ==================================
// SKELETON (loading ke time)
// ==================================

const PlanSkeleton = () => (
  <div className='animate-pulse overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200'>
    <div className='space-y-3 p-5'>
      <div className='h-10 w-2/3 rounded-xl bg-gray-100' />
      <div className='h-5 w-2/3 rounded bg-gray-100' />
      <div className='h-4 w-full rounded bg-gray-100' />
      <div className='h-16 rounded-2xl bg-gray-100' />
      <div className='h-4 w-5/6 rounded bg-gray-100' />
      <div className='h-4 w-4/6 rounded bg-gray-100' />
      <div className='h-12 rounded-2xl bg-gray-100' />
    </div>
  </div>
)

// ==================================
// MAIN
// ==================================

const MealPlans = () => {
  const dispatch = useDispatch()
  const reduceMotion = useReducedMotion()

  const {
    packages = [],
    loading,
    error
  } = useSelector(state => state.package || {})

  const [selectedPlan, setSelectedPlan] = useState('trial')

  useEffect(() => {
    dispatch(fetchAllPackages())
  }, [dispatch])

  // Sirf active packages
  const activePackages = useMemo(
    () => packages.filter(pkg => pkg.isActive === true),
    [packages]
  )

  // Har tab me kitne plans hain (badge ke liye)
  const counts = useMemo(
    () =>
      activePackages.reduce((acc, pkg) => {
        acc[pkg.planType] = (acc[pkg.planType] || 0) + 1
        return acc
      }, {}),
    [activePackages]
  )

  const filteredPackages = useMemo(
    () =>
      activePackages
        .filter(pkg => pkg.planType === selectedPlan)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [activePackages, selectedPlan]
  )

  const isInitialLoading = loading && packages.length === 0
  const isError = !loading && error && packages.length === 0

  return (
    <section
      id='plans'
      className='bg-[#FFFDF8] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20'
    >
      <div className='mx-auto max-w-7xl'>
        {/* HEADING */}
        <div className='mx-auto mb-7 max-w-2xl text-center sm:mb-10'>
          <h2 className='text-[28px] font-extrabold leading-tight text-[#242424] sm:text-4xl lg:text-5xl'>
            Ghar jaisa khana, <span className='text-red-600'>roz</span>
          </h2>

          <p className='mt-3 text-sm leading-6 text-gray-500 sm:text-base sm:leading-7'>
            Apna plan chuno. Fresh meals har din aapke darwaze tak.
          </p>
        </div>

        {/* SEGMENTED TABS - mobile pe full width, thumb se easily tap hoga */}
        <div
          role='tablist'
          aria-label='Subscription plan type'
          className='mx-auto mb-8 grid max-w-md grid-cols-3 gap-1 rounded-2xl bg-gray-100 p-1 sm:mb-10'
        >
          {PLAN_TABS.map(({ key, label, icon: TabIcon }) => {
            const active = selectedPlan === key

            return (
              <button
                key={key}
                type='button'
                role='tab'
                aria-selected={active}
                onClick={() => setSelectedPlan(key)}
                className={`relative flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                  active ? 'text-white' : 'text-gray-600'
                }`}
              >
                {/* Sliding pill animation */}
                {active && (
                  <motion.span
                    layoutId='plan-tab-pill'
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 32 }
                    }
                    className='absolute inset-0 rounded-xl bg-red-600 shadow-md shadow-red-200'
                  />
                )}

                <span className='relative z-10 flex items-center gap-1.5'>
                  <TabIcon size={15} className='hidden min-[360px]:block' />
                  {label}
                  {counts[key] > 0 && (
                    <span
                      className={`rounded-full px-1.5 text-[11px] font-bold leading-5 ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-white text-gray-500'
                      }`}
                    >
                      {counts[key]}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* LOADING */}
        {isInitialLoading && (
          <div className='grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3'>
            <PlanSkeleton />
            <div className='hidden md:block'>
              <PlanSkeleton />
            </div>
            <div className='hidden xl:block'>
              <PlanSkeleton />
            </div>
          </div>
        )}

        {/* ERROR */}
        {isError && (
          <div className='mx-auto max-w-md rounded-3xl border border-red-100 bg-red-50 p-6 text-center'>
            <p className='font-semibold text-red-700'>
              Plans load nahi ho paye.
            </p>
            <p className='mt-1.5 text-sm text-gray-500'>
              Internet check karke dobara try karo.
            </p>
            <button
              type='button'
              onClick={() => dispatch(fetchAllPackages())}
              className='mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-red-600 px-6 text-sm font-semibold text-white hover:bg-red-700'
            >
              {loading && <LoaderCircle size={16} className='animate-spin' />}
              Try again
            </button>
          </div>
        )}

        {/* CARDS */}
        {!isInitialLoading && !isError && (
          <AnimatePresence mode='wait'>
            <motion.div
              key={selectedPlan}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {filteredPackages.length > 0 ? (
                <div className='grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3'>
                  {filteredPackages.map((plan, index) => (
                    <PlanCard
                      key={plan._id || plan.slug}
                      plan={plan}
                      index={index}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                </div>
              ) : (
                <div className='mx-auto max-w-md rounded-3xl border border-dashed border-gray-200 bg-white px-5 py-12 text-center'>
                  <Package size={36} className='mx-auto text-gray-300' />
                  <h3 className='mt-3 text-base font-bold text-gray-700'>
                    Abhi koi {selectedPlan} plan nahi hai
                  </h3>
                  <p className='mt-1.5 text-sm text-gray-500'>
                    Upar se dusra plan type select karo.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  )
}

export default MealPlans
