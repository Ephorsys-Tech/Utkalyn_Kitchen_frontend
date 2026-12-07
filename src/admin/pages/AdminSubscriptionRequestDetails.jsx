import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Package,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  CreditCard,
  FileText,
  RefreshCw,
  MessageSquare,
  Truck,
  ClipboardCheck,
  AlertCircle
} from 'lucide-react'

import {
  fetchAdminSubscriptionRequestDetails,
  contactSubscriptionCustomer,
  verifySubscriptionRequest,
  updateSubscriptionDelivery,
  approveSubscriptionRequest,
  suggestSubscriptionAlternative,
  rejectSubscriptionRequest,
  sendSubscriptionPaymentRequest
} from '../../redux/features/adminSubscriptionRequest/adminSubscriptionRequestThunk'

import { clearSelectedSubscriptionRequest } from '../../redux/features/adminSubscriptionRequest/adminSubscriptionRequestSlice'
import api from '../../redux/services/api'

const statusStyles = {
  new_lead: 'bg-blue-50 text-blue-700',
  contact_pending: 'bg-yellow-50 text-yellow-700',
  verification_in_progress: 'bg-purple-50 text-purple-700',
  details_updated: 'bg-indigo-50 text-indigo-700',
  delivery_feasibility_pending: 'bg-orange-50 text-orange-700',
  approved: 'bg-green-50 text-green-700',
  alternative_suggested: 'bg-cyan-50 text-cyan-700',
  rejected: 'bg-red-50 text-red-700',
  payment_requested: 'bg-amber-50 text-amber-700',
  payment_completed: 'bg-emerald-50 text-emerald-700',
  converted: 'bg-green-100 text-green-800'
}

const formatStatus = (status = '') =>
  status
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const formatDate = date => {
  if (!date) return '—'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return date

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

const formatDateTime = date => {
  if (!date) return '—'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return '—'

  return parsed.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const InfoItem = ({ label, value }) => (
  <div className='min-w-0'>
    <p className='text-xs font-medium text-gray-400'>{label}</p>
    <p className='mt-1 break-words text-sm font-semibold text-gray-800'>
      {value || '—'}
    </p>
  </div>
)

const Section = ({ title, icon: Icon, children, action }) => (
  <section className='overflow-hidden rounded-2xl border border-[#F0E8DF] bg-white shadow-sm'>
    <div className='flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4'>
      <div className='flex items-center gap-2'>
        {Icon && <Icon size={19} className='text-red-700' />}
        <h2 className='font-bold text-[#292524]'>{title}</h2>
      </div>
      {action}
    </div>
    <div className='p-5'>{children}</div>
  </section>
)

const ActionButton = ({
  children,
  onClick,
  disabled,
  color = 'red',
  type = 'button'
}) => {
  const styles = {
    red: 'bg-red-700 hover:bg-red-800 text-white',
    green: 'bg-green-700 hover:bg-green-800 text-white',
    blue: 'bg-blue-700 hover:bg-blue-800 text-white',
    gray: 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50',
    orange: 'bg-orange-600 hover:bg-orange-700 text-white'
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[color]}`}
    >
      {children}
    </button>
  )
}

const AdminSubscriptionRequestDetails = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    selectedRequest,
    detailsLoading,
    detailsError,
    actionLoading,
    actionError
  } = useSelector(state => state.adminSubscriptionRequest || {})

  const [adminRemarks, setAdminRemarks] = useState('')
  const [availablePackages, setAvailablePackages] = useState([])
  const [packagesLoading, setPackagesLoading] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')

  const [verifiedDetails, setVerifiedDetails] = useState({})
  const [verifiedPackage, setVerifiedPackage] = useState({
    packageId: '',
    packageName: '',
    price: '',
    durationDays: ''
  })

  const [deliveryFeasibility, setDeliveryFeasibility] = useState('pending')

  const [alternative, setAlternative] = useState({
    packageId: '',
    packageName: '',
    suggestedLocation: '',
    remarks: ''
  })

  useEffect(() => {
    if (!id) return

    dispatch(fetchAdminSubscriptionRequestDetails(id))

    return () => {
      dispatch(clearSelectedSubscriptionRequest())
    }
  }, [dispatch, id])

  // Fetch all active meal plans for the package dropdown.
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setPackagesLoading(true)

        const response = await api.get('/packages?isActive=true', {
          withCredentials: true
        })

        const result = response.data?.data || response.data
        const packages = Array.isArray(result)
          ? result
          : result?.packages || result?.data || []

        setAvailablePackages(packages)
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Unable to fetch meal plans.'
        )
      } finally {
        setPackagesLoading(false)
      }
    }

    fetchPackages()
  }, [])

  const handleVerifiedPackageSelect = packageId => {
    const selected = availablePackages.find(item => item._id === packageId)

    if (!selected) return

    setVerifiedPackage({
      packageId: selected._id,
      packageName: selected.name || '',
      price: selected.price ?? '',
      durationDays: selected.durationDays ?? ''
    })
  }

  const handleAlternativePackageSelect = packageId => {
    const selected = availablePackages.find(item => item._id === packageId)

    setAlternative(prev => ({
      ...prev,
      packageId: selected?._id || '',
      packageName: selected?.name || ''
    }))
  }

  useEffect(() => {
    if (!selectedRequest) return

    const requested = selectedRequest.requestedDeliveryDetails || {}
    const verified = selectedRequest.verifiedDeliveryDetails || {}

    setVerifiedDetails({
      fullName: verified.fullName ?? requested.fullName ?? '',
      phone: verified.phone ?? requested.phone ?? '',
      email: verified.email ?? requested.email ?? '',
      houseNo: verified.houseNo ?? requested.houseNo ?? '',
      street: verified.street ?? requested.street ?? '',
      landmark: verified.landmark ?? requested.landmark ?? '',
      addressType: verified.addressType ?? requested.addressType ?? 'Home',
      city: verified.city ?? requested.city ?? '',
      state: verified.state ?? requested.state ?? '',
      pincode: verified.pincode ?? requested.pincode ?? '',
      instructions: verified.instructions ?? requested.instructions ?? ''
    })

    const packageSnapshot = selectedRequest.packageSnapshot || {}
    const verifiedPkg = selectedRequest.verifiedPackage || {}

    setVerifiedPackage({
      packageId: verifiedPkg.packageId || selectedRequest.package?._id || '',
      packageName: verifiedPkg.packageName || packageSnapshot.name || '',
      price: verifiedPkg.price ?? packageSnapshot.price ?? '',
      durationDays:
        verifiedPkg.durationDays ?? packageSnapshot.durationDays ?? ''
    })

    setDeliveryFeasibility(selectedRequest.deliveryFeasibility || 'pending')

    setAdminRemarks(selectedRequest.adminRemarks || '')
    setRejectionReason(selectedRequest.rejectionReason || '')
  }, [selectedRequest])

  const request = selectedRequest
  const customer = request?.customer || {}
  const packageInfo = request?.package || {}
  const packageSnapshot = request?.packageSnapshot || {}
  const requestedAddress = request?.requestedDeliveryDetails || {}
  const payment = request?.paymentId || {}
  const alternativeInfo = request?.alternativeSuggestion || {}

  const isTerminal = ['rejected', 'converted', 'payment_completed'].includes(
    request?.status
  )

  const handleAction = async (thunk, data = {}, successMessage) => {
    if (!id) return

    try {
      await dispatch(
        thunk({
          requestId: id,
          data
        })
      ).unwrap()

      toast.success(successMessage || 'Request updated successfully.')

      // Refresh details after a successful action.
      await dispatch(fetchAdminSubscriptionRequestDetails(id))
    } catch (error) {
      toast.error(
        typeof error === 'string'
          ? error
          : error?.message || 'Unable to update request.'
      )
    }
  }

  const handleVerify = () => {
    if (
      !verifiedDetails.fullName ||
      !verifiedDetails.phone ||
      !verifiedDetails.city ||
      !verifiedDetails.pincode
    ) {
      toast.error('Please complete the required delivery details.')
      return
    }

    if (
      !verifiedPackage.packageId ||
      !verifiedPackage.packageName ||
      verifiedPackage.price === '' ||
      verifiedPackage.durationDays === ''
    ) {
      toast.error('Please verify package name, price and duration.')
      return
    }

    handleAction(
      verifySubscriptionRequest,
      {
        verifiedDeliveryDetails: verifiedDetails,
        verifiedPackage: {
          ...verifiedPackage,
          price: Number(verifiedPackage.price),
          durationDays: Number(verifiedPackage.durationDays)
        },
        adminRemarks
      },
      'Customer details verified successfully.'
    )
  }

  const handleDeliveryUpdate = () => {
    handleAction(
      updateSubscriptionDelivery,
      {
        deliveryFeasibility,
        adminRemarks
      },
      'Delivery feasibility updated.'
    )
  }

  const handleApprove = () => {
    if (deliveryFeasibility !== 'possible') {
      toast.error('Please mark delivery as possible before approval.')
      return
    }

    if (!request?.verifiedDeliveryDetails?.fullName) {
      toast.error('Please verify customer details before approval.')
      return
    }

    if (!window.confirm('Are you sure you want to approve this request?')) {
      return
    }

    handleAction(
      approveSubscriptionRequest,
      { adminRemarks },
      'Subscription request approved.'
    )
  }

  const handleAlternative = () => {
    if (!alternative.packageName && !alternative.suggestedLocation) {
      toast.error('Enter an alternative package or location.')
      return
    }

    handleAction(
      suggestSubscriptionAlternative,
      {
        packageId: alternative.packageId || null,
        packageName: alternative.packageName,
        suggestedLocation: alternative.suggestedLocation,
        remarks: alternative.remarks,
        adminRemarks
      },
      'Alternative suggestion saved.'
    )
  }

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      toast.error('Please enter a rejection reason.')
      return
    }

    if (!window.confirm('Are you sure you want to reject this request?')) {
      return
    }

    handleAction(
      rejectSubscriptionRequest,
      {
        rejectionReason: rejectionReason.trim(),
        adminRemarks
      },
      'Request rejected.'
    )
  }

  const handlePaymentRequest = () => {
    if (!window.confirm('Send payment request to this customer?')) {
      return
    }

    handleAction(
      sendSubscriptionPaymentRequest,
      { adminRemarks },
      'Payment request action completed.'
    )
  }

  const handleContact = () => {
    handleAction(
      contactSubscriptionCustomer,
      { adminRemarks },
      'Customer marked as contacted.'
    )
  }

  const updateVerifiedField = (field, value) => {
    setVerifiedDetails(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const updatePackageField = (field, value) => {
    setVerifiedPackage(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (detailsLoading && !request) {
    return (
      <div className='flex min-h-screen items-center justify-center bg-[#FAF8F5]'>
        <div className='h-10 w-10 animate-spin rounded-full border-4 border-red-100 border-t-red-700' />
      </div>
    )
  }

  if (detailsError && !request) {
    return (
      <div className='flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] p-5'>
        <AlertCircle size={42} className='text-red-600' />
        <h2 className='mt-3 font-bold text-gray-800'>Unable to load request</h2>
        <p className='mt-2 text-sm text-red-600'>{detailsError}</p>
        <div className='mt-5 flex gap-3'>
          <ActionButton color='gray' onClick={() => navigate(-1)}>
            Go Back
          </ActionButton>
          <ActionButton
            onClick={() => dispatch(fetchAdminSubscriptionRequestDetails(id))}
          >
            <RefreshCw size={15} /> Retry
          </ActionButton>
        </div>
      </div>
    )
  }

  if (!request) return null

  return (
    <div className='min-h-screen bg-[#FAF8F5] p-4 sm:p-6 lg:p-8'>
      {/* Header */}
      <div className='mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <button
            type='button'
            onClick={() => navigate('/admin/subscription-requests')}
            className='mb-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-500 hover:text-red-700'
          >
            <ArrowLeft size={17} /> Back to Requests
          </button>

          <h1 className='text-2xl font-bold text-[#292524]'>
            Subscription Request Details
          </h1>

          <p className='mt-1 text-sm text-gray-500'>
            Request ID: {request._id}
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <span
            className={`rounded-full px-4 py-2 text-xs font-bold ${
              statusStyles[request.status] || 'bg-gray-100 text-gray-700'
            }`}
          >
            {formatStatus(request.status)}
          </span>

          <ActionButton
            color='gray'
            onClick={() => dispatch(fetchAdminSubscriptionRequestDetails(id))}
            disabled={detailsLoading}
          >
            <RefreshCw
              size={15}
              className={detailsLoading ? 'animate-spin' : ''}
            />
            Refresh
          </ActionButton>
        </div>
      </div>

      {actionError && (
        <div className='mb-5 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700'>
          <AlertCircle size={18} className='mt-0.5 shrink-0' />
          {actionError}
        </div>
      )}

      {/* Summary cards */}
      <div className='mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {[
          {
            label: 'Customer',
            value: customer.name || requestedAddress.fullName || '—',
            icon: User
          },
          {
            label: 'Package',
            value: packageInfo.name || packageSnapshot.name || '—',
            icon: Package
          },
          {
            label: 'Start Date',
            value: formatDate(request.startDate),
            icon: CalendarDays
          },
          {
            label: 'Package Price',
            value: `${packageSnapshot.currency || 'INR'} ${
              request.verifiedPackage?.price ?? packageSnapshot.price ?? '—'
            }`,
            icon: CreditCard
          }
        ].map(item => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className='rounded-2xl border border-[#F0E8DF] bg-white p-5 shadow-sm'
            >
              <div className='flex items-center gap-3'>
                <div className='rounded-xl bg-red-50 p-3 text-red-700'>
                  <Icon size={21} />
                </div>
                <div className='min-w-0'>
                  <p className='text-xs text-gray-400'>{item.label}</p>
                  <p className='mt-1 truncate font-bold text-gray-800'>
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className='grid grid-cols-1 items-start gap-6 xl:grid-cols-3'>
        {/* Main column */}
        <div className='space-y-6 xl:col-span-2'>
          {/* Customer information */}
          <Section title='Customer Information' icon={User}>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              <InfoItem label='Customer ID' value={customer.customerId} />
              <InfoItem
                label='Full Name'
                value={customer.name || requestedAddress.fullName}
              />
              <InfoItem
                label='Phone Number'
                value={customer.phone || requestedAddress.phone}
              />
              <InfoItem
                label='Email Address'
                value={customer.email || requestedAddress.email}
              />
              <InfoItem
                label='Request Submitted'
                value={formatDateTime(request.createdAt)}
              />
              <InfoItem
                label='Last Updated'
                value={formatDateTime(request.updatedAt)}
              />
            </div>

            <div className='mt-5 flex flex-wrap gap-3'>
              {(customer.phone || requestedAddress.phone) && (
                <a
                  href={`tel:${customer.phone || requestedAddress.phone}`}
                  className='inline-flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-100'
                >
                  <Phone size={15} /> Call Customer
                </a>
              )}

              {(customer.email || requestedAddress.email) && (
                <a
                  href={`mailto:${customer.email || requestedAddress.email}`}
                  className='inline-flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100'
                >
                  <Mail size={15} /> Email Customer
                </a>
              )}

              {!isTerminal &&
                request.status !== 'payment_requested' &&
                request.status !== 'payment_completed' && (
                  <ActionButton
                    color='blue'
                    disabled={actionLoading}
                    onClick={handleContact}
                  >
                    <Phone size={15} /> Mark Contacted
                  </ActionButton>
                )}
            </div>
          </Section>

          {/* Package details */}
          <Section title='Requested Package Details' icon={Package}>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              <InfoItem
                label='Package Name'
                value={packageInfo.name || packageSnapshot.name}
              />
              <InfoItem
                label='Plan Type'
                value={formatStatus(packageSnapshot.planType)}
              />
              <InfoItem
                label='Food Preference'
                value={formatStatus(request.foodPreference)}
              />
              <InfoItem
                label='Meal Preference'
                value={formatStatus(packageSnapshot.mealPreference)}
              />
              <InfoItem
                label='Duration'
                value={
                  packageSnapshot.durationDays
                    ? `${packageSnapshot.durationDays} Days`
                    : '—'
                }
              />
              <InfoItem
                label='Requested Price'
                value={
                  packageSnapshot.price != null
                    ? `${packageSnapshot.currency || 'INR'} ${
                        packageSnapshot.price
                      }`
                    : '—'
                }
              />
              <InfoItem
                label='Start Date'
                value={formatDate(request.startDate)}
              />
            </div>
          </Section>

          {/* Requested address */}
          <Section title='Requested Delivery Details' icon={MapPin}>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              <InfoItem label='Full Name' value={requestedAddress.fullName} />
              <InfoItem label='Phone' value={requestedAddress.phone} />
              <InfoItem label='Email' value={requestedAddress.email} />
              <InfoItem
                label='House / Flat No.'
                value={requestedAddress.houseNo}
              />
              <InfoItem label='Street' value={requestedAddress.street} />
              <InfoItem label='Landmark' value={requestedAddress.landmark} />
              <InfoItem
                label='Address Type'
                value={requestedAddress.addressType}
              />
              <InfoItem label='City' value={requestedAddress.city} />
              <InfoItem label='State' value={requestedAddress.state} />
              <InfoItem label='PIN Code' value={requestedAddress.pincode} />
            </div>

            {requestedAddress.instructions && (
              <div className='mt-5 rounded-xl bg-[#FAF8F5] p-4'>
                <p className='text-xs font-semibold text-gray-400'>
                  Delivery Instructions
                </p>
                <p className='mt-1 text-sm text-gray-700'>
                  {requestedAddress.instructions}
                </p>
              </div>
            )}
          </Section>

          {/* Verify customer details */}
          <Section
            title='Verify & Update Customer Details'
            icon={ClipboardCheck}
          >
            <p className='mb-5 text-sm text-gray-500'>
              Verify the information with the customer. You can edit the
              delivery details and package before approval.
            </p>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              {[
                ['fullName', 'Full Name'],
                ['phone', 'Phone Number'],
                ['email', 'Email Address'],
                ['houseNo', 'House / Flat No.'],
                ['street', 'Street'],
                ['landmark', 'Landmark'],
                ['city', 'City'],
                ['state', 'State'],
                ['pincode', 'PIN Code']
              ].map(([field, label]) => (
                <div key={field}>
                  <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                    {label}
                  </label>
                  <input
                    type='text'
                    value={verifiedDetails[field] || ''}
                    onChange={e => updateVerifiedField(field, e.target.value)}
                    disabled={isTerminal || actionLoading}
                    className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                  />
                </div>
              ))}

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Address Type
                </label>
                <select
                  value={verifiedDetails.addressType || 'Home'}
                  onChange={e =>
                    updateVerifiedField('addressType', e.target.value)
                  }
                  disabled={isTerminal || actionLoading}
                  className='w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                >
                  <option value='Home'>Home</option>
                  <option value='Work'>Work</option>
                  <option value='Other'>Other</option>
                </select>
              </div>

              <div className='sm:col-span-2'>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Delivery Instructions
                </label>
                <textarea
                  rows={2}
                  value={verifiedDetails.instructions || ''}
                  onChange={e =>
                    updateVerifiedField('instructions', e.target.value)
                  }
                  disabled={isTerminal || actionLoading}
                  className='w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>
            </div>

            <div className='my-6 border-t border-gray-100' />

            <h3 className='mb-4 font-semibold text-gray-800'>
              Verify Package & Pricing
            </h3>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
              <div className='sm:col-span-3'>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Select Meal Plan
                </label>
                <select
                  value={verifiedPackage.packageId || ''}
                  onChange={e => handleVerifiedPackageSelect(e.target.value)}
                  disabled={isTerminal || actionLoading || packagesLoading}
                  className='w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                >
                  <option value=''>
                    {packagesLoading
                      ? 'Loading meal plans...'
                      : 'Select Meal Plan'}
                  </option>
                  {availablePackages.map(item => (
                    <option key={item._id} value={item._id}>
                      {item.name} | {item.foodPreference || '—'} |{' '}
                      {item.mealPreference || '—'} | {item.durationDays || '—'}{' '}
                      Days | ₹{item.price ?? '—'}
                    </option>
                  ))}
                </select>
                {!packagesLoading && availablePackages.length === 0 && (
                  <p className='mt-2 text-xs text-red-600'>
                    No active meal plans found. Check the package API endpoint
                    and active filter.
                  </p>
                )}
              </div>

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Package Name
                </label>
                <input
                  value={verifiedPackage.packageName}
                  onChange={e =>
                    updatePackageField('packageName', e.target.value)
                  }
                  disabled={isTerminal || actionLoading}
                  className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Verified Price (₹)
                </label>
                <input
                  type='number'
                  min='0'
                  value={verifiedPackage.price}
                  onChange={e => updatePackageField('price', e.target.value)}
                  disabled={isTerminal || actionLoading}
                  className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Duration (Days)
                </label>
                <input
                  type='number'
                  min='1'
                  value={verifiedPackage.durationDays}
                  onChange={e =>
                    updatePackageField('durationDays', e.target.value)
                  }
                  disabled={isTerminal || actionLoading}
                  className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>
            </div>

            <div className='mt-5 flex justify-end'>
              <ActionButton
                onClick={handleVerify}
                disabled={actionLoading || isTerminal}
                color='blue'
              >
                <ClipboardCheck size={16} />
                Save Verified Details
              </ActionButton>
            </div>
          </Section>

          {/* Delivery feasibility */}
          <Section title='Delivery Feasibility' icon={Truck}>
            <p className='mb-4 text-sm text-gray-500'>
              Confirm whether your kitchen can deliver to the customer's
              verified address.
            </p>

            <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
              {[
                {
                  value: 'pending',
                  label: 'Pending',
                  icon: Clock,
                  color: 'orange'
                },
                {
                  value: 'possible',
                  label: 'Delivery Possible',
                  icon: CheckCircle2,
                  color: 'green'
                },
                {
                  value: 'not_possible',
                  label: 'Not Possible',
                  icon: XCircle,
                  color: 'red'
                }
              ].map(option => {
                const Icon = option.icon
                const selected = deliveryFeasibility === option.value

                return (
                  <button
                    key={option.value}
                    type='button'
                    disabled={isTerminal || actionLoading}
                    onClick={() => setDeliveryFeasibility(option.value)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      selected
                        ? 'border-red-300 bg-red-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={
                        option.color === 'green'
                          ? 'text-green-600'
                          : option.color === 'red'
                          ? 'text-red-600'
                          : 'text-orange-600'
                      }
                    />
                    <span className='text-sm font-semibold text-gray-700'>
                      {option.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className='mt-5 flex justify-end'>
              <ActionButton
                color='orange'
                disabled={actionLoading || isTerminal}
                onClick={handleDeliveryUpdate}
              >
                <Truck size={16} /> Update Feasibility
              </ActionButton>
            </div>
          </Section>

          {/* Alternative suggestion */}
          <Section title='Suggest Alternative' icon={RefreshCw}>
            <p className='mb-4 text-sm text-gray-500'>
              If the requested plan or location is not feasible, suggest another
              option.
            </p>

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Select Alternative Meal Plan
                </label>
                <select
                  value={alternative.packageId || ''}
                  onChange={e => handleAlternativePackageSelect(e.target.value)}
                  disabled={isTerminal || actionLoading || packagesLoading}
                  className='w-full cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                >
                  <option value=''>Select alternative plan</option>
                  {availablePackages.map(item => (
                    <option key={item._id} value={item._id}>
                      {item.name} | {item.foodPreference || '—'} |{' '}
                      {item.mealPreference || '—'} | ₹{item.price ?? '—'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Alternative Package Name
                </label>
                <input
                  value={alternative.packageName}
                  onChange={e =>
                    setAlternative(prev => ({
                      ...prev,
                      packageName: e.target.value
                    }))
                  }
                  disabled={isTerminal || actionLoading}
                  placeholder='Enter alternative package'
                  className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>

              <div>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Suggested Location
                </label>
                <input
                  value={alternative.suggestedLocation}
                  onChange={e =>
                    setAlternative(prev => ({
                      ...prev,
                      suggestedLocation: e.target.value
                    }))
                  }
                  disabled={isTerminal || actionLoading}
                  placeholder='Enter serviceable location'
                  className='w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>

              <div className='sm:col-span-2'>
                <label className='mb-1.5 block text-xs font-semibold text-gray-600'>
                  Alternative Remarks
                </label>
                <textarea
                  rows={3}
                  value={alternative.remarks}
                  onChange={e =>
                    setAlternative(prev => ({
                      ...prev,
                      remarks: e.target.value
                    }))
                  }
                  disabled={isTerminal || actionLoading}
                  placeholder='Explain the alternative to the customer...'
                  className='w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
                />
              </div>
            </div>

            {alternativeInfo.packageName ||
            alternativeInfo.suggestedLocation ? (
              <div className='mt-4 rounded-xl bg-cyan-50 p-4 text-sm text-cyan-900'>
                <p className='font-semibold'>
                  Previously Suggested Alternative
                </p>
                <p className='mt-2'>
                  Package: {alternativeInfo.packageName || '—'}
                </p>
                <p>Location: {alternativeInfo.suggestedLocation || '—'}</p>
                <p>Remarks: {alternativeInfo.remarks || '—'}</p>
              </div>
            ) : null}

            <div className='mt-5 flex justify-end'>
              <ActionButton
                color='blue'
                disabled={actionLoading || isTerminal}
                onClick={handleAlternative}
              >
                Save Alternative Suggestion
              </ActionButton>
            </div>
          </Section>
        </div>

        {/* Sidebar */}
        <div className='space-y-6'>
          {/* Admin remarks */}
          <Section title='Admin Remarks' icon={MessageSquare}>
            <textarea
              rows={5}
              value={adminRemarks}
              onChange={e => setAdminRemarks(e.target.value)}
              disabled={isTerminal || actionLoading}
              placeholder='Add internal notes or remarks...'
              className='w-full resize-y rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
            />
            <p className='mt-2 text-xs text-gray-400'>
              Remarks are saved when you perform an action that accepts admin
              remarks.
            </p>
          </Section>

          {/* Timeline */}
          <Section title='Request Timeline' icon={Clock}>
            <div className='space-y-4'>
              {[
                ['Request Submitted', request.createdAt],
                ['Customer Contacted', request.contactedAt],
                ['Approved', request.approvedAt],
                ['Payment Requested', request.paymentRequestedAt],
                ['Converted', request.convertedAt]
              ].map(([label, date]) => (
                <div key={label} className='flex items-start gap-3'>
                  <div
                    className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                      date ? 'bg-green-600' : 'bg-gray-300'
                    }`}
                  />
                  <div>
                    <p className='text-sm font-semibold text-gray-700'>
                      {label}
                    </p>
                    <p className='mt-0.5 text-xs text-gray-400'>
                      {formatDateTime(date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Payment information */}
          <Section title='Payment Information' icon={CreditCard}>
            {request.paymentId ? (
              <div className='space-y-4'>
                <InfoItem
                  label='Payment Amount'
                  value={
                    payment.amount != null
                      ? `${payment.currency || 'INR'} ${payment.amount}`
                      : '—'
                  }
                />
                <InfoItem
                  label='Payment Status'
                  value={formatStatus(payment.status)}
                />
                <InfoItem
                  label='Receipt Number'
                  value={payment.receiptNumber}
                />
                <InfoItem
                  label='Payment Created'
                  value={formatDateTime(payment.createdAt)}
                />
              </div>
            ) : (
              <div className='rounded-xl bg-gray-50 p-4 text-center'>
                <CreditCard size={28} className='mx-auto text-gray-300' />
                <p className='mt-2 text-sm font-semibold text-gray-600'>
                  No payment record
                </p>
                <p className='mt-1 text-xs text-gray-400'>
                  Payment information will appear here when available.
                </p>
              </div>
            )}
          </Section>

          {/* Subscription information */}
          <Section title='Subscription Information' icon={FileText}>
            {request.subscriptionId ? (
              <div className='space-y-3'>
                <InfoItem
                  label='Subscription ID'
                  value={
                    typeof request.subscriptionId === 'object'
                      ? request.subscriptionId._id
                      : request.subscriptionId
                  }
                />
                <p className='text-xs text-green-700'>
                  Subscription record is linked to this request.
                </p>
              </div>
            ) : (
              <p className='text-sm text-gray-500'>
                Subscription has not been created yet.
              </p>
            )}
          </Section>

          {/* Reject */}
          <Section title='Reject Request' icon={XCircle}>
            <label className='mb-2 block text-xs font-semibold text-gray-600'>
              Rejection Reason
            </label>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={e => setRejectionReason(e.target.value)}
              disabled={isTerminal || actionLoading}
              placeholder='Enter the reason for rejection...'
              className='w-full resize-y rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-red-500 disabled:bg-gray-100'
            />

            <ActionButton
              color='red'
              disabled={actionLoading || isTerminal}
              onClick={handleReject}
            >
              <XCircle size={16} /> Reject Request
            </ActionButton>
          </Section>

          {/* Approval and payment actions */}
          <Section title='Request Actions' icon={ClipboardCheck}>
            <div className='space-y-3'>
              {request.status !== 'approved' &&
                request.status !== 'payment_requested' &&
                request.status !== 'payment_completed' &&
                request.status !== 'converted' &&
                request.status !== 'rejected' && (
                  <ActionButton
                    color='green'
                    disabled={actionLoading || isTerminal}
                    onClick={handleApprove}
                  >
                    <CheckCircle2 size={16} /> Approve Request
                  </ActionButton>
                )}

              {request.status === 'approved' && (
                <ActionButton
                  color='blue'
                  disabled={actionLoading}
                  onClick={handlePaymentRequest}
                >
                  <CreditCard size={16} /> Send Payment Request
                </ActionButton>
              )}

              {request.status === 'payment_requested' && (
                <div className='rounded-xl bg-amber-50 p-3 text-sm text-amber-800'>
                  Payment request has already been sent. Awaiting customer
                  payment.
                </div>
              )}

              {request.status === 'payment_completed' && (
                <div className='rounded-xl bg-green-50 p-3 text-sm text-green-800'>
                  Customer payment completed.
                </div>
              )}

              {request.status === 'converted' && (
                <div className='rounded-xl bg-green-50 p-3 text-sm text-green-800'>
                  This request has been converted into a subscription.
                </div>
              )}

              {request.status === 'rejected' && (
                <div className='rounded-xl bg-red-50 p-3 text-sm text-red-800'>
                  This request has been rejected.
                </div>
              )}

              {actionLoading && (
                <p className='text-center text-xs text-gray-500'>
                  Processing request...
                </p>
              )}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}

export default AdminSubscriptionRequestDetails
