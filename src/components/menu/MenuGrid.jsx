import { motion } from 'framer-motion'
import {
  Sun,
  Moon,
  Utensils,
  SearchX,
  RefreshCw,
  Clock3,
  X
} from 'lucide-react'

const meals = [
  {
    id: 'lunch',
    name: 'Lunch',
    subtitle: 'Freshly prepared afternoon meals',
    time: 'Afternoon',
    icon: Sun
  },
  {
    id: 'dinner',
    name: 'Dinner',
    subtitle: 'A delicious way to end your day',
    time: 'Evening',
    icon: Moon
  }
]

const MenuGrid = ({
  plan,
  selectedDay,
  search,
  setSearch,
  currentPlan,
  loading,
  error,
  onRetry
}) => {
  const searchTerm = search.trim().toLowerCase()
  const isVeg = plan === 'veg'

  const getFilteredItems = mealId => {
    const items = currentPlan?.meals?.[mealId] || []

    return items.filter(item => {
      const searchableText = `${item.name || ''} ${
        item.description || ''
      }`.toLowerCase()

      return item.isAvailable !== false && searchableText.includes(searchTerm)
    })
  }

  if (loading) {
    return (
      <div className='min-w-0'>
        <div className='mb-6'>
          <div className='h-8 w-52 animate-pulse rounded-lg bg-gray-200' />
          <div className='mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-gray-200' />
        </div>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6'>
          {[1, 2, 3, 4].map(item => (
            <div
              key={item}
              className='flex overflow-hidden rounded-2xl bg-white sm:block'
            >
              {/* Skeleton bhi card layout jaisa: mobile pe horizontal */}
              <div className='min-h-[7rem] w-28 shrink-0 animate-pulse bg-gray-200 sm:aspect-[16/10] sm:w-full' />
              <div className='flex-1 space-y-3 p-4 sm:p-5'>
                <div className='h-5 w-2/3 animate-pulse rounded bg-gray-200' />
                <div className='h-4 w-full animate-pulse rounded bg-gray-100' />
                <div className='h-4 w-4/5 animate-pulse rounded bg-gray-100' />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='rounded-2xl border border-red-100 bg-white px-5 py-14 text-center'>
        <Utensils size={34} className='mx-auto text-red-400' />
        <h3 className='mt-4 text-lg font-bold text-[#242424]'>
          Menu temporarily unavailable
        </h3>
        <p className='mx-auto mt-2 max-w-md text-sm text-gray-500'>{error}</p>
        {/* Reload ki jagah sirf refetch */}
        <button
          type='button'
          onClick={onRetry}
          className='mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-red-600 px-6 text-sm font-semibold text-white transition-all hover:bg-red-700 active:scale-95'
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      </div>
    )
  }

  const hasAnyItems = meals.some(meal => getFilteredItems(meal.id).length > 0)

  return (
    <div className='min-w-0 w-full'>
      {/* Heading */}
      <div className='mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-7'>
        <div>
          <p className='mb-2 text-xs font-bold uppercase tracking-[0.16em] text-red-600'>
            This week's selection
          </p>

          <h2 className='text-2xl font-extrabold text-[#242424] sm:text-4xl'>
            {selectedDay}'s Menu
          </h2>

          <p className='mt-2 text-sm text-gray-500'>
            Explore our freshly prepared{' '}
            {isVeg ? 'vegetarian' : 'non-vegetarian'} meals.
          </p>
        </div>

        <span className='rounded-full border border-red-100 bg-white px-4 py-2 text-xs font-bold capitalize text-red-600'>
          {isVeg ? '🌿 Veg Menu' : '🍗 Non-Veg Menu'}
        </span>
      </div>

      {/* Active search chip — user ko dikhe ki filter laga hai, ek tap me hata sake */}
      {searchTerm && (
        <button
          type='button'
          onClick={() => setSearch('')}
          className='mb-5 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-red-100 bg-white px-4 text-xs font-semibold text-gray-700 transition-all hover:bg-red-50 active:scale-95'
        >
          Searching:{' '}
          <span className='font-bold text-red-600'>"{search.trim()}"</span>
          <X size={14} className='text-gray-400' />
        </button>
      )}

      {!currentPlan ? (
        <EmptyState
          title='Menu coming soon!'
          description={`Our ${
            isVeg ? 'vegetarian' : 'non-vegetarian'
          } menu for ${selectedDay} has not been published yet. Please check another day.`}
        />
      ) : !hasAnyItems ? (
        <EmptyState
          title={searchTerm ? 'No dishes found' : 'No meals available'}
          description={
            searchTerm
              ? 'Try searching with another dish name or keyword.'
              : 'There are currently no available dishes for this day.'
          }
          icon={SearchX}
          actionLabel={searchTerm ? 'Clear search' : undefined}
          onAction={searchTerm ? () => setSearch('') : undefined}
        />
      ) : (
        <div className='space-y-9 sm:space-y-10'>
          {meals.map((meal, mealIndex) => {
            const items = getFilteredItems(meal.id)
            const Icon = meal.icon

            if (!items.length) return null

            return (
              <section key={meal.id}>
                {/* Meal Section Heading */}
                <div className='mb-4 flex items-center justify-between gap-3 sm:mb-5'>
                  <div className='flex items-center gap-3'>
                    <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600'>
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className='text-lg font-extrabold text-[#242424] sm:text-xl'>
                        {meal.name}
                      </h3>
                      <p className='mt-0.5 text-xs text-gray-500 sm:text-sm'>
                        {meal.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className='shrink-0 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 ring-1 ring-gray-100'>
                    {items.length} {items.length === 1 ? 'Dish' : 'Dishes'}
                  </span>
                </div>

                {/* Food Cards */}
                <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3'>
                  {items.map((dish, index) => (
                    <motion.article
                      key={dish._id || `${meal.id}-${dish.name}-${index}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(index * 0.06, 0.3) + mealIndex * 0.05
                      }}
                      // Mobile: horizontal card (image left, text right). sm+: vertical card
                      className='group flex cursor-pointer overflow-hidden rounded-2xl border border-[#eee5da] bg-white shadow-sm transition-all duration-300 active:scale-[0.99] hover:-translate-y-1 hover:shadow-lg sm:flex-col'
                    >
                      <div className='relative min-h-[7.5rem] w-28 shrink-0 overflow-hidden bg-[#f3eee6] sm:aspect-[16/10] sm:min-h-0 sm:w-full'>
                        {dish.image?.url ? (
                          <img
                            src={dish.image.url}
                            alt={dish.name}
                            loading='lazy'
                            className='absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                          />
                        ) : (
                          <div className='absolute inset-0 flex items-center justify-center text-gray-400'>
                            <Utensils size={30} />
                          </div>
                        )}

                        {/* Fix: non-veg ke liye red, veg ke liye green */}
                        <span
                          className={`absolute left-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-bold shadow-sm sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[11px] ${
                            isVeg ? 'text-green-700' : 'text-red-700'
                          }`}
                        >
                          {isVeg ? 'VEG' : 'NON-VEG'}
                        </span>
                      </div>

                      <div className='flex min-w-0 flex-1 flex-col p-3.5 sm:p-5'>
                        <h4 className='text-[15px] font-extrabold leading-snug text-[#242424] sm:text-base'>
                          {dish.name}
                        </h4>

                        {dish.description && (
                          <p className='mt-1.5 line-clamp-2 text-[13px] leading-5 text-gray-500 sm:mt-2 sm:line-clamp-3 sm:text-sm sm:leading-6'>
                            {dish.description}
                          </p>
                        )}

                        <div className='mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-gray-400 sm:mt-4 sm:border-t sm:border-gray-100'>
                          <Clock3 size={14} />
                          <span>{meal.time}</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

const EmptyState = ({
  title,
  description,
  icon: Icon = Utensils,
  actionLabel,
  onAction
}) => (
  <div className='rounded-2xl border border-red-100 bg-white px-5 py-14 text-center'>
    <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-400'>
      <Icon size={27} />
    </div>

    <h3 className='mt-4 text-lg font-bold text-[#242424]'>{title}</h3>

    <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500'>
      {description}
    </p>

    {actionLabel && (
      <button
        type='button'
        onClick={onAction}
        className='mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-red-600 px-6 text-sm font-semibold text-white transition-all hover:bg-red-700 active:scale-95'
      >
        {actionLabel}
      </button>
    )}
  </div>
)

export default MenuGrid
