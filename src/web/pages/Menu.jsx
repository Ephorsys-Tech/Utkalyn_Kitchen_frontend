import { useCallback, useEffect, useMemo, useState } from 'react'
import MenuFilterSection from '../../components/menu/MenuFilterSection'
import MenuGrid from '../../components/menu/MenuGrid'
import SEO from '../../components/SEO'
import api from '../../redux/services/api'

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const Menu = () => {
  const [search, setSearch] = useState('')
  const [plan, setPlan] = useState('veg')
  // Aaj ka din default select hoga
  const [selectedDay, setSelectedDay] = useState(DAY_NAMES[new Date().getDay()])

  const [mealPlans, setMealPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // useCallback taaki "Try Again" button ye same function reuse kare (reload nahi)
  const fetchMenu = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/meal-plans', {
        params: { status: 'published' }
      })

      const data = response.data?.data
      setMealPlans(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load the menu. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMenu()
  }, [fetchMenu])

  const currentPlan = useMemo(
    () =>
      mealPlans.find(
        item =>
          item.foodPreference === plan &&
          item.dayOfWeek === selectedDay &&
          item.status === 'published'
      ),
    [mealPlans, plan, selectedDay]
  )

  return (
    <>
      <SEO
        title='Weekly Food Menu | Utkalyn Kitchen'
        description='Explore the weekly vegetarian and non-vegetarian lunch and dinner menu at Utkalyn Kitchen. Discover freshly prepared meals for every day.'
      />


      <section
        id='complete-menu'
        className='min-h-[600px] scroll-mt-0 bg-[#FAF7F0] px-4 py-6 sm:px-8 sm:py-12 lg:px-14 xl:px-20'
      >
        <div className='mx-auto max-w-[1440px]'>
          {/* Mobile pe flex-col (sticky filter ke liye zaroori), desktop pe grid */}
          <div className='flex min-w-0 flex-col gap-5 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10'>
            <MenuFilterSection
              plan={plan}
              setPlan={setPlan}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
            />

            <MenuGrid
              plan={plan}
              selectedDay={selectedDay}
              search={search}
              setSearch={setSearch}
              currentPlan={currentPlan}
              loading={loading}
              error={error}
              onRetry={fetchMenu}
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Menu