import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  LogOut,
  Pencil,
  Camera,
  LoaderCircle
} from 'lucide-react'

const ProfileSection = ({
  profile = {},
  subscription = {},
  formatDate,
  onLogout,
  onEdit,
  onImageSelect,
  imageUploading = false
}) => {
  const fileInputRef = useRef(null)
  const address = profile.address || {}
  const imageUrl =
    profile.profileImage?.url || profile.profileImage || profile.image || ''
  const profileDetails = [
    { icon: Mail, label: 'Email Address', value: profile.email },
    { icon: Phone, label: 'Phone Number', value: profile.phone },
    { icon: Phone, label: 'Alternate Phone', value: profile.altPhone },
    {
      icon: MapPin,
      label: 'Delivery Address',
      value: [
        address.houseNo,
        address.street,
        address.landmark,
        address.city,
        address.state,
        address.pincode
      ]
        .filter(Boolean)
        .join(', '),
      full: true
    }
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className='overflow-hidden rounded-2xl bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)]'
    >
      <div className='relative overflow-hidden bg-gradient-to-br from-red-600 via-red-700 to-red-900 px-4 py-5 sm:px-7 sm:py-6'>
        <div className='pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[28px] border-white/10' />
        <div className='relative flex items-center gap-3 sm:gap-5'>
          <div className='relative h-16 w-16 shrink-0 sm:h-20 sm:w-20'>
            <div className='h-full w-full overflow-hidden rounded-full border-[3px] border-white/80 bg-white shadow-lg'>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={profile.fullName || 'Customer'}
                  className='h-full w-full object-cover'
                />
              ) : (
                <div className='flex h-full w-full items-center justify-center text-red-700'>
                  <UserRound size={30} />
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type='file'
              accept='image/jpeg,image/png,image/webp'
              className='hidden'
              onChange={event => {
                const file = event.target.files?.[0]
                if (file) onImageSelect?.(file)
                event.target.value = ''
              }}
            />
            <button
              type='button'
              onClick={() => fileInputRef.current?.click()}
              disabled={imageUploading}
              aria-label='Change profile photo'
              className='absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-amber-300 text-red-900 shadow disabled:opacity-60'
            >
              {imageUploading ? (
                <LoaderCircle size={14} className='animate-spin' />
              ) : (
                <Camera size={14} />
              )}
            </button>
          </div>

          <div className='min-w-0 flex-1'>
            <div className='mb-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[9px] font-semibold text-amber-300 sm:text-xs'>
              <ShieldCheck size={12} />
              Verified Customer
            </div>
            <h2 className='truncate text-lg font-extrabold text-white sm:text-2xl'>
              {profile.fullName || 'Customer'}
            </h2>
            <p className='mt-0.5 text-[10px] text-red-100 sm:text-xs'>
              Member since {formatDate(subscription?.startDate)}
            </p>
          </div>

          <div className='flex shrink-0 flex-col items-center gap-2'>
            <span className='inline-flex items-center gap-2 rounded-full bg-amber-300 px-3 py-1.5 text-[10px] font-bold text-red-950 shadow-sm sm:text-xs'>
              <span className='h-1.5 w-1.5 rounded-full bg-red-800' />
              {subscription.status || profile.accountStatus || 'Active'}
            </span>
            <button
              type='button'
              onClick={onLogout}
              aria-label='Logout'
              className='flex items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-white hover:text-red-700 sm:hidden'
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className='p-4 sm:p-6'>
        <div className='mb-3 flex items-center justify-between gap-2'>
          <div>
            <h3 className='text-sm font-bold text-[#242424] sm:text-base'>
              Personal Information
            </h3>
            <p className='mt-0.5 text-[10px] text-gray-500 sm:text-xs'>
              Your registered contact and delivery details.
            </p>
          </div>
          <button
            type='button'
            onClick={onEdit}
            className='inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-[10px] font-bold text-red-700 transition hover:bg-red-100 sm:text-xs cursor-pointer'
          >
            <Pencil size={13} />
            Edit Profile
          </button>
        </div>
        <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3'>
          {profileDetails.map(({ icon: Icon, label, value, full }) => (
            <div
              key={label}
              className={`flex min-w-0 items-center gap-2.5 rounded-xl border border-gray-100 bg-[#FAF7F0]/70 px-3 py-2.5 sm:gap-3 sm:p-3 ${
                full ? 'sm:col-span-2' : ''
              }`}
            >
              <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700 sm:h-9 sm:w-9'>
                <Icon size={16} />
              </div>
              <div className='min-w-0'>
                <p className='text-[9px] font-medium text-gray-500 sm:text-[10px]'>
                  {label}
                </p>
                <p className='mt-0.5 wrap-break-word text-[11px] font-semibold leading-4 text-[#242424] sm:text-xs sm:leading-5'>
                  {value || 'Not provided'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

export default ProfileSection
