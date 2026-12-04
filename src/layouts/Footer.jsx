import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChefHat,
  Camera,
  Clock,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Send,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ThumbsUp,
  Truck
} from 'lucide-react'
import logo from '../assets/logo.png'

const footerLinks = {
  explore: [
    { name: 'Home', path: '/' },
    { name: 'Our Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' }
  ],
  plans: [
    { name: 'Daily Meals', path: '/packages' },
    { name: 'Weekly Plans', path: '/packages' },
    { name: 'Monthly Plans', path: '/packages' },
    { name: 'All Plans', path: '/packages' }
  ]
}

// TODO: apne real social links yaha daal dena
const socials = [
  { name: 'Instagram', icon: Camera, href: '#' },
  { name: 'Facebook', icon: ThumbsUp, href: '#' },
  { name: 'WhatsApp', icon: MessageCircle, href: '#' },
  { name: 'YouTube', icon: Play, href: '#' },
  { name: 'Share', icon: Share2, href: '#' }
]

const perks = [
  { icon: Leaf, title: 'Fresh Ingredients', text: 'Sourced every morning' },
  { icon: ChefHat, title: 'Chef Prepared', text: 'Cooked with care' },
  { icon: ShieldCheck, title: 'Hygienic Kitchen', text: 'Clean and certified' },
  { icon: Truck, title: 'On-time Delivery', text: 'Hot at your door' }
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const FooterColumn = ({ title, links }) => (
  <motion.div variants={fadeUp} className='lg:col-span-2'>
    <h3 className='text-base font-bold text-white'>{title}</h3>
    <span className='mt-2 block h-[3px] w-8 rounded-full bg-amber-400' />
    <ul className='mt-6 flex flex-col gap-3.5'>
      {links.map(link => (
        <li key={link.name}>
          <Link
            to={link.path}
            className='group flex w-fit items-center gap-2 text-sm text-red-100 transition-all duration-300 hover:translate-x-1 hover:text-white'
          >
            <span className='h-1.5 w-1.5 rounded-full bg-amber-400/70 transition-colors group-hover:bg-amber-300' />
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  </motion.div>
)

const Footer = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = e => {
    e.preventDefault()
    if (!email.trim()) return
    // TODO: yaha newsletter API call lagana
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className='bg-[#FAF7F0] px-4 pb-27 sm:pb-0 pt-0 sm:px-8 lg:px-14 xl:px-20'>
      <div className='relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-red-600 via-red-700 to-red-900'>
        {/* Decorative rings */}
        <div className='pointer-events-none absolute -right-36 -top-52 -z-10 h-[500px] w-[500px] rounded-full border-[75px] border-white/10' />
        <div className='pointer-events-none absolute -bottom-64 left-[18%] -z-10 h-[420px] w-[420px] rounded-full border-[55px] border-white/10' />

        {/* ===== CTA Banner ===== */}
        <div className='relative z-10 flex flex-col items-start justify-between gap-6 border-b border-white/15 px-6 py-10 sm:px-10 md:flex-row md:items-center lg:px-12 xl:px-16'>
          <div>
            <h2 className='text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl'>
              Hungry? Your next meal
              <br className='hidden sm:block' /> is just a tap away.
            </h2>
            <p className='mt-3 max-w-md text-sm leading-6 text-red-100'>
              Fresh, home-style food delivered on time. Order today or pick a
              plan that fits your week.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-3'>
            <Link
              to='/menu'
              className='group inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-red-900 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300'
            >
              <ShoppingBag size={18} />
              Order Now
            </Link>
            <Link
              to='/packages'
              className='group inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-red-700'
            >
              View Plans
              <ArrowUpRight
                size={16}
                className='transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
              />
            </Link>
          </div>
        </div>

        {/* ===== Perks strip ===== */}
        <div className='relative z-10 grid grid-cols-2 gap-6 border-b border-white/15 px-6 py-8 sm:px-10 lg:grid-cols-4 lg:px-12 xl:px-16'>
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className='flex items-center gap-3'>
              <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-amber-300 ring-1 ring-white/20'>
                <Icon size={20} />
              </div>
              <div>
                <p className='text-sm font-bold text-white'>{title}</p>
                <p className='text-xs text-red-100'>{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ===== Main columns ===== */}
        <motion.div
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } }
          }}
          className='relative z-10 grid grid-cols-2 gap-x-8 gap-y-12 px-6 pb-12 pt-14 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12 xl:px-16'
        >
          {/* Brand + Newsletter */}
          <motion.div variants={fadeUp} className='col-span-2 lg:col-span-4'>
            <Link to='/' className='group inline-flex items-center gap-3'>
              <div className='flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5 shadow-lg transition-transform duration-300 group-hover:-rotate-6'>
                <img
                  src={logo}
                  alt='Fresh Meals logo'
                  className='h-full w-full object-contain'
                />
              </div>
              <span className='text-2xl font-extrabold tracking-tight text-white'>
                Fresh Meals<span className='text-amber-300'>.</span>
              </span>
            </Link>

            <p className='mt-5 max-w-sm text-sm leading-7 text-red-100'>
              Freshly prepared meals, made with care and delivered with love.
              Good food for your everyday life.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className='mt-7 max-w-sm'>
              <label
                htmlFor='footer-email'
                className='text-sm font-semibold text-white'
              >
                Get offers and new menu updates
              </label>
              <div className='mt-3 flex items-center rounded-full bg-white p-1.5 shadow-lg shadow-black/10 focus-within:ring-2 focus-within:ring-amber-300'>
                <input
                  id='footer-email'
                  type='email'
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value)
                    setSubscribed(false)
                  }}
                  placeholder='Enter your email'
                  className='min-w-0 flex-1 bg-transparent px-4 text-sm text-[#252525] outline-none placeholder:text-gray-400'
                />
                <button
                  type='submit'
                  aria-label='Subscribe'
                  className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white transition-all duration-300 hover:bg-red-700 active:scale-95'
                >
                  <Send size={16} />
                </button>
              </div>
              {subscribed && (
                <p className='mt-2 text-xs font-medium text-amber-200'>
                  Thanks for subscribing!
                </p>
              )}
            </form>
          </motion.div>

          <FooterColumn title='Explore' links={footerLinks.explore} />
          <FooterColumn title='Our Plans' links={footerLinks.plans} />

          {/* Contact */}
          <motion.div
            variants={fadeUp}
            className='col-span-2 sm:col-span-1 lg:col-span-4'
          >
            <h3 className='text-base font-bold text-white'>Get in Touch</h3>
            <span className='mt-2 block h-[3px] w-8 rounded-full bg-amber-400' />

            {/* TODO: real address / phone / email / timing daal dena */}
            <ul className='mt-6 flex flex-col gap-4 text-sm text-red-100'>
              <li className='flex items-start gap-3'>
                <MapPin size={18} className='mt-0.5 shrink-0 text-amber-300' />
                <span>Your kitchen address, City, State - PIN</span>
              </li>
              <li>
                <a
                  href='tel:+910000000000'
                  className='flex items-start gap-3 transition-colors hover:text-white'
                >
                  <Phone size={18} className='mt-0.5 shrink-0 text-amber-300' />
                  <span>+91 00000 00000</span>
                </a>
              </li>
              <li>
                <a
                  href='mailto:hello@freshmeals.com'
                  className='flex items-start gap-3 transition-colors hover:text-white'
                >
                  <Mail size={18} className='mt-0.5 shrink-0 text-amber-300' />
                  <span>hello@freshmeals.com</span>
                </a>
              </li>
              <li className='flex items-start gap-3'>
                <Clock size={18} className='mt-0.5 shrink-0 text-amber-300' />
                <span>Open daily, 8:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* ===== Bottom bar ===== */}
        <div className='relative z-10 border-t border-white/15 bg-black/10 px-6 py-5 sm:px-10 lg:px-12 xl:px-16'>
          <div className='flex flex-col items-center justify-between gap-4 sm:flex-row'>
            <p className='text-xs font-medium text-red-100'>
              © {new Date().getFullYear()} Fresh Meals. All rights reserved.
            </p>

            <div className='flex items-center gap-2'>
              {socials.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target='_blank'
                  rel='noreferrer'
                  className='flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-red-900'
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <Link
              to='/contact'
              className='text-xs font-bold text-white transition-colors hover:text-amber-300'
            >
              Need Help?
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
