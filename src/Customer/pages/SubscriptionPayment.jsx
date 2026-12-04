import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  ShieldCheck,
  Utensils,
  Wallet
} from 'lucide-react'

import SEO from '../../components/SEO'

import {
  createCustomerSubscription,
  createCustomerPaymentOrder,
  verifyCustomerPayment
} from '../../redux/features/customerSubscription/customerSubscriptionThunk'

// ======================================
// FORMAT CURRENCY
// ======================================

const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(Number(amount) || 0)

// ======================================
// FORMAT ADDRESS
// ======================================

const formatAddress = address => {
  if (!address) return 'Delivery address not available'

  return [
    address.houseNo,
    address.street,
    address.landmark,
    address.city,
    address.state,
    address.pincode
  ]
    .filter(Boolean)
    .join(', ')
}

// ======================================
// LOAD RAZORPAY CHECKOUT SCRIPT
// ======================================

const loadRazorpayScript = () => {
  return new Promise(resolve => {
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
}

// ======================================
// SUBSCRIPTION PAYMENT COMPONENT
// ======================================

const SubscriptionPayment = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const order = location.state || {}

  // ======================================
  // REDUX STATE
  // ======================================

  const {
    subscriptionLoading,
    paymentOrderLoading,
    paymentVerificationLoading
  } = useSelector(state => state.customerSubscription)

  const [checkoutStarting, setCheckoutStarting] = useState(false)

  const isPaymentProcessing =
    subscriptionLoading ||
    paymentOrderLoading ||
    paymentVerificationLoading ||
    checkoutStarting

  // ======================================
  // ORDER DETAILS
  // ======================================

  const delivery = order.deliveryDetails || {}

  const packageName =
    order.packageName || order.packageSnapshot?.name || 'Selected meal plan'

  const amount = Number(order.price ?? order.amount ?? 0)

  const currency = order.currency || 'INR'

  // ======================================
  // MEAL PREFERENCE
  // ======================================

  const mealLabel = useMemo(() => {
    const value = order.mealPreference

    if (value === 'both') return 'Lunch + Dinner'
    if (value === 'lunch') return 'Lunch only'
    if (value === 'dinner') return 'Dinner only'

    return 'Not specified'
  }, [order.mealPreference])

  // ======================================
  // FOOD PREFERENCE
  // ======================================

  const foodLabel =
    order.foodPreference === 'veg'
      ? 'Vegetarian'
      : order.foodPreference === 'nonVeg'
      ? 'Non-vegetarian'
      : 'Not specified'

  // ======================================
  // HANDLE PAYMENT
  // ======================================

  const handlePayNow = async () => {
    if (isPaymentProcessing) return

    // ======================================
    // VALIDATE ORDER DETAILS
    // ======================================

    if (
      !order.packageId ||
      !order.foodPreference ||
      !order.startDate ||
      !order.deliveryDetails
    ) {
      toast.error('Subscription details are incomplete.')
      return
    }

    if (!delivery.phone) {
      toast.error('Delivery contact number is required.')
      return
    }

    if (amount <= 0) {
      toast.error('Invalid payment amount.')
      return
    }

    setCheckoutStarting(true)

    try {
      // ======================================
      // STEP 1: LOAD RAZORPAY SCRIPT
      // ======================================

      const scriptLoaded = await loadRazorpayScript()

      if (!scriptLoaded) {
        throw new Error(
          'Unable to load Razorpay. Please check your internet connection.'
        )
      }

      // ======================================
      // STEP 2: CREATE CUSTOMER SUBSCRIPTION
      // ======================================

      const subscriptionPayload = {
        packageId: order.packageId,
        foodPreference: order.foodPreference,
        startDate: order.startDate,
        deliveryDetails: order.deliveryDetails
      }

      const subscriptionResponse = await dispatch(
        createCustomerSubscription(subscriptionPayload)
      ).unwrap()

      const subscription = subscriptionResponse?.data?.subscription

      if (!subscription?._id) {
        throw new Error('Unable to create subscription. Please try again.')
      }

      // ======================================
      // STEP 3: CREATE RAZORPAY PAYMENT ORDER
      // ======================================

      const orderResponse = await dispatch(
        createCustomerPaymentOrder(subscription._id)
      ).unwrap()

      const razorpayDetails = orderResponse?.data?.razorpay

      if (
        !razorpayDetails?.key ||
        !razorpayDetails?.orderId ||
        !razorpayDetails?.amount
      ) {
        throw new Error('Unable to generate Razorpay payment order.')
      }

      // ======================================
      // STEP 4: RAZORPAY CHECKOUT OPTIONS
      // ======================================

      const options = {
        key: razorpayDetails.key,

        amount: razorpayDetails.amount,

        currency: razorpayDetails.currency,

        name: 'Utkalyn Kitchen',

        description: `Subscription - ${packageName}`,

        order_id: razorpayDetails.orderId,

        prefill: {
          name: delivery.fullName || '',
          email: delivery.email || '',
          contact: delivery.phone || ''
        },

        notes: {
          subscriptionId: subscription._id
        },

        theme: {
          color: '#e23744'
        },

        // ======================================
        // STEP 5: PAYMENT SUCCESS HANDLER
        // ======================================

        handler: async function (response) {
          try {
            const verificationResponse = await dispatch(
              verifyCustomerPayment({
                razorpay_order_id: response.razorpay_order_id,

                razorpay_payment_id: response.razorpay_payment_id,

                razorpay_signature: response.razorpay_signature
              })
            ).unwrap()

            if (
              !verificationResponse?.success ||
              verificationResponse?.data?.payment?.status !== 'paid' ||
              verificationResponse?.data?.subscription?.status !== 'active'
            ) {
              throw new Error(
                'Payment verification is not complete. Please contact support.'
              )
            }

            // ======================================
            // PAYMENT SUCCESS
            // ======================================

            toast.success('Payment successful! Your subscription is activated.')

            navigate('/customer/dashboard', {
              replace: true
            })
          } catch (error) {
            console.error('Payment verification error:', error)

            toast.error(
              typeof error === 'string'
                ? error
                : error?.message ||
                    'Payment verification failed. Please contact support.'
            )
          }
        },

        // ======================================
        // CHECKOUT MODAL DISMISS
        // ======================================

        modal: {
          ondismiss: function () {
            toast(
              'Payment window closed. Your subscription is still pending.',
              {
                icon: 'ℹ️',
                duration: 4500
              }
            )
          }
        }
      }

      // ======================================
      // STEP 6: INITIALIZE RAZORPAY
      // ======================================

      const razorpayInstance = new window.Razorpay(options)

      // ======================================
      // PAYMENT FAILED EVENT
      // ======================================

      razorpayInstance.on('payment.failed', function (response) {
        console.error('Razorpay payment failed:', response.error)

        toast.error(
          response.error?.description || 'Payment failed. Please try again.'
        )
      })

      // ======================================
      // OPEN CHECKOUT
      // ======================================

      razorpayInstance.open()
    } catch (error) {
      console.error('Payment initiation error:', error)

      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to initiate payment. Please try again.'
      )
    } finally {
      setCheckoutStarting(false)
    }
  }

  // ======================================
  // VALIDATE PAGE DATA
  // ======================================

  if (
    !location.state ||
    !order.deliveryDetails ||
    (!order.packageId && !order.packageName && !order.packageSnapshot?.name)
  ) {
    return (
      <main className='flex min-h-[70vh] items-center justify-center bg-[#FAF7F0] px-4'>
        <section className='w-full max-w-md rounded-3xl border border-[#f1e5dc] bg-white p-8 text-center shadow-sm'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#e23744]'>
            <CreditCard size={27} />
          </div>

          <h1 className='mt-5 text-xl font-extrabold text-[#242424]'>
            Payment details not found
          </h1>

          <p className='mt-2 text-sm leading-6 text-gray-500'>
            Please return to subscription confirmation and review your package
            and delivery address.
          </p>

          <button
            type='button'
            onClick={() => navigate('/customer/subscription/confirm')}
            className='mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#e23744] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#c92d3a]'
          >
            Back to Confirmation
            <ArrowRight size={17} />
          </button>
        </section>
      </main>
    )
  }

  // ======================================
  // MAIN UI
  // ======================================

  return (
    <>
      <SEO
        title='Secure Payment | Utkalyn Kitchen'
        description='Review your Utkalyn Kitchen subscription and continue to secure payment.'
        noIndex
      />

      <main className='min-h-screen bg-[#FAF7F0] pb-12'>
        {/* ======================================
            HEADER
        ====================================== */}

        <header className='border-b border-[#f0e6dd] bg-white'>
          <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-7'>
            <button
              type='button'
              onClick={() => navigate(-1)}
              disabled={isPaymentProcessing}
              className='inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#e23744] disabled:opacity-50'
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <div className='flex items-center gap-2 text-sm font-extrabold text-[#242424]'>
              <span className='flex h-8 w-8 items-center justify-center rounded-lg bg-[#e23744] text-white'>
                <Utensils size={17} />
              </span>
              Utkalyn Kitchen
            </div>

            <div className='flex items-center gap-1.5 text-xs font-semibold text-green-700'>
              <ShieldCheck size={16} />
              Secure
            </div>
          </div>
        </header>

        {/* ======================================
            PAGE CONTENT
        ====================================== */}

        <div className='mx-auto max-w-6xl px-4 pt-7 sm:px-7 sm:pt-10'>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className='mb-7'
          >
            <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-[#e23744]'>
              One last step
            </p>

            <h1 className='mt-2 text-2xl font-black tracking-tight text-[#242424] sm:text-4xl'>
              Complete your payment
            </h1>

            <p className='mt-2 max-w-2xl text-sm leading-6 text-gray-500'>
              Review your subscription and delivery details before proceeding to
              secure checkout.
            </p>
          </motion.div>

          <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'>
            {/* ======================================
                LEFT CONTENT
            ====================================== */}

            <div className='space-y-5'>
              {/* SUBSCRIPTION SUMMARY */}

              <section className='overflow-hidden rounded-2xl border border-[#f0e6dd] bg-white shadow-[0_5px_24px_rgba(0,0,0,0.04)]'>
                <div className='flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1ed] text-[#e23744]'>
                    <Package size={21} />
                  </div>

                  <div>
                    <h2 className='font-extrabold text-[#242424]'>
                      Subscription summary
                    </h2>

                    <p className='mt-0.5 text-xs text-gray-400'>
                      Your selected meal plan
                    </p>
                  </div>
                </div>

                <div className='p-5 sm:p-7'>
                  <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
                    <div>
                      <span className='inline-flex rounded-full bg-[#fff1ed] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#e23744]'>
                        {order.planType || 'Subscription'} plan
                      </span>

                      <h3 className='mt-3 text-xl font-black text-[#242424]'>
                        {packageName}
                      </h3>

                      <p className='mt-1 text-sm text-gray-500'>
                        {order.durationDays || 0} days subscription
                      </p>
                    </div>

                    <p className='text-2xl font-black text-[#242424]'>
                      {formatCurrency(amount, currency)}
                    </p>
                  </div>

                  <div className='my-5 border-t border-dashed border-gray-200' />

                  <div className='grid gap-4 sm:grid-cols-2'>
                    <InfoItem label='Food preference' value={foodLabel} />

                    <InfoItem label='Meal service' value={mealLabel} />

                    <InfoItem
                      label='Start date'
                      value={order.startDate || 'Not selected'}
                    />

                    <InfoItem
                      label='Duration'
                      value={`${order.durationDays || 0} days`}
                    />
                  </div>
                </div>
              </section>

              {/* DELIVERY ADDRESS */}

              <section className='overflow-hidden rounded-2xl border border-[#f0e6dd] bg-white shadow-[0_5px_24px_rgba(0,0,0,0.04)]'>
                <div className='flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7'>
                  <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1ed] text-[#e23744]'>
                    <MapPin size={21} />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <h2 className='font-extrabold text-[#242424]'>
                      Delivery address
                    </h2>

                    <p className='mt-0.5 text-xs text-gray-400'>
                      Address selected for this subscription
                    </p>
                  </div>

                  <span className='rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold text-green-700'>
                    Selected
                  </span>
                </div>

                <div className='p-5 sm:p-7'>
                  <div className='flex items-start gap-3'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F0] text-[#e23744]'>
                      <MapPin size={19} />
                    </div>

                    <div className='min-w-0'>
                      <div className='flex flex-wrap items-center gap-2'>
                        <h3 className='font-bold text-[#242424]'>
                          {delivery.fullName || 'Customer'}
                        </h3>

                        {delivery.addressType && (
                          <span className='rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600'>
                            {delivery.addressType}
                          </span>
                        )}
                      </div>

                      <p className='mt-2 text-sm leading-6 text-gray-600'>
                        {formatAddress(delivery)}
                      </p>

                      {delivery.phone && (
                        <p className='mt-2 text-xs font-semibold text-gray-500'>
                          Phone: {delivery.phone}
                        </p>
                      )}

                      {delivery.instructions && (
                        <p className='mt-2 rounded-lg bg-[#FAF7F0] p-3 text-xs leading-5 text-gray-600'>
                          <span className='font-bold'>
                            Delivery instructions:{' '}
                          </span>

                          {delivery.instructions}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* SECURITY MESSAGE */}

              <div className='flex items-start gap-3 rounded-xl border border-green-100 bg-green-50/70 p-4'>
                <ShieldCheck
                  size={19}
                  className='mt-0.5 shrink-0 text-green-700'
                />

                <p className='text-xs leading-5 text-green-800'>
                  Your payment will be processed through a secure payment
                  gateway. Do not share your UPI PIN, card PIN or OTP with
                  anyone.
                </p>
              </div>
            </div>

            {/* ======================================
                RIGHT SIDEBAR
            ====================================== */}

            <aside className='space-y-5 lg:sticky lg:top-6'>
              {/* PAYMENT SUMMARY */}

              <section className='overflow-hidden rounded-2xl border border-[#f0e6dd] bg-white shadow-[0_5px_24px_rgba(0,0,0,0.05)]'>
                <div className='bg-gradient-to-r from-[#e23744] to-[#f45b35] px-5 py-5 text-white'>
                  <p className='text-xs font-bold text-white/80'>
                    PAYMENT SUMMARY
                  </p>

                  <p className='mt-2 text-3xl font-black'>
                    {formatCurrency(amount, currency)}
                  </p>

                  <p className='mt-1 text-xs text-white/80'>
                    Total amount payable
                  </p>
                </div>

                <div className='space-y-4 p-5'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-gray-500'>Package amount</span>

                    <span className='font-bold text-[#242424]'>
                      {formatCurrency(amount, currency)}
                    </span>
                  </div>

                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-gray-500'>Delivery fee</span>

                    <span className='font-bold text-green-700'>Included</span>
                  </div>

                  <div className='border-t border-dashed border-gray-200 pt-4'>
                    <div className='flex items-center justify-between'>
                      <span className='font-extrabold text-[#242424]'>
                        Total
                      </span>

                      <span className='text-xl font-black text-[#242424]'>
                        {formatCurrency(amount, currency)}
                      </span>
                    </div>
                  </div>

                  {/* PAY BUTTON */}

                  <button
                    type='button'
                    onClick={handlePayNow}
                    disabled={amount <= 0 || isPaymentProcessing}
                    className='flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#e23744] px-5 py-4 text-sm font-extrabold text-white shadow-[0_7px_18px_rgba(226,55,68,0.22)] transition hover:bg-[#c92d3a] disabled:cursor-not-allowed disabled:opacity-50'
                  >
                    {isPaymentProcessing ? (
                      <>
                        <span className='h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent' />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Wallet size={18} />
                        Pay securely
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <div className='flex items-center justify-center gap-2 text-[11px] text-gray-400'>
                    <ShieldCheck size={14} />
                    Secure checkout
                  </div>
                </div>
              </section>

              {/* NEXT STEPS */}

              <section className='rounded-2xl border border-[#f0e6dd] bg-white p-5'>
                <div className='flex items-center gap-2 text-[#242424]'>
                  <Clock3 size={18} className='text-[#e23744]' />

                  <h3 className='text-sm font-extrabold'>What happens next?</h3>
                </div>

                <div className='mt-4 space-y-3'>
                  <SmallStep
                    title='Secure payment'
                    text='Complete payment using the available checkout methods.'
                  />

                  <SmallStep
                    title='Payment confirmation'
                    text='Your payment status will be verified.'
                  />

                  <SmallStep
                    title='Subscription activation'
                    text='Your meal subscription will activate after successful verification.'
                  />
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}

// ======================================
// INFO ITEM COMPONENT
// ======================================

const InfoItem = ({ label, value }) => (
  <div>
    <p className='text-xs text-gray-400'>{label}</p>

    <p className='mt-1 text-sm font-bold text-[#242424]'>{value}</p>
  </div>
)

// ======================================
// SMALL STEP COMPONENT
// ======================================

const SmallStep = ({ title, text }) => (
  <div className='flex gap-3'>
    <CheckCircle2 size={17} className='mt-0.5 shrink-0 text-green-600' />

    <div>
      <p className='text-xs font-bold text-[#242424]'>{title}</p>

      <p className='mt-0.5 text-xs leading-5 text-gray-500'>{text}</p>
    </div>
  </div>
)

export default SubscriptionPayment
