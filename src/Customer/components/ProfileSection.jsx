import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  LogOut,
  Pencil,
  Camera,
  LoaderCircle,
  BadgeCheck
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

  const imageUrl =
    profile.profileImage?.url || profile.profileImage || profile.image || ''

  // PERSONAL INFORMATION

  const profileDetails = [
    {
      icon: Mail,
      label: 'Email Address',
      value: profile.email
    },
    {
      icon: Phone,
      label: 'Phone Number',
      value: profile.phone
    },
    {
      icon: Phone,
      label: 'Alternate Phone',
      value: profile.altPhone
    }
  ]

  // IMAGE CHANGE

  const handleImageChange = event => {
    const file = event.target.files?.[0]

    if (file) {
      onImageSelect?.(file)
    }

    event.target.value = ''
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className='overflow-hidden rounded-2xl bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)]'
    >
      {/* PROFILE HEADER */}

      {/* PROFILE HEADER */}

      <div className='relative overflow-hidden bg-linear-to-br from-red-600 via-red-700 to-red-900 px-4 py-5 sm:px-7 sm:py-6'>
        {/* BACKGROUND DECORATION */}

        <div className='pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[28px] border-white/10' />

        <div className='relative flex flex-col gap-4'>
          {/* TOP ROW */}

          <div className='flex items-center gap-3 sm:gap-5'>
            {/* PROFILE IMAGE */}

            <div className='relative h-16 w-16 shrink-0 sm:h-20 sm:w-20'>
              <div className='h-full w-full overflow-hidden rounded-full border-[3px] border-white/80 bg-white shadow-lg'>
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={profile.fullName || 'Customer'}
                    className='h-full w-full object-cover'
                    onError={e => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <div className='flex h-full w-full items-center justify-center text-red-700'>
                    <UserRound size={30} />
                  </div>
                )}
              </div>

              {/* IMAGE INPUT */}

              <input
                ref={fileInputRef}
                type='file'
                accept='image/jpeg,image/png,image/webp'
                className='hidden'
                onChange={handleImageChange}
              />

              {/* CHANGE IMAGE BUTTON */}

              <button
                type='button'
                onClick={() => fileInputRef.current?.click()}
                disabled={imageUploading}
                aria-label='Change profile photo'
                className='absolute -bottom-1 -right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-amber-300 text-red-900 shadow transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60'
              >
                {imageUploading ? (
                  <LoaderCircle size={14} className='animate-spin' />
                ) : (
                  <Camera size={14} />
                )}
              </button>
            </div>

            {/* CUSTOMER NAME */}

            <div className='min-w-0 flex-1'>
              <div className='mb-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[9px] font-semibold text-amber-300 sm:text-xs'>
                <ShieldCheck size={12} />
                Verified Customer
              </div>

              <h2 className='break-words text-base font-extrabold leading-tight text-white sm:text-2xl'>
                {profile.fullName || 'Customer'}
              </h2>

              <p className='mt-1 text-[10px] text-red-100 sm:text-xs'>
                Member since {formatDate?.(subscription?.startDate) || 'N/A'}
              </p>
            </div>

            {/* STATUS */}

            <div className='shrink-0 self-start sm:self-center'>
              <span className='inline-flex items-center gap-2 rounded-full bg-amber-300 px-3 py-1.5 text-[10px] font-bold capitalize text-red-950 shadow-sm sm:text-xs'>
                <span className='h-1.5 w-1.5 rounded-full bg-red-800' />
                {subscription.status || profile.accountStatus || 'Active'}
              </span>
            </div>
          </div>

          {/* CUSTOMER ID - FULL WIDTH */}

          {profile.customerId && (
            <div className='flex w-full items-center justify-between gap-3 rounded-xl border border-amber-300/30 bg-black/15 px-3 py-2.5 sm:w-fit sm:min-w-[240px]'>
              <div className='flex min-w-0 items-center gap-2'>
                <BadgeCheck size={17} className='shrink-0 text-amber-300' />

                <span className='text-xs font-semibold text-red-100'>
                  Customer ID
                </span>
              </div>

              <span className='shrink-0 whitespace-nowrap rounded-md bg-amber-300 px-2.5 py-1 text-xs font-extrabold tracking-wider text-red-950'>
                {profile.customerId}
              </span>
            </div>
          )}

          {/* BOTTOM ROW */}

          <div className='flex items-center justify-end'>
            <button
              type='button'
              onClick={onLogout}
              aria-label='Logout'
              className='inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-white transition hover:bg-white hover:text-red-700 sm:hidden'
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* PERSONAL INFORMATION */}

      <div className='p-4 sm:p-6'>
        {/* SECTION HEADER */}

        <div className='mb-3 flex items-center justify-between gap-2'>
          <div>
            <h3 className='text-sm font-bold text-[#242424] sm:text-base'>
              Personal Information
            </h3>

            <p className='mt-0.5 text-[10px] text-gray-500 sm:text-xs'>
              Your registered personal and contact details.
            </p>
          </div>

          {/* EDIT PROFILE BUTTON */}

          <button
            type='button'
            onClick={onEdit}
            className='inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-[10px] font-bold text-red-700 transition hover:bg-red-100 sm:text-xs'
          >
            <Pencil size={13} />
            Edit Profile
          </button>
        </div>

        {/* PROFILE DETAILS */}

        <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3'>
          {profileDetails.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className='flex min-w-0 items-center gap-2.5 rounded-xl border border-gray-100 bg-[#FAF7F0]/70 px-3 py-2.5 sm:gap-3 sm:p-3'
            >
              {/* ICON */}

              <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-700 sm:h-9 sm:w-9'>
                <Icon size={16} />
              </div>

              {/* FIELD VALUE */}

              <div className='min-w-0'>
                <p className='text-[9px] font-medium text-gray-500 sm:text-[10px]'>
                  {label}
                </p>

                <p className='mt-0.5 break-words text-[11px] font-semibold leading-4 text-[#242424] sm:text-xs sm:leading-5'>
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
