import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'

import {
  CalendarDays,
  MapPin,
  Package,
  Wallet,
  ClipboardList
} from 'lucide-react'

import SEO from '../../components/SEO'
import CustomerLogoutModal from '../components/Modal/CustomerLogoutModal'
import EditProfileModal from '../components/Modal/EditProfileModal'
import ProfileSection from '../components/ProfileSection'

import { formatDate } from './dateUtils'
import MyAddresses from './MyAddresses'

import {
  fetchCustomerProfile,
  updateCustomerProfile,
  uploadCustomerProfileImage
} from '../../redux/features/customerAuth/customerAuthThunk'

import CalendarTab from './CalendarTab'
import SubscriptionTab from './SubscriptionTab'
import PaymentsTab from './PaymentsTab'
import MyRequestsTab from './MyRequestsTab'

import { fetchCustomerSubscriptions } from '../../redux/features/customerSubscription/customerSubscriptionThunk'

// ======================================
// DASHBOARD TABS
// ======================================

const tabs = [
  {
    id: 'calendar',
    label: 'Calendar',
    icon: CalendarDays
  },
  {
    id: 'subscription',
    label: 'Subscription',
    icon: Package
  },
  {
    id: 'requests',
    label: 'My Requests',
    icon: ClipboardList
  },
  {
    id: 'addresses',
    label: 'My Addresses',
    icon: MapPin
  },
  {
    id: 'payments',
    label: 'My Payments',
    icon: Wallet
  }
]

// ======================================
// PROFILE COMPONENT
// ======================================

const Profile = () => {
  const dispatch = useDispatch()

  // ======================================
  // REDUX STATE
  // ======================================

  const {
    customer,
    profileLoading,
    profileUpdating,
    profileError,
    accessToken
  } = useSelector(state => state.customerAuth)

  const { subscriptions: fetchedSubscriptions = [] } = useSelector(
    state => state.customerSubscription
  )

  // ======================================
  // LOCAL STATE
  // ======================================

  const [activeTab, setActiveTab] = useState('calendar')

  const [selectedSubscriptionId, setSelectedSubscriptionId] = useState('')

  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const [showEditModal, setShowEditModal] = useState(false)

  const [imageUploading, setImageUploading] = useState(false)

  // ======================================
  // SELECTED SUBSCRIPTION
  // ======================================

  const selectedSubscription = fetchedSubscriptions.find(
    item => String(item._id) === String(selectedSubscriptionId)
  )

  const subscription = selectedSubscription || fetchedSubscriptions[0] || {}

  const profile = customer || {}

  // ======================================
  // SELECT FIRST AVAILABLE SUBSCRIPTION
  // ======================================

  useEffect(() => {
    if (!fetchedSubscriptions.length) {
      setSelectedSubscriptionId('')
      return
    }

    const selectionStillExists = fetchedSubscriptions.some(
      item => String(item._id) === String(selectedSubscriptionId)
    )

    if (!selectionStillExists) {
      setSelectedSubscriptionId(String(fetchedSubscriptions[0]._id))
    }
  }, [fetchedSubscriptions, selectedSubscriptionId])

  // ======================================
  // FETCH CUSTOMER PROFILE
  // ======================================

  useEffect(() => {
    if (accessToken) {
      dispatch(fetchCustomerProfile())
    }
  }, [dispatch, accessToken])

  // ======================================
  // FETCH CUSTOMER SUBSCRIPTIONS
  // ======================================

  useEffect(() => {
    if (customer?._id) {
      dispatch(fetchCustomerSubscriptions())
    }
  }, [dispatch, customer?._id])

  // ======================================
  // UPDATE CUSTOMER PROFILE
  // ======================================

  const handleUpdateProfile = async payload => {
    try {
      const response = await dispatch(updateCustomerProfile(payload)).unwrap()

      setShowEditModal(false)

      toast.success(response?.message || 'Profile updated successfully.')
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to update profile.'
      )
    }
  }

  // ======================================
  // UPLOAD PROFILE IMAGE
  // ======================================

  const handleProfileImage = async file => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Profile image must be smaller than 5 MB.')
      return
    }

    setImageUploading(true)

    try {
      const response = await dispatch(uploadCustomerProfileImage(file)).unwrap()

      toast.success(response?.message || 'Profile image uploaded successfully.')
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to upload profile photo.'
      )
    } finally {
      setImageUploading(false)
    }
  }

  // ======================================
  // VIEW SUBSCRIPTION CALENDAR
  // ======================================

  const handleViewCalendar = subscriptionId => {
    setSelectedSubscriptionId(subscriptionId)
    setActiveTab('calendar')
  }

  // ======================================
  // RENDER
  // ======================================

  return (
    <main className='min-h-screen bg-[#FAF7F0] px-4 pb-28 pt-8 sm:px-8 sm:pt-10 lg:px-14 xl:px-20'>
      <SEO
        title='My Profile | Utkalyn Kitchen'
        description='Manage your Utkalyn Kitchen profile, meal subscription, cancellation calendar and payment history.'
        noIndex={true}
      />

      <div className='mx-auto w-full max-w-[1600px] pt-12'>
        {/* ======================================
            PROFILE SECTION
        ====================================== */}

        {profileLoading && !customer ? (
          <div className='rounded-2xl bg-white p-8 text-center text-sm text-gray-500'>
            Loading your profile...
          </div>
        ) : profileError && !customer ? (
          <div className='rounded-2xl bg-white p-8 text-center text-sm text-red-600'>
            {profileError}
          </div>
        ) : (
          <ProfileSection
            profile={profile}
            subscription={subscription}
            formatDate={formatDate}
            onEdit={() => setShowEditModal(true)}
            onLogout={() => setShowLogoutModal(true)}
            onImageSelect={handleProfileImage}
            imageUploading={imageUploading}
          />
        )}

        {/* ======================================
            DASHBOARD TABS
        ====================================== */}

        <div className='mt-2 grid grid-cols-3 gap-2 sm:mt-7 sm:grid-cols-5 sm:gap-3'>
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id

            return (
              <button
                key={id}
                type='button'
                onClick={() => setActiveTab(id)}
                className={`flex min-h-13.5 flex-col items-center justify-center gap-1 rounded-lg border px-1 py-1 transition-all duration-200 cursor-pointer sm:min-h-15.5 sm:flex-row sm:gap-2 sm:rounded-xl sm:px-3 ${
                  isActive
                    ? 'border-red-700 bg-linear-to-br from-red-600 to-red-900 text-white shadow-sm'
                    : 'border-gray-100 bg-white text-gray-500 hover:border-red-200 hover:text-red-700'
                }`}
              >
                <Icon size={16} className='sm:h-4.25 sm:w-4.25' />

                <span className='text-[9px] font-bold sm:text-xs'>{label}</span>
              </button>
            )
          })}
        </div>

        {/* ======================================
            TAB CONTENT
        ====================================== */}

        <AnimatePresence mode='wait'>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className='mt-4 sm:mt-6'
          >
            {/* CALENDAR TAB */}

            {activeTab === 'calendar' && (
              <CalendarTab
                subscriptions={fetchedSubscriptions}
                subscription={subscription}
                selectedSubscriptionId={selectedSubscriptionId}
                onSelectSubscription={setSelectedSubscriptionId}
              />
            )}

            {/* SUBSCRIPTION TAB */}

            {activeTab === 'subscription' && (
              <SubscriptionTab onViewCalendar={handleViewCalendar} />
            )}

            {/* MY REQUESTS TAB */}

            {activeTab === 'requests' && <MyRequestsTab />}

            {/* MY ADDRESSES TAB */}

            {activeTab === 'addresses' && <MyAddresses />}

            {/* MY PAYMENTS TAB */}

            {activeTab === 'payments' && <PaymentsTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ======================================
          EDIT CUSTOMER PROFILE
      ====================================== */}

      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        customer={customer}
        onSave={handleUpdateProfile}
        saving={profileUpdating}
        error={profileError}
      />

      {/* ======================================
          CUSTOMER LOGOUT MODAL
      ====================================== */}

      <CustomerLogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
      />
    </main>
  )
}

export default Profile
