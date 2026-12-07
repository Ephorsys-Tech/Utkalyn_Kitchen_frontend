import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  RefreshCw,
  Eye,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  CheckCircle2,
  CreditCard,
  Users,
  Filter
} from 'lucide-react'

import { fetchAdminSubscriptionRequests } from '../../redux/features/adminSubscriptionRequest/adminSubscriptionRequestThunk'

const statusOptions = [
  { label: 'All Requests', value: '' },
  { label: 'New Lead', value: 'new_lead' },
  { label: 'Contact Pending', value: 'contact_pending' },
  { label: 'Verification In Progress', value: 'verification_in_progress' },
  { label: 'Details Updated', value: 'details_updated' },
  {
    label: 'Delivery Feasibility Pending',
    value: 'delivery_feasibility_pending'
  },
  { label: 'Approved', value: 'approved' },
  { label: 'Alternative Suggested', value: 'alternative_suggested' },
  { label: 'Rejected', value: 'rejected' },
  { label: 'Payment Requested', value: 'payment_requested' },
  { label: 'Payment Completed', value: 'payment_completed' },
  { label: 'Converted', value: 'converted' }
]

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

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const AdminSubscriptionRequests = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    requests = [],
    totalRequests = 0,
    statusCounts = {},
    loading = false,
    error = null,
    currentPage = 1,
    totalPages = 1,
    limit = 10
  } = useSelector(state => state.adminSubscriptionRequest || {})

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)

  const loadRequests = () => {
    dispatch(
      fetchAdminSubscriptionRequests({
        page,
        limit,
        search: search.trim(),
        ...(status ? { status } : {})
      })
    )
  }

  useEffect(() => {
    loadRequests()
  }, [dispatch, page, status, limit])

  const handleSearch = e => {
    e.preventDefault()
    setPage(1)
    dispatch(
      fetchAdminSubscriptionRequests({
        page: 1,
        limit,
        search: search.trim(),
        ...(status ? { status } : {})
      })
    )
  }

  const handleStatusChange = value => {
    setStatus(value)
    setPage(1)
  }

  const getCount = key => {
    if (typeof statusCounts[key] === 'number') {
      return statusCounts[key]
    }

    return statusCounts[key]?.count ?? 0
  }

  const stats = [
    {
      label: 'Total Requests',
      value: totalRequests,
      icon: ClipboardList,
      color: 'text-blue-700',
      bg: 'bg-blue-50'
    },
    {
      label: 'New Leads',
      value: getCount('new_lead'),
      icon: Users,
      color: 'text-orange-700',
      bg: 'bg-orange-50'
    },
    {
      label: 'Approved',
      value: getCount('approved'),
      icon: CheckCircle2,
      color: 'text-green-700',
      bg: 'bg-green-50'
    },
    {
      label: 'Payment Requested',
      value: getCount('payment_requested'),
      icon: CreditCard,
      color: 'text-purple-700',
      bg: 'bg-purple-50'
    }
  ]

  return (
    <div className='min-h-screen bg-[#FAF8F5] p-4 sm:p-6 lg:p-8'>
      {/* Header */}
      <div className='mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
        <div>
          <div className='flex items-center gap-2'>
            <ClipboardList className='text-red-700' size={25} />
            <h1 className='text-2xl font-bold text-[#292524]'>
              Subscription Requests
            </h1>
          </div>
          <p className='mt-1 text-sm text-gray-500'>
            Manage customer subscription requests and approvals.
          </p>
        </div>

        <button
          type='button'
          onClick={loadRequests}
          disabled={loading}
          className='inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50'
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className='mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {stats.map(item => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className='rounded-2xl border border-[#F0E8DF] bg-white p-5 shadow-sm'
            >
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-gray-500'>
                    {item.label}
                  </p>
                  <h2 className='mt-2 text-2xl font-bold text-[#292524]'>
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.bg} ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Filters */}
      <div className='mb-5 rounded-2xl border border-[#F0E8DF] bg-white p-4 shadow-sm'>
        <div className='mb-4 flex items-center gap-2'>
          <Filter size={18} className='text-red-700' />
          <h2 className='font-semibold text-gray-800'>Filter Requests</h2>
        </div>

        <div className='flex flex-col gap-3 lg:flex-row'>
          <form onSubmit={handleSearch} className='flex flex-1 gap-2'>
            <div className='relative flex-1'>
              <Search
                size={18}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
              />
              <input
                type='text'
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder='Search customer, phone or customer ID...'
                className='w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100'
              />
            </div>

            <button
              type='submit'
              className='cursor-pointer rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800'
            >
              Search
            </button>
          </form>

          <select
            value={status}
            onChange={e => handleStatusChange(e.target.value)}
            className='min-w-0 cursor-pointer rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-red-500 lg:w-64'
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Request Table */}
      <div className='overflow-hidden rounded-2xl border border-[#F0E8DF] bg-white shadow-sm'>
        <div className='flex items-center justify-between border-b border-gray-100 px-5 py-4'>
          <div>
            <h2 className='font-bold text-[#292524]'>All Requests</h2>
            <p className='mt-1 text-xs text-gray-500'>
              {totalRequests} requests found
            </p>
          </div>

          <Clock size={20} className='text-gray-400' />
        </div>

        {error && (
          <div className='m-4 rounded-xl bg-red-50 p-4 text-sm text-red-700'>
            {error}
          </div>
        )}

        {loading ? (
          <div className='flex min-h-60 items-center justify-center'>
            <div className='h-9 w-9 animate-spin rounded-full border-4 border-red-100 border-t-red-700' />
          </div>
        ) : requests.length === 0 ? (
          <div className='flex min-h-64 flex-col items-center justify-center px-4 text-center'>
            <ClipboardList size={42} className='mb-3 text-gray-300' />
            <h3 className='font-semibold text-gray-700'>
              No subscription requests found
            </h3>
            <p className='mt-1 text-sm text-gray-400'>
              New customer requests will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className='hidden overflow-x-auto md:block'>
              <table className='w-full min-w-[900px] text-left'>
                <thead className='bg-[#FAF8F5] text-xs uppercase tracking-wide text-gray-500'>
                  <tr>
                    <th className='px-5 py-4'>Customer</th>
                    <th className='px-5 py-4'>Package</th>
                    <th className='px-5 py-4'>Start Date</th>
                    <th className='px-5 py-4'>Amount</th>
                    <th className='px-5 py-4'>Status</th>
                    <th className='px-5 py-4'>Request Date</th>
                    <th className='px-5 py-4 text-right'>Action</th>
                  </tr>
                </thead>

                <tbody className='divide-y divide-gray-100'>
                  {requests.map(request => {
                    const customer = request.customer || {}
                    const packageInfo = request.package || {}
                    const packageSnapshot = request.packageSnapshot || {}

                    return (
                      <tr key={request._id} className='hover:bg-[#FFFCF8]'>
                        <td className='px-5 py-4'>
                          <p className='font-semibold text-gray-800'>
                            {customer.name ||
                              request.requestedDeliveryDetails?.fullName ||
                              'Customer'}
                          </p>
                          <p className='mt-1 text-xs text-gray-500'>
                            {customer.customerId || '—'}
                          </p>
                          <p className='mt-1 text-xs text-gray-500'>
                            {customer.phone ||
                              request.requestedDeliveryDetails?.phone ||
                              '—'}
                          </p>
                        </td>

                        <td className='px-5 py-4'>
                          <p className='font-medium text-gray-800'>
                            {packageInfo.name || packageSnapshot.name || '—'}
                          </p>
                          <p className='mt-1 text-xs capitalize text-gray-500'>
                            {packageSnapshot.planType || '—'} ·{' '}
                            {request.foodPreference || '—'}
                          </p>
                        </td>

                        <td className='px-5 py-4 text-sm text-gray-600'>
                          {formatDate(request.startDate)}
                        </td>

                        <td className='px-5 py-4 text-sm font-semibold text-gray-800'>
                          {packageSnapshot.currency || 'INR'}{' '}
                          {packageSnapshot.price ?? '—'}
                        </td>

                        <td className='px-5 py-4'>
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                              statusStyles[request.status] ||
                              'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {formatStatus(request.status)}
                          </span>
                        </td>

                        <td className='px-5 py-4 text-sm text-gray-600'>
                          {formatDate(request.createdAt)}
                        </td>

                        <td className='px-5 py-4 text-right'>
                          <button
                            type='button'
                            onClick={() =>
                              navigate(
                                `/admin/subscription-requests/${request._id}`
                              )
                            }
                            className='inline-flex cursor-pointer items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100'
                          >
                            <Eye size={15} />
                            View Details
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className='space-y-3 p-4 md:hidden'>
              {requests.map(request => {
                const customer = request.customer || {}
                const packageSnapshot = request.packageSnapshot || {}
                const packageInfo = request.package || {}

                return (
                  <div
                    key={request._id}
                    className='rounded-xl border border-gray-100 p-4'
                  >
                    <div className='flex items-start justify-between gap-3'>
                      <div>
                        <h3 className='font-bold text-gray-800'>
                          {customer.name ||
                            request.requestedDeliveryDetails?.fullName ||
                            'Customer'}
                        </h3>
                        <p className='mt-1 text-xs text-gray-500'>
                          {customer.customerId || '—'}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          statusStyles[request.status] ||
                          'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {formatStatus(request.status)}
                      </span>
                    </div>

                    <div className='mt-4 grid grid-cols-2 gap-3 text-sm'>
                      <div>
                        <p className='text-xs text-gray-400'>Package</p>
                        <p className='mt-1 font-medium text-gray-700'>
                          {packageInfo.name || packageSnapshot.name || '—'}
                        </p>
                      </div>

                      <div>
                        <p className='text-xs text-gray-400'>Amount</p>
                        <p className='mt-1 font-semibold text-gray-700'>
                          ₹{packageSnapshot.price ?? '—'}
                        </p>
                      </div>

                      <div>
                        <p className='text-xs text-gray-400'>Start Date</p>
                        <p className='mt-1 text-gray-700'>
                          {formatDate(request.startDate)}
                        </p>
                      </div>

                      <div>
                        <p className='text-xs text-gray-400'>Requested On</p>
                        <p className='mt-1 text-gray-700'>
                          {formatDate(request.createdAt)}
                        </p>
                      </div>
                    </div>

                    <button
                      type='button'
                      onClick={() =>
                        navigate(`/admin/subscription-requests/${request._id}`)
                      }
                      className='mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white hover:bg-red-800'
                    >
                      <Eye size={16} />
                      View Request Details
                    </button>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* Pagination */}
        {!loading && requests.length > 0 && (
          <div className='flex flex-col gap-3 border-t border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5'>
            <p className='text-xs text-gray-500'>
              Page {currentPage} of {totalPages}
            </p>

            <div className='flex items-center gap-2'>
              <button
                type='button'
                disabled={page <= 1}
                onClick={() => setPage(prev => Math.max(1, prev - 1))}
                className='flex cursor-pointer items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40'
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <button
                type='button'
                disabled={page >= totalPages}
                onClick={() => setPage(prev => prev + 1)}
                className='flex cursor-pointer items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40'
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminSubscriptionRequests
