import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, User, UtensilsCrossed } from 'lucide-react'
import logo from '../assets/logo.png'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Packages', path: '/packages' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' }
]

const Navbar = () => {
  // Scroll hone par navbar ka shadow/blur change hoga
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-[0_8px_30px_rgba(220,38,38,0.12)] backdrop-blur-md'
          : 'bg-white'
      }`}
    >
      {/* Top food-colour strip */}
      <div className='h-1 w-full bg-gradient-to-r from-red-600 via-amber-400 to-red-600' />

      <nav className='mx-auto flex w-full items-center justify-between px-4 py-1.5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-14 xl:px-20'>
        {/* ===== LEFT: Logo ===== */}
        <Link to='/' className='flex shrink-0 items-center justify-self-start'>
          <img
            src={logo}
            alt='Food Logo'
            className='h-12 w-auto object-contain sm:h-14 lg:h-16'
          />
        </Link>

        {/* ===== CENTER: Menus (Desktop) ===== */}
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

        {/* ===== RIGHT: Login/Register + Book Now ===== */}
        <div className='flex items-center justify-self-end gap-2 sm:gap-3'>
          {/* Login / Register */}
          <Link
            to='/customer'
            className='flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#252525] transition-colors hover:bg-red-50 hover:text-red-600 sm:px-4 sm:text-sm'
          >
            <User size={17} />
            <span>
              Login<span className='hidden sm:inline'> / Register</span>
            </span>
          </Link>

          {/* Desktop: Book Now */}
          <Link
            to='/packages'
            className='group hidden items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/40 lg:flex'
          >
            <UtensilsCrossed
              size={17}
              className='transition-transform duration-300 group-hover:rotate-12'
            />
            Book Now
          </Link>

          {/* Mobile: Order Now */}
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
  )
}

export default Navbar
