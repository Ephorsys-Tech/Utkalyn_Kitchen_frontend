import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import {
  ArrowLeft,
  Pencil,
  UserRound,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  CreditCard,
  History,
  Package,
  ChevronDown,
  Copy,
  Check
} from 'lucide-react'

import { fetchAdminCustomerDetails } from '../../redux/features/adminCustomer/adminCustomerThunk'
import { clearSelectedCustomer } from '../../redux/features/adminCustomer/adminCustomerSlice'

/* ---------- Helpers ---------- */

const formatDate = date => {
  if (!date) return 'Not available'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return 'Not available'

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const formatDateTime = date => {
  if (!date) return 'Not available'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return 'Not available'

  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatAmount = (amount, currency = 'INR') => {
  if (amount === null || amount === undefined) return 'Not available'

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency
  }).format(amount)
}

const STATUS_STYLES = {
  active: 'bg-green-100 text-green-700',
  paid: 'bg-green-100 text-green-700',
  completed: 'bg-green-100 text-green-700',
  processed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  created: 'bg-yellow-100 text-yellow-700',
  paused: 'bg-orange-100 text-orange-700',
  suspended: 'bg-orange-100 text-orange-700',
  failed: 'bg-red-100 text-red-700',
  cancelled: 'bg-red-100 text-red-700',
  blocked: 'bg-red-100 text-red-700',
  refunded: 'bg-purple-100 text-purple-700',
  partially_refunded: 'bg-purple-100 text-purple-700',
  expired: 'bg-gray-100 text-gray-700',
  inactive: 'bg-gray-100 text-gray-700'
}

const PAID_STATUSES = ['paid', 'completed', 'processed']

const getCustomerStatus = customer => {
  if (customer.isBlocked || customer.accountStatus === 'blocked')
    return { label: 'Blocked', className: STATUS_STYLES.blocked }
  if (customer.accountStatus === 'suspended')
    return { label: 'Suspended', className: STATUS_STYLES.suspended }
  if (customer.accountStatus === 'pending')
    return { label: 'Pending', className: STATUS_STYLES.pending }
  if (customer.isActive && customer.accountStatus === 'active')
    return { label: 'Active', className: STATUS_STYLES.active }
  return { label: 'Inactive', className: STATUS_STYLES.inactive }
}

/* ---------- Small reusable pieces ---------- */

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
      STATUS_STYLES[status] || 'bg-gray-100 text-gray-700'
    }`}
  >
    {(status || 'unknown').replaceAll('_', ' ')}
  </span>
)

// Label + value. Value na ho to halka grey "Not available"
const Detail = ({ label, value }) => {
  const empty = value === null || value === undefined || value === ''

  return (
    <div className='min-w-0'>
      <p className='text-xs text-gray-500'>{label}</p>
      <p
        className={`mt-0.5 break-words text-sm ${
          empty ? 'text-gray-400' : 'font-medium text-[#242424]'
        }`}
      >
        {empty ? 'Not available' : value}
      </p>
    </div>
  )
}

// Click pe text copy hota hai, 1.5s ke liye "Copied" dikhata hai
const CopyButton = ({ text, label = 'Copy' }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type='button'
      onClick={handleCopy}
      title={label}
      aria-label={label}
      className='inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-gray-500 transition hover:bg-[#FAF7F0] hover:text-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]'
    >
      {copied ? (
        <Check size={13} className='text-green-600' />
      ) : (
        <Copy size={13} />
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

const Card = ({ icon: Icon, title, children }) => (
  <section className='rounded-2xl bg-white p-5 shadow-sm md:p-6'>
    <div className='mb-5 flex items-center gap-3'>
      <div className='rounded-xl bg-red-50 p-2 text-[#B91C1C]'>
        <Icon size={19} />
      </div>
      <h3 className='text-base font-bold text-[#242424]'>{title}</h3>
    </div>
    {children}
  </section>
)

const VerificationItem = ({ label, ok, okText, notText }) => (
  <div className='flex items-center justify-between gap-3 py-3'>
    <span className='text-sm text-gray-700'>{label}</span>

    {ok ? (
      <span className='flex items-center gap-1 text-sm font-medium text-green-600'>
        <CheckCircle2 size={16} />
        {okText}
      </span>
    ) : (
      <span className='flex items-center gap-1 text-sm font-medium text-gray-500'>
        <XCircle size={16} />
        {notText}
      </span>
    )}
  </div>
)

const EmptyHistory = ({ message }) => (
  <div className='rounded-xl border border-dashed border-gray-200 px-4 py-10 text-center'>
    <History size={28} className='mx-auto text-gray-300' />
    <p className='mt-3 text-sm text-gray-500'>{message}</p>
  </div>
)

// Expand / collapse wrapper - list chhoti rehti hai, detail click pe khulti hai
const ExpandableItem = ({ summary, children }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className='rounded-xl border border-gray-100 transition hover:border-red-100'>
      <button
        type='button'
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        className='flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]'
      >
        <div className='min-w-0 flex-1'>{summary}</div>

        <ChevronDown
          size={18}
          className={`mt-1 shrink-0 text-gray-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className='border-t border-gray-100 p-4 pt-5'>{children}</div>
      )}
    </div>
  )
}

/* ---------- Subscriptions ---------- */

const SubscriptionList = ({ subscriptions = [] }) => {
  if (subscriptions.length === 0) {
    return (
      <EmptyHistory message='This customer has not purchased any subscription yet.' />
    )
  }

  return (
    <div className='space-y-3'>
      {subscriptions.map(subscription => {
        const total = Number(subscription.totalServiceDays) || 0
        const done = Number(subscription.completedServiceDays) || 0
        const progress = total > 0 ? Math.min(100, (done / total) * 100) : 0

        return (
          <ExpandableItem
            key={subscription._id}
            summary={
              <>
                <div className='flex flex-wrap items-center gap-2'>
                  <h4 className='font-bold text-[#242424]'>
                    {subscription.packageSnapshot?.name || 'Subscription'}
                  </h4>
                  <StatusBadge status={subscription.status} />
                  <StatusBadge status={subscription.paymentStatus} />
                </div>

                <p className='mt-1 text-sm capitalize text-gray-500'>
                  {subscription.packageSnapshot?.planType || 'Plan'} plan
                  {subscription.packageSnapshot?.mealPreference
                    ? ` · ${subscription.packageSnapshot.mealPreference}`
                    : ''}
                </p>

                <p className='mt-1 text-xs text-gray-500'>
                  {formatDate(subscription.startDate)} to{' '}
                  {formatDate(subscription.currentEndDate)}
                </p>

                {total > 0 && (
                  <div className='mt-3 max-w-sm'>
                    <div className='h-1.5 overflow-hidden rounded-full bg-gray-100'>
                      <div
                        className='h-full rounded-full bg-[#B91C1C]'
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className='mt-1 text-xs text-gray-500'>
                      {done} of {total} days completed
                    </p>
                  </div>
                )}
              </>
            }
          >
            <div className='grid grid-cols-2 gap-5 lg:grid-cols-4'>
              <Detail
                label='Package price'
                value={formatAmount(subscription.packageSnapshot?.price)}
              />
              <Detail
                label='Food preference'
                value={subscription.foodPreference}
              />
              <Detail
                label='Original end date'
                value={formatDate(subscription.originalEndDate)}
              />
              <Detail
                label='Current end date'
                value={formatDate(subscription.currentEndDate)}
              />
              <Detail
                label='Total service days'
                value={subscription.totalServiceDays}
              />
              <Detail
                label='Completed days'
                value={subscription.completedServiceDays}
              />
              <Detail
                label='Remaining days'
                value={subscription.remainingServiceDays}
              />
              <Detail
                label='Skip days used'
                value={subscription.skipUsage?.usedSkipDays ?? 0}
              />
              <Detail
                label='Extended days'
                value={subscription.skipUsage?.extendedDays ?? 0}
              />
              <Detail
                label='Purchased on'
                value={formatDateTime(subscription.createdAt)}
              />
              <Detail
                label='Last updated'
                value={formatDateTime(subscription.updatedAt)}
              />
            </div>

            {subscription.cancelledAt && (
              <div className='mt-5 rounded-lg bg-red-50 p-3'>
                <p className='text-sm font-semibold text-red-700'>
                  Cancelled on {formatDateTime(subscription.cancelledAt)}
                </p>

                {subscription.cancellationReason && (
                  <p className='mt-1 text-sm text-red-600'>
                    Reason: {subscription.cancellationReason}
                  </p>
                )}
              </div>
            )}

            <div className='mt-5 flex flex-wrap items-center gap-x-2 border-t border-gray-100 pt-3 text-xs text-gray-500'>
              <span className='break-all'>
                Subscription ID: {subscription._id}
              </span>
              <CopyButton
                text={subscription._id}
                label='Copy subscription ID'
              />
            </div>

            {subscription.paymentId && (
              <p className='mt-1 break-all text-xs text-gray-500'>
                Payment reference: {subscription.paymentId}
              </p>
            )}
          </ExpandableItem>
        )
      })}
    </div>
  )
}

/* ---------- Payments ---------- */

const PaymentList = ({ payments = [] }) => {
  if (payments.length === 0) {
    return <EmptyHistory message='No payments found for this customer.' />
  }

  return (
    <div className='space-y-3'>
      {payments.map(payment => (
        <ExpandableItem
          key={payment._id}
          summary={
            <div className='flex flex-col justify-between gap-2 sm:flex-row sm:items-start'>
              <div>
                <h4 className='font-bold text-[#242424]'>
                  {payment.packageSnapshot?.name || 'Package payment'}
                </h4>
                <p className='mt-1 text-xs text-gray-500'>
                  {formatDateTime(payment.createdAt)}
                </p>
              </div>

              <div className='flex items-center gap-3'>
                <span className='text-base font-bold text-[#B91C1C]'>
                  {formatAmount(payment.amount, payment.currency)}
                </span>
                <StatusBadge status={payment.status} />
              </div>
            </div>
          }
        >
          <div className='grid grid-cols-2 gap-5 lg:grid-cols-3'>
            <Detail label='Payment method' value={payment.paymentMethod} />
            <Detail label='Paid at' value={formatDateTime(payment.paidAt)} />
            <Detail label='Gateway' value={payment.paymentGateway} />
            <Detail
              label='Plan type'
              value={payment.packageSnapshot?.planType}
            />
            <Detail label='Receipt number' value={payment.receiptNumber} />
            <Detail label='Razorpay order ID' value={payment.razorpayOrderId} />
            <Detail
              label='Razorpay payment ID'
              value={payment.razorpayPaymentId}
            />
            {payment.failedAt && (
              <Detail
                label='Failed at'
                value={formatDateTime(payment.failedAt)}
              />
            )}
          </div>

          {payment.failureReason && (
            <div className='mt-5 rounded-lg bg-red-50 p-3'>
              <p className='text-sm font-semibold text-red-700'>
                Payment failed
              </p>
              <p className='mt-1 text-sm text-red-600'>
                {payment.failureReason}
              </p>
            </div>
          )}

          {payment.refund && (
            <div className='mt-5 rounded-lg bg-purple-50 p-4'>
              <h5 className='text-sm font-semibold text-purple-800'>Refund</h5>

              <div className='mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3'>
                <Detail
                  label='Amount'
                  value={formatAmount(payment.refund.amount, payment.currency)}
                />
                <Detail label='Status' value={payment.refund.status} />
                <Detail
                  label='Refunded at'
                  value={formatDateTime(payment.refund.refundedAt)}
                />
              </div>

              {payment.refund.refundId && (
                <p className='mt-3 break-all text-xs text-purple-700'>
                  Refund ID: {payment.refund.refundId}
                </p>
              )}
            </div>
          )}

          <div className='mt-5 flex flex-wrap items-center gap-x-2 border-t border-gray-100 pt-3 text-xs text-gray-500'>
            <span className='break-all'>Payment ID: {payment._id}</span>
            <CopyButton text={payment._id} label='Copy payment ID' />
          </div>

          {payment.subscriptionId && (
            <p className='mt-1 break-all text-xs text-gray-500'>
              Subscription reference: {payment.subscriptionId}
            </p>
          )}
        </ExpandableItem>
      ))}
    </div>
  )
}

/* ---------- Main ---------- */

const AdminCustomerDetails = () => {
  const { customerId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [tab, setTab] = useState('overview')

  const {
    selectedCustomer,
    subscriptionHistory = [],
    paymentHistory = [],
    detailsLoading,
    detailsError
  } = useSelector(state => state.adminCustomer)

  useEffect(() => {
    if (customerId) {
      dispatch(fetchAdminCustomerDetails(customerId))
    }

    return () => {
      dispatch(clearSelectedCustomer())
    }
  }, [dispatch, customerId])

  if (detailsLoading) {
    return (
      <div className='flex min-h-[60vh] items-center justify-center'>
        <div className='text-center'>
          <Loader2 size={34} className='mx-auto animate-spin text-[#B91C1C]' />
          <p className='mt-4 text-sm text-gray-500'>Loading customer...</p>
        </div>
      </div>
    )
  }

  if (detailsError || !selectedCustomer) {
    return (
      <div className='flex min-h-[60vh] flex-col items-center justify-center px-4 text-center'>
        <AlertCircle size={42} className='text-red-500' />

        <h2 className='mt-4 text-xl font-bold text-[#242424]'>
          Customer not found
        </h2>

        <p className='mt-2 text-sm text-gray-500'>
          {detailsError || 'We could not load this customer. Please try again.'}
        </p>

        <div className='mt-5 flex gap-3'>
          <button
            onClick={() => dispatch(fetchAdminCustomerDetails(customerId))}
            className='cursor-pointer rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50'
          >
            Try again
          </button>
          <button
            onClick={() => navigate('/admin/customers')}
            className='cursor-pointer rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800'
          >
            Back to customers
          </button>
        </div>
      </div>
    )
  }

  const customer = selectedCustomer
  const status = getCustomerStatus(customer)
  const address = customer.address || {}

  const fullAddress = [
    address.houseNo,
    address.street,
    address.landmark,
    address.city,
    address.state,
    address.pincode
  ]
    .filter(Boolean)
    .join(', ')

  // Summary numbers
  const activeSubscriptions = subscriptionHistory.filter(
    item => item.status === 'active'
  ).length

  const totalPaid = paymentHistory
    .filter(item => PAID_STATUSES.includes(item.status))
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0)

  const tabs = [
    { id: 'overview', label: 'Overview' },
    {
      id: 'subscriptions',
      label: 'Subscriptions',
      count: subscriptionHistory.length
    },
    { id: 'payments', label: 'Payments', count: paymentHistory.length }
  ]

  return (
    <div className='min-h-screen bg-[#FAF7F0] p-4 md:p-6'>
      <div className='mx-auto max-w-6xl space-y-5'>
        {/* Top bar */}
        <div className='flex items-center justify-between gap-3'>
          <button
            onClick={() => navigate('/admin/customers')}
            className='flex cursor-pointer items-center gap-2 rounded-lg py-1 pr-2 text-sm font-medium text-gray-500 transition hover:text-[#B91C1C]'
          >
            <ArrowLeft size={17} />
            Customers
          </button>

          <button
            onClick={() => navigate(`/admin/customers/${customerId}/edit`)}
            className='flex cursor-pointer items-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2'
          >
            <Pencil size={16} />
            Edit customer
          </button>
        </div>

        {/* Profile summary */}
        <div className='rounded-2xl bg-white p-5 shadow-sm md:p-6'>
          <div className='flex flex-col gap-5 sm:flex-row sm:items-center'>
            <div className='flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#FAF7F0]'>
              {customer.profileImage?.url ? (
                <img
                  src={customer.profileImage.url}
                  alt={customer.fullName || 'Customer'}
                  className='h-full w-full object-cover'
                />
              ) : (
                <UserRound size={36} className='text-[#B91C1C]' />
              )}
            </div>

            <div className='min-w-0 flex-1'>
              <div className='flex flex-wrap items-center gap-3'>
                <h1 className='text-xl font-bold text-[#242424] md:text-2xl'>
                  {customer.fullName || 'Unnamed customer'}
                </h1>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                >
                  {status.label}
                </span>
              </div>

              {/* Tap-to-call / tap-to-mail */}
              <div className='mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm'>
                {customer.phone && (
                  <a
                    href={`tel:${customer.phone}`}
                    className='flex cursor-pointer items-center gap-1.5 text-gray-600 hover:text-[#B91C1C]'
                  >
                    <Phone size={14} />
                    {customer.phone}
                  </a>
                )}

                {customer.email && (
                  <a
                    href={`mailto:${customer.email}`}
                    className='flex cursor-pointer items-center gap-1.5 break-all text-gray-600 hover:text-[#B91C1C]'
                  >
                    <Mail size={14} />
                    {customer.email}
                  </a>
                )}
              </div>

              <div className='mt-2 flex flex-wrap items-center gap-x-1 text-xs text-gray-500'>
                <span className='break-all'>ID: {customer._id}</span>
                <CopyButton text={customer._id} label='Copy customer ID' />
              </div>
            </div>
          </div>

          {/* Quick numbers */}
          <dl className='mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 lg:grid-cols-4'>
            <Detail
              label='Registered on'
              value={formatDate(customer.createdAt)}
            />
            <Detail
              label='Last login'
              value={formatDateTime(customer.lastLogin)}
            />
            <Detail
              label='Subscriptions'
              value={`${subscriptionHistory.length} total, ${activeSubscriptions} active`}
            />
            <Detail label='Total paid' value={formatAmount(totalPaid)} />
          </dl>
        </div>

        {/* Tabs */}
        <div
          role='tablist'
          aria-label='Customer sections'
          className='flex gap-1 overflow-x-auto border-b border-[#E8DFD1]'
        >
          {tabs.map(item => {
            const active = tab === item.id

            return (
              <button
                key={item.id}
                role='tab'
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`-mb-px flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition focus-visible:outline-none ${
                  active
                    ? 'border-[#B91C1C] text-[#B91C1C]'
                    : 'border-transparent text-gray-500 hover:text-[#242424]'
                }`}
              >
                {item.label}
                {item.count !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active ? 'bg-red-50' : 'bg-gray-100'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Tab content */}
        {tab === 'overview' && (
          <div className='grid grid-cols-1 gap-5 lg:grid-cols-2'>
            <Card icon={UserRound} title='Contact details'>
              <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
                <Detail label='Full name' value={customer.fullName} />
                <Detail label='Email' value={customer.email} />
                <Detail label='Phone' value={customer.phone} />
                <Detail label='Alternative phone' value={customer.altPhone} />
              </div>
            </Card>

            <Card icon={MapPin} title='Delivery address'>
              <div className='space-y-5'>
                <Detail label='Address' value={fullAddress} />

                <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
                  <Detail
                    label='Address type'
                    value={
                      address.addressType
                        ? address.addressType.charAt(0).toUpperCase() +
                          address.addressType.slice(1)
                        : ''
                    }
                  />
                  <Detail
                    label='Delivery instructions'
                    value={address.instructions}
                  />
                </div>
              </div>
            </Card>

            <Card icon={ShieldCheck} title='Account'>
              <div className='divide-y divide-gray-100'>
                <VerificationItem
                  label='Email'
                  ok={customer.isEmailVerified}
                  okText='Verified'
                  notText='Not verified'
                />
                <VerificationItem
                  label='Phone'
                  ok={customer.isPhoneVerified}
                  okText='Verified'
                  notText='Not verified'
                />
                <VerificationItem
                  label='Account'
                  ok={customer.isActive}
                  okText='Active'
                  notText='Inactive'
                />
                <VerificationItem
                  label='Access'
                  ok={!customer.isBlocked}
                  okText='Allowed'
                  notText='Blocked'
                />
              </div>

              <div className='mt-4'>
                <Detail
                  label='Account status'
                  value={
                    customer.accountStatus
                      ? customer.accountStatus.charAt(0).toUpperCase() +
                        customer.accountStatus.slice(1)
                      : ''
                  }
                />
              </div>
            </Card>
          </div>
        )}

        {tab === 'subscriptions' && (
          <Card icon={Package} title='Subscription history'>
            <SubscriptionList subscriptions={subscriptionHistory} />
          </Card>
        )}

        {tab === 'payments' && (
          <Card icon={CreditCard} title='Payment history'>
            <PaymentList payments={paymentHistory} />
          </Card>
        )}
      </div>
    </div>
  )
}

export default AdminCustomerDetails
