import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  RefreshCw,
  Utensils,
  Sun,
  Moon,
  Leaf,
  Drumstick,
  CalendarDays,
  SkipForward,
  AlertCircle
} from 'lucide-react'

import { fetchAdminTodayMeals } from '../../redux/features/adminTodayMeals/adminTodayMealsThunk'

const formatDate = dateString => {
  if (!dateString) return 'Today'

  const date = new Date(`${dateString}T00:00:00`)

  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

const formatNumber = value => Number(value || 0).toLocaleString('en-IN')

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg,
  iconColor
}) => (
  <div className='bg-white rounded-2xl border border-gray-100 p-5 shadow-sm'>
    <div className='flex items-center justify-between gap-3'>
      <div>
        <p className='text-sm text-gray-500 font-medium'>{title}</p>
        <h3 className='text-3xl font-bold text-[#242424] mt-2'>
          {formatNumber(value)}
        </h3>
        <p className='text-xs text-gray-400 mt-2'>{subtitle}</p>
      </div>

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}
      >
        <Icon size={23} className={iconColor} />
      </div>
    </div>
  </div>
)

const MealCard = ({ title, data, icon: Icon, accent, iconBg }) => {
  const total = data?.total || 0
  const veg = data?.veg || 0
  const nonVeg = data?.nonVeg || 0

  const vegPercentage = total > 0 ? (veg / total) * 100 : 0
  const nonVegPercentage = total > 0 ? (nonVeg / total) * 100 : 0

  return (
    <div className='bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden'>
      <div className='p-5 sm:p-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}
            >
              <Icon size={24} className={accent} />
            </div>

            <div>
              <h3 className='text-lg font-bold text-[#242424]'>{title}</h3>
              <p className='text-xs text-gray-500'>Today's preparation</p>
            </div>
          </div>

          <div className='text-right'>
            <p className='text-3xl font-bold text-[#242424]'>
              {formatNumber(total)}
            </p>
            <p className='text-xs text-gray-500'>Total Meals</p>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-3 mt-7'>
          <div className='rounded-xl bg-green-50 border border-green-100 p-4'>
            <div className='flex items-center gap-2'>
              <Leaf size={18} className='text-green-700' />
              <span className='text-sm font-medium text-green-800'>Veg</span>
            </div>

            <h4 className='text-2xl font-bold text-green-800 mt-3'>
              {formatNumber(veg)}
            </h4>
            <p className='text-xs text-green-700 mt-1'>Vegetarian meals</p>
          </div>

          <div className='rounded-xl bg-red-50 border border-red-100 p-4'>
            <div className='flex items-center gap-2'>
              <Drumstick size={18} className='text-red-700' />
              <span className='text-sm font-medium text-red-800'>Non-Veg</span>
            </div>

            <h4 className='text-2xl font-bold text-red-800 mt-3'>
              {formatNumber(nonVeg)}
            </h4>
            <p className='text-xs text-red-700 mt-1'>Non-vegetarian meals</p>
          </div>
        </div>

        <div className='mt-6'>
          <div className='flex justify-between text-xs text-gray-500 mb-2'>
            <span>Meal distribution</span>
            <span>{formatNumber(total)} meals</span>
          </div>

          <div className='w-full h-3 rounded-full bg-gray-100 overflow-hidden flex'>
            <div
              className='h-full bg-green-600 transition-all'
              style={{ width: `${vegPercentage}%` }}
            />
            <div
              className='h-full bg-red-600 transition-all'
              style={{ width: `${nonVegPercentage}%` }}
            />
          </div>

          <div className='flex flex-wrap gap-4 mt-3'>
            <span className='flex items-center gap-1.5 text-xs text-gray-500'>
              <span className='w-2 h-2 rounded-full bg-green-600' />
              Veg {vegPercentage.toFixed(1)}%
            </span>

            <span className='flex items-center gap-1.5 text-xs text-gray-500'>
              <span className='w-2 h-2 rounded-full bg-red-600' />
              Non-Veg {nonVegPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

const AdminTodayMeals = () => {
  const dispatch = useDispatch()

  const { meals, loading, error } = useSelector(state => state.adminTodayMeals)

  useEffect(() => {
    dispatch(fetchAdminTodayMeals())
  }, [dispatch])

  const handleRefresh = () => {
    dispatch(fetchAdminTodayMeals())
  }

  const isInitialLoading = loading && !meals.date

  return (
    <div className='min-h-screen bg-[#FAF7F0] p-4 sm:p-6 lg:p-8'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7'>
        <div>
          <div className='flex items-center gap-2'>
            <Utensils size={24} className='text-[#B91C1C]' />
            <h1 className='text-2xl sm:text-3xl font-bold text-[#242424]'>
              Today's Meals
            </h1>
          </div>

          <p className='text-sm text-gray-500 mt-2 flex items-center gap-2'>
            <CalendarDays size={15} />
            {formatDate(meals.date)}
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className='flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#B91C1C] text-white text-sm font-semibold hover:bg-red-800 disabled:opacity-60 transition'
        >
          <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
          Refresh Data
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className='mb-6 rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3'>
          <AlertCircle size={20} className='text-red-600 mt-0.5' />
          <div>
            <p className='text-sm font-semibold text-red-800'>
              Unable to load today's meals
            </p>
            <p className='text-sm text-red-700 mt-1'>{error}</p>
          </div>
        </div>
      )}

      {isInitialLoading ? (
        <div className='bg-white rounded-2xl border border-gray-100 p-12 text-center'>
          <RefreshCw
            size={30}
            className='animate-spin text-[#B91C1C] mx-auto'
          />
          <p className='text-sm text-gray-500 mt-4'>
            Loading today's meal preparation data...
          </p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7'>
            <SummaryCard
              title='Total Meals'
              value={meals.totalMeals}
              subtitle='Lunch + Dinner'
              icon={Utensils}
              iconBg='bg-red-50'
              iconColor='text-[#B91C1C]'
            />

            <SummaryCard
              title='Total Subscriptions'
              value={meals.totalSubscriptions}
              subtitle='Eligible active subscriptions'
              icon={CalendarDays}
              iconBg='bg-blue-50'
              iconColor='text-blue-700'
            />

            <SummaryCard
              title='Lunch Meals'
              value={meals.lunch.total}
              subtitle="Today's lunch preparation"
              icon={Sun}
              iconBg='bg-yellow-50'
              iconColor='text-yellow-700'
            />

            <SummaryCard
              title='Dinner Meals'
              value={meals.dinner.total}
              subtitle="Today's dinner preparation"
              icon={Moon}
              iconBg='bg-purple-50'
              iconColor='text-purple-700'
            />
          </div>

          {/* Meal Preparation Heading */}
          <div className='mb-5'>
            <h2 className='text-xl font-bold text-[#242424]'>
              Meal Preparation Breakdown
            </h2>
            <p className='text-sm text-gray-500 mt-1'>
              Prepare meals according to today's active subscriptions.
            </p>
          </div>

          {/* Lunch and Dinner */}
          <div className='grid grid-cols-1 xl:grid-cols-2 gap-5'>
            <MealCard
              title='Lunch Preparation'
              data={meals.lunch}
              icon={Sun}
              accent='text-yellow-700'
              iconBg='bg-yellow-50'
            />

            <MealCard
              title='Dinner Preparation'
              data={meals.dinner}
              icon={Moon}
              accent='text-purple-700'
              iconBg='bg-purple-50'
            />
          </div>

          {/* Skipped Subscriptions */}
          <div className='mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between gap-4'>
            <div className='flex items-center gap-3'>
              <div className='w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center'>
                <SkipForward size={21} className='text-orange-600' />
              </div>

              <div>
                <h3 className='font-semibold text-[#242424]'>
                  Skipped Subscriptions
                </h3>
                <p className='text-xs text-gray-500 mt-1'>
                  Subscriptions excluded from today's meal preparation
                </p>
              </div>
            </div>

            <span className='text-2xl font-bold text-orange-600'>
              {formatNumber(meals.skippedSubscriptions)}
            </span>
          </div>

          <p className='text-xs text-gray-400 mt-5 text-center'>
            Meal preparation counts are calculated from active subscriptions and
            today's skip records.
          </p>
        </>
      )}
    </div>
  )
}

export default AdminTodayMeals
