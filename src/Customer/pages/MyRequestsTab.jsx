import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'

import {
  CalendarDays,
  Clock,
  MapPin,
  Package,
  Phone,
  Mail,
  User,
  IndianRupee,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  XCircle,
  CreditCard,
  RefreshCw,
  MessageSquare,
  Leaf,
  Utensils,
  Hash,
  ChevronDown,
  Wallet,
  ArrowRight
} from 'lucide-react'

import {
  fetchCustomerSubscriptionRequests,
  createCustomerPaymentOrder,
  verifyCustomerPayment
} from '../../redux/features/customerSubscription/customerSubscriptionThunk'

// ======================================
// LOAD RAZORPAY CHECKOUT SCRIPT
// ======================================

const loadRazorpayScript = () =>
  new Promise(resolve => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })

// ======================================
// STATUS CONFIGURATION
// ======================================

const statusConfig = {
  new_lead: {
    label: 'New Lead',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    description: 'Your request has been received.'
  },
  contact_pending: {
    label: 'Contact Pending',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    description: 'Our team will contact you shortly.'
  },
  verification_in_progress: {
    label: 'Verification in Progress',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description: 'Your submitted details are being verified.'
  },
  details_updated: {
    label: 'Details Updated',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'Your request details have been updated.'
  },
  delivery_feasibility_pending: {
    label: 'Delivery Verification',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    description: 'We are checking delivery availability.'
  },
  approved: {
    label: 'Approved',
    color: 'bg-green-50 text-green-700 border-green-200',
    description: 'Your request has been approved.'
  },
  alternative_suggested: {
    label: 'Alternative Suggested',
    color: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'An alternative package or location has been suggested.'
  },
  rejected: {
    label: 'Rejected',
    color: 'bg-red-50 text-red-700 border-red-200',
    description: 'This request could not be processed.'
  },
  payment_requested: {
    label: 'Payment Requested',
    color: 'bg-orange-50 text-orange-700 border-orange-200',
    description: 'Payment is requested to activate your subscription.'
  },
  payment_completed: {
    label: 'Payment Completed',
    color: 'bg-green-50 text-green-700 border-green-200',
    description: 'Your payment has been completed.'
  },
  converted: {
    label: 'Subscription Activated',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Your subscription is now active.'
  }
}

// ======================================
// REQUEST PROGRESS
// ======================================

const progressSteps = [
  { key: 'submitted', label: 'Request Submitted' },
  { key: 'verification', label: 'Admin Verification' },
  { key: 'delivery', label: 'Delivery Feasibility' },
  { key: 'approval', label: 'Request Approval' },
  { key: 'payment', label: 'Payment' },
  { key: 'activated', label: 'Subscription Activated' }
]

const getProgressIndex = status => {
  const progressMap = {
    new_lead: 0,
    contact_pending: 1,
    verification_in_progress: 1,
    details_updated: 2,
    delivery_feasibility_pending: 2,
    approved: 3,
    alternative_suggested: 3,
    rejected: 3,
    payment_requested: 4,
    payment_completed: 5,
    converted: 5
  }

  return progressMap[status] ?? 0
}

// ======================================
// HELPERS
// ======================================

const formatDate = date => {
  if (!date) return 'Not available'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return date
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const formatPrice = (amount, currency = 'INR') => {
  if (amount === undefined || amount === null) {
    return 'Not available'
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency
  }).format(amount)
}

// ======================================
// INFO ITEM (compact, 2 columns on mobile)
// ======================================

const InfoItem = ({ icon: Icon, label, value, href, wide = false }) => {
  if (value === undefined || value === null || value === '') {
    return null
  }

  const content = (
    <p className='mt-0.5 break-words text-[13px] font-semibold leading-snug text-gray-800 sm:text-sm'>
      {value}
    </p>
  )

  return (
    <div
      className={`flex min-w-0 items-start gap-2 sm:gap-3 ${
        wide ? 'col-span-2 lg:col-span-3' : ''
      }`}
    >
      <div className='mt-0.5 shrink-0 rounded-lg bg-[#FAF7F0] p-1.5 text-red-700 sm:p-2'>
        <Icon size={15} />
      </div>

      <div className='min-w-0'>
        <p className='text-[11px] text-gray-400 sm:text-xs'>{label}</p>
        {href ? (
          <a
            href={href}
            className='text-red-700 underline-offset-2 hover:underline'
          >
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    </div>
  )
}

const SectionTitle = ({ icon: Icon, title }) => (
  <div className='mb-3 flex items-center gap-2'>
    <div className='rounded-lg bg-red-50 p-1.5 text-red-700'>
      <Icon size={15} />
    </div>
    <h3 className='text-sm font-bold text-gray-900 sm:text-base'>{title}</h3>
  </div>
)

// ======================================
// COMPACT PROGRESS (one bar instead of a tall vertical list)
// ======================================

const CompactProgress = ({ status }) => {
  const currentIndex = getProgressIndex(status)
  const isRejected = status === 'rejected'
  const isAlternative = status === 'alternative_suggested'

  const activeColor = isRejected
    ? 'bg-red-500'
    : isAlternative
    ? 'bg-purple-500'
    : 'bg-green-500'

  return (
    <div>
      <div
        className='flex gap-1'
        role='progressbar'
        aria-valuemin={1}
        aria-valuemax={progressSteps.length}
        aria-valuenow={currentIndex + 1}
      >
        {progressSteps.map((step, index) => (
          <div
            key={step.key}
            className={`h-1.5 flex-1 rounded-full ${
              index <= currentIndex ? activeColor : 'bg-gray-200'
            }`}
          />
        ))}
      </div>

      <p className='mt-2 text-xs text-gray-500'>
        Step {currentIndex + 1} of {progressSteps.length}
        <span className='mx-1.5 text-gray-300'>|</span>
        <span className='font-semibold text-gray-800'>
          {progressSteps[currentIndex].label}
        </span>
      </p>
    </div>
  )
}

// ======================================
// SINGLE REQUEST CARD
// ======================================

const RequestCard = ({ request, index }) => {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)
  const [checkoutStarting, setCheckoutStarting] = useState(false)

  const handlePayNow = async () => {
    if (checkoutStarting) return
    if (!request?._id) {
      toast.error('Subscription request ID is missing.')
      return
    }
    if (request.status !== 'payment_requested') {
      toast.error('Payment has not been requested for this subscription.')
      return
    }

    setCheckoutStarting(true)
    try {
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        throw new Error(
          'Unable to load Razorpay. Please check your internet connection.'
        )
      }

      // Create a Razorpay order for this existing request; do not create a subscription here.
      const orderResponse = await dispatch(
        createCustomerPaymentOrder({ subscriptionRequestId: request._id })
      ).unwrap()

      const razorpayDetails =
        orderResponse?.data?.razorpay ||
        orderResponse?.data?.paymentOrder ||
        orderResponse?.razorpay ||
        {}

      const razorpayKey = razorpayDetails.key || razorpayDetails.keyId
      const razorpayOrderId = razorpayDetails.orderId || razorpayDetails.id
      const razorpayAmount = razorpayDetails.amount
      const razorpayCurrency = razorpayDetails.currency || 'INR'

      if (!razorpayKey || !razorpayOrderId || !razorpayAmount) {
        throw new Error(
          'Razorpay order details are incomplete. Check the create-order API response.'
        )
      }

      const options = {
        key: razorpayKey,
        amount: razorpayAmount,
        currency: razorpayCurrency,
        name: 'Utkalyn Kitchen',
        description: `Subscription payment - ${packageName}`,
        order_id: razorpayOrderId,
        prefill: {
          name: delivery.fullName || '',
          email: delivery.email || '',
          contact: delivery.phone || ''
        },
        notes: { subscriptionRequestId: String(request._id) },
        theme: { color: '#e23744' },
        handler: async razorpayResponse => {
          try {
            const verificationResponse = await dispatch(
              verifyCustomerPayment({
                subscriptionRequestId: request._id,
                razorpay_order_id: razorpayResponse.razorpay_order_id,
                razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                razorpay_signature: razorpayResponse.razorpay_signature
              })
            ).unwrap()

            if (verificationResponse?.success === false) {
              throw new Error(
                verificationResponse?.message || 'Payment verification failed.'
              )
            }

            toast.success(
              verificationResponse?.message || 'Payment verified successfully.'
            )
            await dispatch(fetchCustomerSubscriptionRequests()).unwrap()
          } catch (error) {
            console.error(
              'Subscription request payment verification error:',
              error
            )
            toast.error(
              typeof error === 'string'
                ? error
                : error?.message ||
                    'Payment verification failed. Please contact support.'
            )
          }
        },
        modal: {
          ondismiss: () => {
            toast(
              'Payment window closed. Your request is still pending payment.',
              { icon: 'ℹ️' }
            )
          }
        }
      }

      const razorpayInstance = new window.Razorpay(options)
      razorpayInstance.on('payment.failed', event => {
        console.error('Razorpay payment failed:', event?.error)
        toast.error(
          event?.error?.description || 'Payment failed. Please try again.'
        )
      })
      razorpayInstance.open()
    } catch (error) {
      console.error('Pay now error:', error)
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to start payment. Please try again.'
      )
    } finally {
      setCheckoutStarting(false)
    }
  }

  const packageData = request.packageSnapshot || {}

  const delivery =
    request.verifiedDeliveryDetails || request.requestedDeliveryDetails || {}

  const status = statusConfig[request.status] || statusConfig.new_lead

  const payment =
    request.paymentId && typeof request.paymentId === 'object'
      ? request.paymentId
      : null

  const alternative = request.alternativeSuggestion || {}

  const packageName =
    request.verifiedPackage?.packageName ||
    packageData.name ||
    request.package?.name ||
    'Subscription Package'

  const price = request.verifiedPackage?.price ?? packageData.price
  const currency = packageData.currency || 'INR'

  const requestId = request._id
    ? String(request._id).slice(-8).toUpperCase()
    : 'N/A'

  const isPaid = ['payment_completed', 'converted'].includes(request.status)
  const isRejected = request.status === 'rejected'

  const isPending = [
    'new_lead',
    'contact_pending',
    'verification_in_progress',
    'details_updated',
    'delivery_feasibility_pending'
  ].includes(request.status)

  const addressLine = [
    delivery.houseNo,
    delivery.street,
    delivery.landmark && `Near ${delivery.landmark}`,
    delivery.city,
    delivery.state,
    delivery.pincode
  ]
    .filter(Boolean)
    .join(', ')

  const foodPreference =
    request.foodPreference === 'nonVeg'
      ? 'Non-Vegetarian'
      : request.foodPreference === 'veg'
      ? 'Vegetarian'
      : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className='overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm'
    >
      {/* HEADER */}

      <div className='border-b border-gray-100 bg-[#FFFCF7] p-4 sm:px-6 sm:py-5'>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0'>
            <div className='flex items-center gap-2'>
              <Package size={18} className='shrink-0 text-red-700' />
              <h3 className='truncate text-base font-bold text-gray-900 sm:text-lg'>
                {packageName}
              </h3>
            </div>

            <p className='mt-1.5 flex items-center gap-1.5 text-xs text-gray-500'>
              <Hash size={12} />
              {requestId}
              <span className='text-gray-300'>|</span>
              {formatDate(request.createdAt)}
            </p>
          </div>

          <div className='shrink-0 text-right'>
            <p className='text-sm font-bold text-gray-900'>
              {price !== undefined && price !== null
                ? formatPrice(price, currency)
                : ''}
            </p>
          </div>
        </div>

        <span
          className={`mt-3 inline-block rounded-full border px-3 py-1 text-xs font-bold ${status.color}`}
        >
          {status.label}
        </span>
      </div>

      {/* ALWAYS-VISIBLE SUMMARY */}

      <div className='space-y-4 p-4 sm:p-6'>
        <CompactProgress status={request.status} />

        <p className='text-sm text-gray-500'>{status.description}</p>

        {/* Important alerts stay visible without opening the card */}

        {request.rejectionReason && (
          <div className='rounded-xl border border-red-100 bg-red-50 p-3'>
            <p className='mb-1 text-xs font-bold text-red-700'>
              Rejection Reason
            </p>
            <p className='text-sm text-red-800'>{request.rejectionReason}</p>
          </div>
        )}

        {request.adminRemarks && (
          <div className='rounded-xl border border-blue-100 bg-blue-50 p-3'>
            <p className='mb-1 flex items-center gap-1.5 text-xs font-bold text-blue-700'>
              <MessageSquare size={13} />
              Admin Remarks
            </p>
            <p className='text-sm text-blue-900'>{request.adminRemarks}</p>
          </div>
        )}

        {request.status === 'alternative_suggested' && (
          <div className='rounded-xl border border-purple-100 bg-purple-50 p-3'>
            <p className='mb-1 text-xs font-bold text-purple-700'>
              Alternative Suggestion
            </p>

            {alternative.packageName && (
              <p className='font-bold text-purple-900'>
                {alternative.packageName}
              </p>
            )}

            {alternative.suggestedLocation && (
              <p className='mt-1.5 flex items-center gap-1.5 text-sm text-purple-800'>
                <MapPin size={14} className='shrink-0' />
                {alternative.suggestedLocation}
              </p>
            )}

            {alternative.remarks && (
              <p className='mt-2 text-sm text-purple-800'>
                {alternative.remarks}
              </p>
            )}
          </div>
        )}

        {request.status === 'payment_requested' && (
          <div className='rounded-xl border border-orange-100 bg-orange-50 p-3'>
            <p className='text-sm font-semibold text-orange-800'>
              Payment has been requested by our team.
            </p>
            <p className='mt-1 text-xs text-orange-700'>
              Complete the secure payment below to activate your subscription.
            </p>
            <button
              type='button'
              onClick={handlePayNow}
              disabled={checkoutStarting}
              className='mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#e23744] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#c92d3a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
            >
              {checkoutStarting ? (
                <>
                  <span className='h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent' />
                  Preparing Payment...
                </>
              ) : (
                <>
                  <Wallet size={17} />
                  Pay Now
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        )}

        {isPaid && (
          <div className='flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700'>
            <CheckCircle2 size={17} className='shrink-0' />
            Payment completed successfully.
          </div>
        )}

        {request.status === 'converted' && (
          <div className='rounded-xl border border-green-100 bg-green-50 p-3'>
            <div className='flex items-center gap-2 text-green-800'>
              <CheckCircle2 size={18} className='shrink-0' />
              <h3 className='text-sm font-bold'>
                Subscription Activated Successfully
              </h3>
            </div>

            <p className='mt-1.5 text-sm text-green-700'>
              You can view your subscription details in the Subscription
              section.
            </p>

            {request.convertedAt && (
              <p className='mt-1.5 text-xs text-green-700'>
                Activated on: {formatDate(request.convertedAt)}
              </p>
            )}
          </div>
        )}

        {/* TOGGLE */}

        <button
          type='button'
          onClick={() => setOpen(prev => !prev)}
          aria-expanded={open}
          className='flex w-full cursor-pointer items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 active:bg-gray-50'
        >
          {open ? 'Hide details' : 'View package, delivery & payment details'}
          <ChevronDown
            size={18}
            className={`shrink-0 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* COLLAPSIBLE DETAILS */}

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key='details'
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className='overflow-hidden'
            >
              <div className='space-y-6 pt-2'>
                {/* PACKAGE */}

                <section>
                  <SectionTitle icon={Package} title='Package Details' />

                  <div className='grid grid-cols-2 gap-4 lg:grid-cols-3'>
                    <InfoItem
                      icon={Utensils}
                      label='Plan Type'
                      value={packageData.planType}
                    />
                    <InfoItem
                      icon={Leaf}
                      label='Food Preference'
                      value={foodPreference}
                    />
                    <InfoItem
                      icon={Utensils}
                      label='Meal Preference'
                      value={packageData.mealPreference}
                    />
                    <InfoItem
                      icon={Clock}
                      label='Duration'
                      value={
                        packageData.durationDays
                          ? `${packageData.durationDays} Days`
                          : null
                      }
                    />
                    <InfoItem
                      icon={CalendarDays}
                      label='Start Date'
                      value={formatDate(request.startDate)}
                    />
                    <InfoItem
                      icon={IndianRupee}
                      label='Price'
                      value={formatPrice(price, currency)}
                    />
                  </div>
                </section>

                <div className='border-t border-gray-100' />

                {/* DELIVERY */}

                <section>
                  <SectionTitle icon={MapPin} title='Delivery Details' />

                  <div className='grid grid-cols-2 gap-4 lg:grid-cols-3'>
                    <InfoItem
                      icon={User}
                      label='Name'
                      value={delivery.fullName}
                    />
                    <InfoItem
                      icon={Phone}
                      label='Mobile'
                      value={delivery.phone}
                      href={
                        delivery.phone ? `tel:${delivery.phone}` : undefined
                      }
                    />
                    <InfoItem
                      icon={Mail}
                      label='Email'
                      value={delivery.email}
                      wide
                    />
                    <InfoItem
                      icon={MapPin}
                      label={
                        delivery.addressType
                          ? `Address (${delivery.addressType})`
                          : 'Address'
                      }
                      value={addressLine}
                      wide
                    />
                  </div>

                  {delivery.instructions && (
                    <div className='mt-4 rounded-xl bg-[#FAF7F0] p-3'>
                      <p className='text-xs font-semibold text-gray-500'>
                        Delivery Instructions
                      </p>
                      <p className='mt-1 text-sm text-gray-800'>
                        {delivery.instructions}
                      </p>
                    </div>
                  )}

                  <div className='mt-4'>
                    {request.deliveryFeasibility === 'possible' ? (
                      <span className='inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700'>
                        <CheckCircle2 size={15} />
                        Delivery Available
                      </span>
                    ) : request.deliveryFeasibility === 'not_possible' ? (
                      <span className='inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700'>
                        <XCircle size={15} />
                        Delivery Not Available
                      </span>
                    ) : (
                      <span className='inline-flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700'>
                        <Clock size={15} />
                        Delivery Verification Pending
                      </span>
                    )}
                  </div>
                </section>

                {/* PAYMENT */}

                {request.paymentId && (
                  <>
                    <div className='border-t border-gray-100' />

                    <section>
                      <SectionTitle icon={CreditCard} title='Payment Details' />

                      {payment ? (
                        <div className='grid grid-cols-2 gap-4 rounded-xl border border-gray-100 bg-[#FFFCF7] p-3 lg:grid-cols-3'>
                          <InfoItem
                            icon={IndianRupee}
                            label='Amount'
                            value={formatPrice(
                              payment.amount,
                              payment.currency || currency
                            )}
                          />
                          <InfoItem
                            icon={ClipboardList}
                            label='Receipt No.'
                            value={payment.receiptNumber}
                          />
                          <InfoItem
                            icon={CalendarDays}
                            label='Date'
                            value={formatDate(payment.createdAt)}
                          />
                          <InfoItem
                            icon={CreditCard}
                            label='Status'
                            value={payment.status}
                          />
                        </div>
                      ) : (
                        <div className='rounded-xl border border-amber-100 bg-amber-50 p-3'>
                          <p className='text-sm text-amber-800'>
                            Payment information is not available yet.
                          </p>
                        </div>
                      )}
                    </section>
                  </>
                )}

                {request.status === 'converted' && request.subscriptionId && (
                  <p className='break-all text-xs text-gray-500'>
                    Subscription ID:{' '}
                    {typeof request.subscriptionId === 'object'
                      ? request.subscriptionId._id
                      : request.subscriptionId}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER */}

        <div className='flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3'>
          <span className='text-xs text-gray-400'>
            Updated: {formatDate(request.updatedAt)}
          </span>

          {isPending && (
            <span className='rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700'>
              Awaiting Admin Action
            </span>
          )}

          {isRejected && (
            <span className='rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700'>
              Request Closed
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ======================================
// MAIN COMPONENT
// ======================================

const MyRequestsTab = () => {
  const dispatch = useDispatch()

  const {
    subscriptionRequests = [],
    totalSubscriptionRequests = 0,
    subscriptionRequestsLoading = false,
    subscriptionRequestsError = null
  } = useSelector(state => state.customerSubscription || {})

  const requests = Array.isArray(subscriptionRequests)
    ? subscriptionRequests
    : []

  useEffect(() => {
    dispatch(fetchCustomerSubscriptionRequests())
  }, [dispatch])

  if (subscriptionRequestsLoading) {
    return (
      <div className='rounded-2xl border border-gray-100 bg-white p-10 text-center sm:p-12'>
        <RefreshCw size={28} className='mx-auto animate-spin text-red-600' />
        <p className='mt-4 text-sm text-gray-500'>
          Loading your subscription requests...
        </p>
      </div>
    )
  }

  if (subscriptionRequestsError) {
    return (
      <div className='rounded-2xl border border-red-100 bg-white p-6 text-center sm:p-8'>
        <AlertCircle size={35} className='mx-auto text-red-600' />
        <p className='mt-3 text-sm text-red-600'>{subscriptionRequestsError}</p>

        <button
          type='button'
          onClick={() => dispatch(fetchCustomerSubscriptionRequests())}
          className='mt-5 cursor-pointer rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800'
        >
          Try Again
        </button>
      </div>
    )
  }

  if (requests.length === 0) {
    return (
      <div className='rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center sm:px-6 sm:py-14'>
        <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-700'>
          <ClipboardList size={30} />
        </div>

        <h2 className='mt-5 text-lg font-bold text-gray-900'>
          No Subscription Requests Yet
        </h2>

        <p className='mx-auto mt-2 max-w-md text-sm text-gray-500'>
          Your package requests will appear here once you submit a subscription
          request.
        </p>

        <button
          type='button'
          onClick={() => dispatch(fetchCustomerSubscriptionRequests())}
          className='mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50'
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>
    )
  }

  return (
    <div className='space-y-5'>
      {/* HEADER */}

      <div className='flex items-center justify-between gap-3'>
        <div className='min-w-0'>
          <h2 className='text-lg font-bold text-gray-900 sm:text-2xl'>
            My Subscription Requests
          </h2>

          <p className='mt-0.5 text-xs text-gray-500 sm:text-sm'>
            {totalSubscriptionRequests} total
            <span className='mx-1.5 text-gray-300'>|</span>
            Track your approval progress
          </p>
        </div>

        <button
          type='button'
          onClick={() => dispatch(fetchCustomerSubscriptionRequests())}
          className='flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
          title='Refresh requests'
          aria-label='Refresh requests'
        >
          <RefreshCw size={17} />
        </button>
      </div>

      {/* REQUEST CARDS */}

      <div className='space-y-4 sm:space-y-6'>
        {requests.map((request, index) => (
          <RequestCard
            key={request._id || index}
            request={request}
            index={index}
          />
        ))}
      </div>
    </div>
  )
}

export default MyRequestsTab
