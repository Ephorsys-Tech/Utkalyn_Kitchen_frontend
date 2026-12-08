import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
} from 'lucide-react'
import logo from '../assets/logo.png'
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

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
const socialLinks = [
  {
    label: 'Facebook',
    icon: FaFacebookF,
    url: 'https://www.facebook.com/ephorx',
    hover: 'bg-[#1877F2] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-red-900',
  },
  {
    label: 'Instagram',
    icon: FaInstagram,
    url: 'https://www.instagram.com/ephorxofficial?utm_source=qr&gwpx=eWRuY2N6MDRheDZ5',
    hover: 'bg-gradient-to-tr from-[#FEDA75] via-[#FA7E2E] via-[#D62976] to-[#962FBF]  transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-red-900',
  },
  
  {
    label: 'X',
    icon: FaXTwitter,
    url: 'https://x.com/ephorxltd',
    hover: 'bg-black transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-red-900',
  },
  {
    label: 'YouTube',
    icon: FaYoutube,
    url: 'https://www.youtube.com/@Ephorxlimited',
    hover: 'bg-[#FF0000] transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-red-900',
  },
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
              <div className='flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:-rotate-6'>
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

          <div className="mb-3 flex items-center gap-3">
           

            <div className="flex gap-2">
              {socialLinks.map(({ label, icon: Icon, url, hover }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-slate-200 transition-all duration-300 ${hover} hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex  gap-3">
  <Link
    to="/privacy-policy"
    className="text-sm text-gray-200 transition hover:text-yellow-500"
  >
    Privacy Policy
  </Link>

  <Link
    to="/terms-and-conditions"
    className="text-sm text-gray-200 transition hover:text-yellow-500"
  >
    Terms & Conditions
  </Link>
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
