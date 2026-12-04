
import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import {
  ShoppingBag,
  User,
  UtensilsCrossed,
  LogOut
} from 'lucide-react'

import logo from '../assets/logo.png'
import CustomerLogoutModal from '../Customer/components/Modal/CustomerLogoutModal'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Packages', path: '/packages' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' }
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const { isAuthenticated, customer } = useSelector(
    state => state.customerAuth
  )

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, {
      passive: true
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleCloseLogoutModal = () => {
    setShowLogoutModal(false)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 shadow-[0_8px_30px_rgba(220,38,38,0.12)] backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        {/* Top Food Colour Strip */}
        <div className='h-1 w-full bg-gradient-to-r from-red-600 via-amber-400 to-red-600' />

        <nav className='mx-auto flex w-full items-center justify-between px-4 py-1.5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14 xl:px-20'>

          {/* LEFT: Logo */}
          <Link
            to='/'
            className='flex shrink-0 items-center justify-self-start'
          >
            <img
              src={logo}
              alt='Utkalyn Kitchen'
              className='h-12 w-auto object-contain sm:h-14 lg:h-16'
            />
          </Link>

          {/* CENTER: Desktop Navigation */}
          <div className='hidden items-center gap-1 rounded-full bg-red-50 p-1.5 ring-1 ring-red-100 lg:flex'>
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                      : 'text-[#252525] hover:bg-white hover:text-red-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* RIGHT: Desktop Customer Actions + Mobile Order Now */}
          <div className='flex items-center justify-self-end gap-2 sm:gap-3'>

            {/* Desktop Login / Profile / Logout */}
            <div className='hidden items-center gap-2 sm:gap-3 lg:flex'>

              {isAuthenticated ? (
                <>
                  <Link
                    to='/customer/dashboard'
                    className='flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[#252525] transition hover:bg-red-50 hover:text-red-600'
                  >
                    <User size={17} />

                    {customer?.fullName
                      ? customer.fullName.split(' ')[0]
                      : 'Profile'}
                  </Link>

                  <button
                    type='button'
                    onClick={() => setShowLogoutModal(true)}
                    className='flex cursor-pointer items-center gap-1.5 rounded-full border border-red-100 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50'
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to='/customer'
                  className='flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-[#252525] transition hover:bg-red-50 hover:text-red-600'
                >
                  <User size={17} />
                  Login / Register
                </Link>
              )}

              {/* Desktop Book Now */}
              <Link
                to='/packages'
                className='group flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40'
              >
                <UtensilsCrossed
                  size={17}
                  className='transition-transform duration-300 group-hover:rotate-12'
                />
                Book Now
              </Link>
            </div>

            {/* Mobile Order Now Only */}
            <Link
              to='/menu'
              className='flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-red-600/30 transition-transform active:scale-95 sm:text-sm lg:hidden'
            >
              <ShoppingBag size={16} />
              Order Now
            </Link>
          </div>
        </nav>
      </header>

      {/* Customer Logout Modal */}
      <CustomerLogoutModal
        isOpen={showLogoutModal}
        onClose={handleCloseLogoutModal}
      />
    </>
  )
}

export default Navbar
