import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import { CalendarDays, Package, IndianRupee, Trash2 } from 'lucide-react'

import { formatDate } from './dateUtils'
import CompletePaymentButton from '../components/CompletePaymentButton'
import Modal from '../../ui/Modal'
import {
  fetchCustomerPaymentHistory,
  fetchCustomerSubscriptions,
  deleteCustomerSubscription
} from '../../redux/features/customerSubscription/customerSubscriptionThunk'

const SubscriptionTab = ({ onViewCalendar }) => {
  const dispatch = useDispatch()

  const {
    subscriptions = [],
    totalSubscriptions = 0,
    subscriptionsLoading,
    subscriptionsError,
    deleteSubscriptionLoading
  } = useSelector(state => state.customerSubscription)

  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false)
  const [selectedDeleteSubscriptionId, setSelectedDeleteSubscriptionId] =
    useState('')

  // Delete only an unpaid pending subscription after confirmation.
  const handleDeleteSubscription = async () => {
    if (!selectedDeleteSubscriptionId) {
      toast.error('Please select a subscription to delete.')
      return
    }

    try {
      const response = await dispatch(
        deleteCustomerSubscription(selectedDeleteSubscriptionId)
      ).unwrap()

      setShowDeleteConfirmation(false)
      setSelectedDeleteSubscriptionId('')

      toast.success(response?.message || 'Subscription deleted successfully.')

      await dispatch(fetchCustomerPaymentHistory()).unwrap()
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to delete subscription.'
      )
    }
  }

  const handleCloseDeleteConfirmation = () => {
    if (deleteSubscriptionLoading) return
    setShowDeleteConfirmation(false)
    setSelectedDeleteSubscriptionId('')
  }

  return (
    <>
      <section className='space-y-4'>
        {!subscriptionsLoading && subscriptions.length > 0 && (
          <p className='text-xs font-semibold text-gray-500'>
            {totalSubscriptions || subscriptions.length} subscriptions found
          </p>
        )}

        {subscriptionsLoading ? (
          <div className='rounded-xl bg-white p-8 text-center text-sm text-gray-500'>
            Loading your subscriptions...
          </div>
        ) : subscriptionsError ? (
          <div className='rounded-xl border border-red-100 bg-red-50 p-6 text-center'>
            <p className='text-sm font-semibold text-red-700'>
              Unable to load subscriptions
            </p>

            <p className='mt-2 text-xs text-red-600'>{subscriptionsError}</p>

            <button
              type='button'
              onClick={() => dispatch(fetchCustomerSubscriptions())}
              className='mt-4 rounded-lg bg-green-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-green-800 cursor-pointer'
            >
              Try Again
            </button>
          </div>
        ) : subscriptions.length > 0 ? (
          <div className='grid grid-cols-1 gap-3 xl:grid-cols-2'>
            {subscriptions.map(item => (
              <article
                key={item._id}
                className='rounded-xl border border-green-100 bg-white p-4 shadow-[0_3px_15px_rgba(0,0,0,0.035)] transition-all duration-200 hover:border-green-200 hover:shadow-md sm:p-5'
              >
                {/* CARD HEADER */}
                <div className='flex items-start justify-between gap-3'>
                  <div className='min-w-0'>
                    <p className='text-[9px] font-bold uppercase tracking-[1.5px] text-green-700'>
                      My Subscription
                    </p>

                    <h3 className='mt-1 text-base font-extrabold text-gray-900 sm:text-lg'>
                      {item.packageSnapshot?.name || 'Subscription Plan'}
                    </h3>

                    <span className='mt-2 inline-flex rounded-full border border-green-100 bg-green-50 px-2.5 py-1 text-[9px] font-bold capitalize text-green-700'>
                      {item.status}
                    </span>
                  </div>

                  <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700'>
                    <Package size={19} />
                  </div>
                </div>

                {/* PRICE */}
                <div className='mt-3 flex items-baseline gap-1'>
                  <IndianRupee size={19} className='text-green-700' />

                  <span className='text-2xl font-extrabold tracking-tight text-green-700'>
                    {Number(item.packageSnapshot?.price ?? 0).toLocaleString(
                      'en-IN'
                    )}
                  </span>

                  <span className='ml-1 text-[11px] font-medium text-gray-500'>
                    / {item.packageSnapshot?.planType || 'plan'}
                  </span>
                </div>

                {/* SUBSCRIPTION DETAILS */}
                <div className='mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4'>
                  <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                    <p className='text-[9px] font-medium text-gray-500'>
                      Total Days
                    </p>
                    <p className='mt-1 text-base font-extrabold text-gray-800'>
                      {item.totalServiceDays ?? 0}
                    </p>
                  </div>

                  <div className='rounded-lg bg-green-50 px-2.5 py-2'>
                    <p className='text-[9px] font-medium text-green-700'>
                      Remaining
                    </p>
                    <p className='mt-1 text-base font-extrabold text-green-700'>
                      {item.remainingServiceDays ?? 0}
                    </p>
                  </div>

                  <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                    <p className='text-[9px] font-medium text-gray-500'>
                      Skipped
                    </p>
                    <p className='mt-1 text-base font-extrabold text-gray-800'>
                      {item.skipUsage?.usedSkipDays ?? 0}
                    </p>
                  </div>

                  <div className='rounded-lg bg-gray-50 px-2.5 py-2'>
                    <p className='text-[9px] font-medium text-gray-500'>
                      Meal Type
                    </p>
                    <p className='mt-1 truncate text-xs font-bold capitalize text-gray-800'>
                      {item.packageSnapshot?.mealPreference || 'Not specified'}
                    </p>
                  </div>
                </div>

                {/* SUBSCRIPTION DATE */}
                <div className='mt-3 flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2'>
                  <CalendarDays size={14} className='shrink-0 text-green-700' />

                  <p className='text-[10px] font-medium text-gray-600 sm:text-xs'>
                    {formatDate(item.startDate)} –{' '}
                    {formatDate(item.currentEndDate)}
                  </p>
                </div>

                {/* COMPLETE PAYMENT BUTTON - only shown for pending payments */}
                <CompletePaymentButton
                  subscription={item}
                  onSuccess={async () => {
                    await dispatch(fetchCustomerSubscriptions()).unwrap()
                    await dispatch(fetchCustomerPaymentHistory()).unwrap()
                  }}
                />

                {/* DELETE BUTTON - only for unpaid pending subscriptions */}
                {item.status === 'pending' && item.paymentStatus === 'pending' && (
                  <button
                    type='button'
                    onClick={() => {
                      setSelectedDeleteSubscriptionId(String(item._id))
                      setShowDeleteConfirmation(true)
                    }}
                    disabled={deleteSubscriptionLoading}
                    className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[11px] font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer'
                  >
                    <Trash2 size={14} />
                    Delete Unpaid Subscription
                  </button>
                )}

                {/* VIEW SUBSCRIPTION CALENDAR BUTTON */}
                <button
                  type='button'
                  onClick={() => onViewCalendar(String(item._id))}
                  className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-[11px] font-bold text-white transition-all hover:bg-green-800 cursor-pointer'
                >
                  <CalendarDays size={14} />
                  View Subscription Calendar
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className='rounded-xl border border-gray-100 bg-white p-8 text-center'>
            <Package size={32} className='mx-auto text-green-700' />

            <h3 className='mt-3 text-base font-extrabold text-gray-900'>
              No Subscriptions Found
            </h3>

            <p className='mt-2 text-xs text-gray-500'>
              No subscription records are linked to this customer account.
            </p>
          </div>
        )}
      </section>

      {/* DELETE SUBSCRIPTION CONFIRMATION MODAL */}
      <Modal
        isOpen={showDeleteConfirmation}
        onClose={handleCloseDeleteConfirmation}
        title='Delete Unpaid Subscription'
        description='Are you sure you want to delete this unpaid subscription? This action cannot be undone.'
        confirmText={deleteSubscriptionLoading ? 'Deleting...' : 'Yes, Delete'}
        cancelText='Keep Subscription'
        onConfirm={handleDeleteSubscription}
        confirmDisabled={
          deleteSubscriptionLoading || !selectedDeleteSubscriptionId
        }
        showFooter
        size='max-w-md'
      >
        <div className='rounded-xl border border-red-100 bg-red-50 p-4'>
          <p className='text-xs leading-5 text-red-700'>
            Only subscriptions with pending payment can be deleted. If Razorpay
            has already captured a payment, the backend will prevent deletion.
          </p>
        </div>
      </Modal>
    </>
  )
}

export default SubscriptionTab
