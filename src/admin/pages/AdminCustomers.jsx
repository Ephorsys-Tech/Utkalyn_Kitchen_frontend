import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
  Users,
  Search,
  X,
  Eye,
  Pencil,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RefreshCw
} from 'lucide-react'

import { fetchAdminCustomers } from '../../redux/features/adminCustomer/adminCustomerThunk'

const LIMIT = 10

// ======================================
// FORMAT DATE
// ======================================

const formatDate = date => {
  if (!date) return '—'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return '—'

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

// ======================================
// CUSTOMER STATUS
// ======================================

const getStatus = customer => {
  if (customer.isBlocked || customer.accountStatus === 'blocked')
    return 'blocked'

  if (customer.accountStatus === 'suspended') return 'suspended'
  if (customer.accountStatus === 'pending') return 'pending'

  if (customer.isActive && customer.accountStatus === 'active') return 'active'

  return 'inactive'
}

// ======================================
// CUSTOMER INITIALS
// ======================================

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'CU'

// ======================================
// ADMIN CUSTOMERS COMPONENT
// ======================================

const AdminCustomers = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    customers = [],
    statistics = {},
    pagination = {},
    loading,
    error
  } = useSelector(state => state.adminCustomer)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)

  // ======================================
  // FETCH CUSTOMERS
  // Search is handled locally in frontend
  // ======================================

  const loadCustomers = () =>
    dispatch(
      fetchAdminCustomers({
        status: filter,
        page,
        limit: LIMIT
      })
    )

  useEffect(() => {
    loadCustomers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filter, page])

  // ======================================
  // FRONTEND CUSTOMER SEARCH
  // ======================================

  const searchValue = search.trim().toLowerCase()

  const filteredCustomers = customers.filter(customer => {
    if (!searchValue) return true

    return (
      customer.customerId?.toLowerCase().includes(searchValue) ||
      customer.fullName?.toLowerCase().includes(searchValue) ||
      customer.email?.toLowerCase().includes(searchValue) ||
      customer.phone?.toLowerCase().includes(searchValue) ||
      customer.altPhone?.toLowerCase().includes(searchValue)
    )
  })

  // ======================================
  // FILTER HANDLERS
  // ======================================

  const hasFilters = Boolean(search) || filter !== 'all'

  const clearFilters = () => {
    setSearch('')
    setFilter('all')
    setPage(1)
  }

  const changeFilter = value => {
    setFilter(value)
    setPage(1)
  }

  // ======================================
  // STATISTICS
  // ======================================

  const totalCustomers =
    statistics.totalCustomers ?? pagination.totalCustomers ?? 0

  const tabs = [
    { value: 'all', label: 'All', count: totalCustomers },
    {
      value: 'active',
      label: 'Active',
      count: statistics.activeCustomers
    },
    {
      value: 'inactive',
      label: 'Inactive',
      count: statistics.inactiveCustomers
    },
    { value: 'pending', label: 'Pending' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'blocked', label: 'Blocked' }
  ]

  // ======================================
  // PAGINATION
  // ======================================

  const totalPages = Math.max(1, pagination.totalPages || 1)
  const currentPage = pagination.currentPage || page

  // ======================================
  // NAVIGATION
  // ======================================

  const openCustomer = id => navigate(`/admin/customers/${id}`)

  const editCustomer = id => navigate(`/admin/customers/${id}/edit`)

  // ======================================
  // UI
  // ======================================

  return (
    <div className='min-h-screen bg-[#FAF7F0] px-3 py-4 sm:px-5 lg:px-1'>
      <div className='mx-auto max-w-[1600px] space-y-5'>
        {/* HEADER + SEARCH */}

        <header className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
          <div>
            <h1 className='text-2xl font-bold text-[#242424] sm:text-3xl'>
              Customers
            </h1>

            <p className='mt-1 text-sm text-[#827A70]'>
              Search customers and open their details.
            </p>
          </div>

          <div className='flex gap-2'>
            {/* SEARCH INPUT */}

            <div className='flex h-11 flex-1 items-center gap-2.5 rounded-xl border border-[#E8E1D7] bg-white px-3 transition focus-within:border-[#B91C1C] focus-within:ring-2 focus-within:ring-[#B91C1C]/10 md:w-80 md:flex-none'>
              <Search size={17} className='shrink-0 text-[#9A9186]' />

              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder='Search by ID, name, email or phone'
                aria-label='Search customers'
                className='w-full bg-transparent text-sm text-[#242424] outline-none placeholder:text-[#AAA198]'
              />

              {search && (
                <button
                  type='button'
                  onClick={() => setSearch('')}
                  aria-label='Clear search'
                  className='cursor-pointer rounded-md p-1 text-[#91877C] hover:bg-[#F5F0E8]'
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* REFRESH */}

            <button
              type='button'
              onClick={loadCustomers}
              disabled={loading}
              title='Refresh'
              aria-label='Refresh customers'
              className='flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E8E1D7] bg-white text-[#514A42] transition hover:bg-[#FFF5DC] disabled:cursor-not-allowed disabled:opacity-50'
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        {/* STATUS TABS */}

        <div
          role='tablist'
          aria-label='Filter by status'
          className='-mx-1 flex gap-1 overflow-x-auto border-b border-[#E8DFD1] px-1'
        >
          {tabs.map(item => {
            const active = filter === item.value

            return (
              <button
                key={item.value}
                type='button'
                role='tab'
                aria-selected={active}
                onClick={() => changeFilter(item.value)}
                className={`-mb-px flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition focus-visible:outline-none ${
                  active
                    ? 'border-[#B91C1C] text-[#B91C1C]'
                    : 'border-transparent text-[#827A70] hover:text-[#242424]'
                }`}
              >
                {item.label}

                {item.count !== undefined && item.count !== null && (
                  <span className='text-xs font-medium text-[#A0978C]'>
                    {Number(item.count).toLocaleString('en-IN')}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* CUSTOMER TABLE */}

        <section className='overflow-hidden rounded-2xl border border-[#E8DFD1] bg-white'>
          {/* ERROR */}

          {!loading && error && (
            <div className='px-5 py-16 text-center'>
              <AlertCircle size={34} className='mx-auto text-red-500' />

              <p className='mt-3 text-sm font-bold text-[#242424]'>
                Could not load customers
              </p>

              <p className='mt-1 text-xs text-[#92887D]'>{error}</p>

              <button
                type='button'
                onClick={loadCustomers}
                className='mt-4 cursor-pointer rounded-lg bg-[#B91C1C] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#991B1B]'
              >
                Try again
              </button>
            </div>
          )}

          {!error && (
            <>
              {/* DESKTOP TABLE */}

              <div className='hidden overflow-x-auto md:block'>
                <table className='w-full min-w-[820px] border-collapse text-left'>
                  <thead>
                    <tr className='border-b border-[#EDE6DA] text-xs font-semibold text-[#8B8175]'>
                      <th className='px-6 py-3.5 font-semibold'>Customer</th>

                      <th className='px-6 py-3.5 font-semibold'>ID</th>

                      <th className='px-4 py-3.5 font-semibold'>Phone</th>

                      <th className='px-4 py-3.5 font-semibold'>Email</th>

                      <th className='px-4 py-3.5 font-semibold'>Joined</th>

                      <th className='px-4 py-3.5 font-semibold'>Status</th>

                      <th className='px-6 py-3.5 text-right font-semibold'>
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading
                      ? Array.from({ length: 6 }).map((_, i) => (
                          <SkeletonRow key={i} />
                        ))
                      : filteredCustomers.map(customer => (
                          <tr
                            key={customer._id}
                            onClick={() => openCustomer(customer._id)}
                            className='cursor-pointer border-b border-[#F4EFE7] transition last:border-0 hover:bg-[#FFFCF6]'
                          >
                            <td className='px-6 py-3.5'>
                              <div className='flex items-center gap-3'>
                                <Avatar customer={customer} />

                                <p className='max-w-[200px] truncate text-sm font-semibold text-[#242424]'>
                                  {customer.fullName || 'Unnamed customer'}
                                </p>
                              </div>
                            </td>

                            <td className='whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-[#B91C1C]'>
                              {customer.customerId || '—'}
                            </td>

                            <td className='whitespace-nowrap px-4 py-3.5 text-sm text-[#514A42]'>
                              {customer.phone || '—'}
                            </td>

                            <td className='max-w-[240px] truncate px-4 py-3.5 text-sm text-[#625B53]'>
                              {customer.email || '—'}
                            </td>

                            <td className='whitespace-nowrap px-4 py-3.5 text-sm text-[#827A70]'>
                              {formatDate(customer.createdAt)}
                            </td>

                            <td className='px-4 py-3.5'>
                              <StatusBadge customer={customer} />
                            </td>

                            <td className='px-6 py-3.5'>
                              <div className='flex items-center justify-end gap-1'>
                                <IconAction
                                  icon={Eye}
                                  label={`View ${
                                    customer.fullName || 'customer'
                                  }`}
                                  onClick={() => openCustomer(customer._id)}
                                />

                                <IconAction
                                  icon={Pencil}
                                  label={`Edit ${
                                    customer.fullName || 'customer'
                                  }`}
                                  onClick={() => editCustomer(customer._id)}
                                />
                              </div>
                            </td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CUSTOMER LIST */}

              <div className='divide-y divide-[#F4EFE7] md:hidden'>
                {loading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className='animate-pulse space-y-2 p-4'>
                        <div className='h-3 w-1/2 rounded bg-[#F0EBE3]' />
                        <div className='h-3 w-2/3 rounded bg-[#F5F0E8]' />
                      </div>
                    ))
                  : filteredCustomers.map(customer => (
                      <div
                        key={customer._id}
                        onClick={() => openCustomer(customer._id)}
                        className='flex cursor-pointer items-center gap-3 p-4 transition hover:bg-[#FFFCF6]'
                      >
                        <Avatar customer={customer} />

                        <div className='min-w-0 flex-1'>
                          <div className='flex items-center justify-between gap-2'>
                            <p className='truncate text-sm font-semibold text-[#242424]'>
                              {customer.fullName || 'Unnamed customer'}
                            </p>

                            <StatusBadge customer={customer} />
                          </div>

                          <p className='mt-0.5 text-xs font-semibold text-[#B91C1C]'>
                            {customer.customerId || '—'}
                          </p>

                          <p className='mt-0.5 text-xs text-[#625B53]'>
                            {customer.phone || '—'}
                          </p>

                          <p className='truncate text-xs text-[#827A70]'>
                            {customer.email || '—'}
                          </p>
                        </div>

                        <IconAction
                          icon={Pencil}
                          label={`Edit ${customer.fullName || 'customer'}`}
                          onClick={() => editCustomer(customer._id)}
                        />
                      </div>
                    ))}
              </div>

              {/* EMPTY STATE */}

              {!loading && filteredCustomers.length === 0 && (
                <EmptyState hasFilters={hasFilters} onClear={clearFilters} />
              )}

              {/* PAGINATION */}

              {!loading && customers.length > 0 && (
                <div className='flex flex-col gap-3 border-t border-[#EDE6DA] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6'>
                  <p className='text-xs text-[#827A70]'>
                    Showing {filteredCustomers.length} of {customers.length}{' '}
                    customers on this page
                  </p>

                  <div className='flex items-center justify-between gap-3 sm:justify-end'>
                    <button
                      type='button'
                      disabled={currentPage <= 1}
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      className='flex cursor-pointer items-center gap-1 rounded-lg border border-[#E8E1D7] bg-white px-3 py-2 text-xs font-semibold text-[#514A42] transition hover:bg-[#FFF2D0] disabled:cursor-not-allowed disabled:opacity-40'
                    >
                      <ChevronLeft size={15} />
                      Previous
                    </button>

                    <span className='text-xs font-semibold text-[#242424]'>
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      type='button'
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      className='flex cursor-pointer items-center gap-1 rounded-lg border border-[#E8E1D7] bg-white px-3 py-2 text-xs font-semibold text-[#514A42] transition hover:bg-[#FFF2D0] disabled:cursor-not-allowed disabled:opacity-40'
                    >
                      Next
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  )
}

// ======================================
// AVATAR COMPONENT
// ======================================

const Avatar = ({ customer }) => (
  <div className='flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5F0E8] text-xs font-bold text-[#B91C1C]'>
    {customer.profileImage?.url ? (
      <img
        src={customer.profileImage.url}
        alt={customer.fullName || 'Customer'}
        className='h-full w-full object-cover'
      />
    ) : (
      getInitials(customer.fullName)
    )}
  </div>
)

// ======================================
// ICON ACTION COMPONENT
// ======================================

const IconAction = ({ icon: Icon, label, onClick }) => (
  <button
    type='button'
    title={label}
    aria-label={label}
    onClick={e => {
      e.stopPropagation()
      onClick()
    }}
    className='cursor-pointer rounded-lg p-2 text-[#81796F] transition hover:bg-[#FFF2D0] hover:text-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]'
  >
    <Icon size={17} />
  </button>
)

// ======================================
// STATUS BADGE
// ======================================

const StatusBadge = ({ customer }) => {
  const status = getStatus(customer)

  const styles = {
    active: 'bg-[#EAF6ED] text-[#267847]',
    inactive: 'bg-[#F2F0EC] text-[#77716A]',
    blocked: 'bg-[#FCE8E8] text-[#B91C1C]',
    pending: 'bg-[#FFF4D6] text-[#916B00]',
    suspended: 'bg-[#FFF0E5] text-[#B45309]'
  }

  const labels = {
    active: 'Active',
    inactive: 'Inactive',
    blocked: 'Blocked',
    pending: 'Pending',
    suspended: 'Suspended'
  }

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

// ======================================
// SKELETON ROW
// ======================================

const SkeletonRow = () => (
  <tr className='animate-pulse border-b border-[#F4EFE7] last:border-0'>
    <td className='px-6 py-3.5'>
      <div className='flex items-center gap-3'>
        <div className='h-10 w-10 rounded-full bg-[#F0EBE3]' />
        <div className='h-3 w-28 rounded bg-[#F0EBE3]' />
      </div>
    </td>

    {Array.from({ length: 6 }).map((_, i) => (
      <td key={i} className='px-4 py-3.5'>
        <div className='h-3 w-20 rounded bg-[#F5F0E8]' />
      </td>
    ))}
  </tr>
)

// ======================================
// EMPTY STATE
// ======================================

const EmptyState = ({ hasFilters, onClear }) => (
  <div className='px-5 py-16 text-center'>
    <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F0E8] text-[#B91C1C]'>
      <Users size={22} />
    </div>

    <p className='mt-3 text-sm font-bold text-[#242424]'>
      {hasFilters ? 'No customers match your search' : 'No customers yet'}
    </p>

    <p className='mt-1 text-xs text-[#92887D]'>
      {hasFilters
        ? 'Try a different customer ID, name, email, phone number or status.'
        : 'Customers will show up here once they register.'}
    </p>

    {hasFilters && (
      <button
        type='button'
        onClick={onClear}
        className='mt-4 cursor-pointer text-xs font-bold text-[#B91C1C] hover:underline'
      >
        Clear search and filters
      </button>
    )}
  </div>
)

export default AdminCustomers
