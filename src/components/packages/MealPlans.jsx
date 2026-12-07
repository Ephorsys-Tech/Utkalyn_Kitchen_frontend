import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Clock3,
  CalendarDays,
  CalendarCheck,
  Sun,
  Moon,
  Utensils,
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  PackageOpen
} from 'lucide-react'

import { fetchAllPackages } from '../../redux/features/package/packageThunk'

const TABS = [
  {
    id: 'trial',
    label: 'Trial',
    icon: Clock3
  },
  {
    id: 'weekly',
    label: 'Weekly',
    icon: CalendarDays
  },
  {
    id: 'monthly',
    label: 'Monthly',
    icon: CalendarCheck
  }
]

const MealPlans = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { packages = [], loading, error } = useSelector(state => state.package)

  const [activeTab, setActiveTab] = useState('trial')
  const [expandedCards, setExpandedCards] = useState([])

  // Fetch packages
  useEffect(() => {
    dispatch(fetchAllPackages({ isActive: true }))
  }, [dispatch])

  // Filter active packages by plan type
  const filteredPackages = useMemo(() => {
    return packages
      .filter(item => item.isActive !== false && item.planType === activeTab)
      .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
  }, [packages, activeTab])

  // Currency formatter
  const formatPrice = price => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price || 0)
  }

  // Meal preference label
  const getMealLabel = preference => {
    const labels = {
      both: 'Lunch + Dinner',
      lunch: 'Lunch Only',
      dinner: 'Dinner Only'
    }

    return labels[preference] || 'Meal Subscription'
  }

  // Meal preference icon
  const getMealIcon = preference => {
    if (preference === 'lunch') return Sun
    if (preference === 'dinner') return Moon
    return Utensils
  }

  // Calculate per-day price
  const getDailyPrice = (price, duration) => {
    if (!duration) return 0
    return Math.round(price / duration)
  }

  // Expand / collapse features
  const toggleFeatures = id => {
    setExpandedCards(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    )
  }

  // Navigate to package details
  const handleChoosePlan = item => {
    if (!item?.slug) return

    navigate(`/packages/${item.slug}`)
  }

  return (
    <section
      id='meal-plans'
      className='bg-[#FFFCF8] px-4 py-12 sm:px-8 sm:py-16 lg:px-14 xl:px-20'
    >
      <div className='mx-auto max-w-[1240px]'>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='mx-auto mb-8 max-w-2xl text-center'
        >
          <span className='text-xs font-bold uppercase tracking-[0.18em] text-red-600'>
            Our Subscription Plans
          </span>

          <h2 className='mt-3 text-3xl font-extrabold text-[#242424] sm:text-4xl lg:text-5xl'>
            Choose Your Perfect
            <span className='text-red-600'> Meal Plan</span>
          </h2>

          <p className='mt-4 text-sm leading-7 text-gray-500 sm:text-base'>
            Enjoy freshly prepared meals every day. Select a subscription that
            fits your routine, taste and lifestyle.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className='mb-10 flex justify-center'>
          <div className='inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-gray-100 p-1.5'>
            {TABS.map(tab => {
              const Icon = tab.icon
              const count = packages.filter(
                item => item.planType === tab.id && item.isActive !== false
              ).length

              const active = activeTab === tab.id

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setExpandedCards([])
                  }}
                  className={`flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all sm:min-w-[140px] sm:px-6 cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-white hover:text-red-600'
                  }`}
                >
                  <Icon size={16} />

                  {tab.label}

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Loading State */}
        {loading && packages.length === 0 ? (
          <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
            {[1, 2, 3].map(item => (
              <div
                key={item}
                className='overflow-hidden rounded-3xl border border-gray-100 bg-white p-6'
              >
                <div className='h-10 w-28 animate-pulse rounded-full bg-gray-100' />
                <div className='mt-7 h-6 w-2/3 animate-pulse rounded bg-gray-100' />
                <div className='mt-4 h-4 w-full animate-pulse rounded bg-gray-100' />
                <div className='mt-2 h-4 w-4/5 animate-pulse rounded bg-gray-100' />
                <div className='mt-7 h-20 animate-pulse rounded-2xl bg-[#FAF7F0]' />
                <div className='mt-7 h-12 animate-pulse rounded-xl bg-gray-100' />
              </div>
            ))}
          </div>
        ) : error && packages.length === 0 ? (
          /* Error State */
          <div className='rounded-3xl border border-red-100 bg-white px-5 py-14 text-center'>
            <RefreshCw size={34} className='mx-auto text-red-400' />

            <h3 className='mt-4 text-lg font-bold text-[#242424]'>
              Unable to load packages
            </h3>

            <p className='mt-2 text-sm text-gray-500'>{error}</p>

            <button
              onClick={() => dispatch(fetchAllPackages({ isActive: true }))}
              className='mt-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700'
            >
              <RefreshCw size={15} />
              Try Again
            </button>
          </div>
        ) : filteredPackages.length === 0 ? (
          /* Empty State */
          <div className='rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center'>
            <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500'>
              <PackageOpen size={30} />
            </div>

            <h3 className='mt-5 text-xl font-extrabold text-[#242424]'>
              No {activeTab} plans available
            </h3>

            <p className='mt-2 text-sm text-gray-500'>
              We're currently updating our subscription options. Please check
              back soon.
            </p>
          </div>
        ) : (
          /* Package Cards */
          <div className='grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3'>
            {filteredPackages.map((item, index) => {
              const expanded = expandedCards.includes(item._id)
              const Icon = getMealIcon(item.mealPreference)

              const features = [
                ...(item.features || []),
                'Veg or Non-Veg Preference'
              ]

              const visibleFeatures = expanded ? features : features.slice(0, 3)

              return (
                <motion.article
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08
                  }}
                  className='flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6'
                >
                  {/* Package Labels */}
                  <div className='flex flex-wrap items-center gap-2'>
                    <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                      {activeTab === 'trial' ? (
                        <Clock3 size={19} />
                      ) : activeTab === 'weekly' ? (
                        <CalendarDays size={19} />
                      ) : (
                        <CalendarCheck size={19} />
                      )}
                    </div>

                    <span className='rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600'>
                      <Icon size={12} className='mr-1 inline' />
                      {getMealLabel(item.mealPreference)}
                    </span>
                  </div>

                  {/* Package Name */}
                  <h3 className='mt-5 text-xl font-extrabold text-[#242424]'>
                    {item.name}
                  </h3>

                  <p className='mt-2 min-h-[48px] text-sm leading-6 text-gray-500'>
                    {item.description ||
                      `Enjoy freshly prepared daily ${getMealLabel(
                        item.mealPreference
                      ).toLowerCase()} with your preferred food choice.`}
                  </p>

                  {/* Pricing */}
                  <div className='mt-5 flex items-center justify-between gap-2 rounded-2xl bg-[#FFF9ED] p-4'>
                    <div>
                      <h4 className='text-2xl font-extrabold text-[#242424] sm:text-3xl'>
                        {formatPrice(item.price)}
                      </h4>

                      <p className='mt-1 text-xs font-medium text-gray-500'>
                        for {item.durationDays} days
                      </p>
                    </div>

                    <span className='shrink-0 rounded-full border border-red-100 bg-white px-3 py-2 text-[11px] font-bold text-red-600'>
                      ≈{' '}
                      {formatPrice(
                        getDailyPrice(item.price, item.durationDays)
                      )}
                      /day
                    </span>
                  </div>

                  {/* Features */}
                  <div className='mt-5 flex-1'>
                    <div className='space-y-3'>
                      {visibleFeatures.map((feature, featureIndex) => (
                        <div
                          key={`${item._id}-${featureIndex}`}
                          className='flex items-start gap-2.5'
                        >
                          <span className='mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600'>
                            <Check size={11} strokeWidth={3} />
                          </span>

                          <p className='text-sm leading-5 text-gray-600'>
                            {feature}
                          </p>
                        </div>
                      ))}
                    </div>

                    {features.length > 3 && (
                      <button
                        onClick={() => toggleFeatures(item._id)}
                        className='mt-5 inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-700'
                      >
                        {expanded ? 'Show less' : 'Show more'}

                        {expanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Duration and CTA */}
                  <div className='mt-6 border-t border-gray-100 pt-5'>
                    <div className='mb-4 flex items-center justify-between text-xs text-gray-500'>
                      <span className='flex items-center gap-1.5'>
                        <CalendarDays size={14} />
                        {item.durationDays} Days Service
                      </span>

                      <span className='font-semibold capitalize'>
                        {item.planType} Plan
                      </span>
                    </div>

                    <button
                      onClick={() => handleChoosePlan(item)}
                      className='flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 text-sm font-bold cursor-pointer text-white transition-all duration-300 hover:bg-green-700 hover:shadow-lg'
                    >
                      Choose this plan
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </div>
        )}

        {/* Bottom Note */}
        <div className='mt-10 text-center'>
          <p className='text-xs leading-6 text-gray-400 sm:text-sm'>
            All meals are freshly prepared. Choose your preferred food type
            after selecting a subscription package.
          </p>
        </div>
      </div>
    </section>
  )
}

export default MealPlans
