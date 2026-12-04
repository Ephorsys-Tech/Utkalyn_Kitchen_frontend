import { useEffect, useRef } from 'react'
import { Leaf, Drumstick, Check, CalendarDays } from 'lucide-react'

const days = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

const todayName = days[new Date().getDay()]

// Component ke bahar define kiya, warna har render pe remount hota tha
const PlanButton = ({ value, label, Icon, plan, setPlan }) => {
  const active = plan === value

  return (
    <button
      type='button'
      onClick={() => setPlan(value)}
      aria-pressed={active}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 ${
        active
          ? 'border-red-200 bg-red-50 text-red-600'
          : 'border-transparent text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon size={19} />
      {label}
      {active && <Check size={16} className='ml-auto' />}
    </button>
  )
}

const MenuFilterSection = ({ plan, setPlan, selectedDay, setSelectedDay }) => {
  const dayScrollRef = useRef(null)

  // Day change hone pe selected chip ko center me scroll karo (mobile)
  useEffect(() => {
    const container = dayScrollRef.current
    const activeEl = container?.querySelector('[data-active="true"]')
    if (!container || !activeEl) return

    container.scrollTo({
      left:
        activeEl.offsetLeft -
        container.clientWidth / 2 +
        activeEl.clientWidth / 2,
      behavior: 'smooth'
    })
  }, [selectedDay])

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className='hidden lg:block'>
        <div className='sticky top-28 rounded-2xl border border-[#eee5da] bg-white p-5 shadow-sm'>
          <div className='mb-5'>
            <p className='text-xs font-bold uppercase tracking-wider text-red-600'>
              Customize
            </p>
            <h2 className='mt-1 text-lg font-extrabold text-[#242424]'>
              Explore Menu
            </h2>
          </div>

          <h3 className='mb-3 text-xs font-bold uppercase tracking-wider text-gray-400'>
            Food Preference
          </h3>

          <div className='space-y-1'>
            <PlanButton
              value='veg'
              label='Vegetarian'
              Icon={Leaf}
              plan={plan}
              setPlan={setPlan}
            />
            <PlanButton
              value='nonVeg'
              label='Non-Vegetarian'
              Icon={Drumstick}
              plan={plan}
              setPlan={setPlan}
            />
          </div>

          <div className='my-5 border-t border-gray-100' />

          <div className='mb-3 flex items-center gap-2'>
            <CalendarDays size={16} className='text-red-600' />
            <h3 className='text-xs font-bold uppercase tracking-wider text-gray-400'>
              Select a Day
            </h3>
          </div>

          <div className='space-y-1'>
            {days.map(day => {
              const active = selectedDay === day

              return (
                <button
                  type='button'
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 ${
                    active
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  <span className='flex items-center gap-2'>
                    {day}
                    {day === todayName && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-red-50 text-red-600'
                        }`}
                      >
                        Today
                      </span>
                    )}
                  </span>
                  {active && <Check size={16} />}
                </button>
              )
            })}
          </div>

          <div className='mt-5 rounded-xl bg-[#FAF7F0] p-3'>
            <p className='text-xs leading-5 text-gray-500'>
              Choose your preferred food type and day to explore the available
              meals.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile + Tablet: STICKY bar — scroll karte waqt bhi dikhega */}
      {/* top-16 = navbar height. Apna navbar height ho to ye value badal lena */}
      <div className='sticky top-16 z-30 -mx-4 min-w-0 border-b border-[#eee5da] bg-[#FAF7F0]/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 lg:hidden'>
        {/* Veg / Non-Veg segmented toggle */}
        <div
          role='group'
          aria-label='Food preference'
          className='grid grid-cols-2 gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-[#eee5da]'
        >
          {[
            { value: 'veg', label: 'Veg', Icon: Leaf },
            { value: 'nonVeg', label: 'Non-Veg', Icon: Drumstick }
          ].map(({ value, label, Icon }) => (
            <button
              type='button'
              key={value}
              onClick={() => setPlan(value)}
              aria-pressed={plan === value}
              className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-bold transition-all active:scale-95 ${
                plan === value
                  ? 'bg-red-600 text-white shadow'
                  : 'text-gray-600'
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>

        {/* Day chips — horizontal scroll, scrollbar hidden */}
        <div
          ref={dayScrollRef}
          className='relative -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8'
        >
          {days.map(day => {
            const active = selectedDay === day

            return (
              <button
                type='button'
                key={day}
                data-active={active}
                onClick={() => setSelectedDay(day)}
                aria-pressed={active}
                className={`relative min-h-[40px] shrink-0 cursor-pointer rounded-full border px-4 text-xs font-bold transition-all active:scale-95 ${
                  active
                    ? 'border-red-600 bg-red-600 text-white'
                    : 'border-gray-200 bg-white text-gray-600'
                }`}
              >
                {day.slice(0, 3)}
                {/* Aaj ke din pe chhota dot */}
                {day === todayName && (
                  <span
                    className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
                      active ? 'bg-white' : 'bg-red-500'
                    }`}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default MenuFilterSection
