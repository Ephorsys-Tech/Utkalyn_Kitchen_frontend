import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { House, Utensils, CalendarDays, Info, UserRound } from 'lucide-react'

const MobileBottomNav = () => {
  const { isAuthenticated } = useSelector(state => state.customerAuth)

  const profilePath = isAuthenticated ? '/customer/dashboard' : '/customer'

  const mobileLinks = [
    { name: 'Home', path: '/', icon: House },
    { name: 'Packages', path: '/packages', icon: CalendarDays },
    { name: 'Menu', path: '/menu', icon: Utensils, center: true },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Profile', path: profilePath, icon: UserRound }
  ]

  return (
    <div className='fixed bottom-0 left-0 z-50 w-full px-4 pb-4 lg:hidden'>
      <nav className='mx-auto max-w-[430px] rounded-[26px] border border-gray-100 bg-white px-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)]'>
        <div className='flex h-[70px] items-center justify-between'>
          {mobileLinks.map(link => {
            const Icon = link.icon

            if (link.center) {
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className='relative -mt-7 flex flex-1 flex-col items-center justify-center'
                >
                  {({ isActive }) => (
                    <>
                      <div className='relative flex h-[58px] w-[58px] items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_0_6px_rgba(220,38,38,0.08),0_0_24px_rgba(220,38,38,0.35)] transition-all duration-300 hover:scale-105'>
                        <div className='absolute inset-1 rounded-full border border-white/20' />

                        <Icon size={27} strokeWidth={2.2} />
                      </div>

                      <span
                        className={`mt-1 text-[10px] font-semibold ${
                          isActive ? 'text-red-600' : 'text-gray-500'
                        }`}
                      >
                        Menu
                      </span>
                    </>
                  )}
                </NavLink>
              )
            }

            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `flex flex-1 flex-col items-center justify-center gap-1.5 transition-colors duration-300 ${
                    isActive ? 'text-red-600' : 'text-gray-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={21} strokeWidth={isActive ? 2.3 : 1.7} />

                    <span className='text-[10px] font-medium'>{link.name}</span>
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default MobileBottomNav
