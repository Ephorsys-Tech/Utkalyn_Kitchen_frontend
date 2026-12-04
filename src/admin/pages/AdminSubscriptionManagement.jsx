import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  CalendarDays,
  Utensils,
  Sun,
  Moon,
  Package,
  CheckCircle2,
  XCircle,
  RefreshCw,
  LoaderCircle,
  X
} from 'lucide-react'
import { toast } from 'react-hot-toast'

import {
  fetchAllPackages,
  deletePackage
} from '../../redux/features/package/packageThunk'
import DeletePackageModal from '../components/Modal/DeletePackageModal'
import CreatePackageModal from '../components/Modal/CreatePackageModal'

const planLabels = {
  trial: 'Trial',
  weekly: 'Weekly',
  monthly: 'Monthly'
}

const mealLabels = {
  both: 'Lunch & Dinner',
  lunch: 'Lunch Only',
  dinner: 'Dinner Only'
}

const planStyles = {
  trial: 'bg-sky-50 text-sky-700',
  weekly: 'bg-amber-50 text-amber-700',
  monthly: 'bg-[#f5eee2] text-[#8A6423]'
}

const getDuration = pkg => {
  if (pkg.durationDays) return `${pkg.durationDays} Days`
  if (pkg.planType === 'monthly') return '30 Days'
  return '7 Days'
}

const formatPrice = price => `₹${Number(price || 0).toLocaleString('en-IN')}`

const MealIcon = ({ type, size = 16 }) => {
  const cls = 'text-[#8A6423]'
  if (type === 'both') return <Utensils size={size} className={cls} />
  if (type === 'lunch') return <Sun size={size} className={cls} />
  return <Moon size={size} className={cls} />
}

// Medium stat card - original se chhota, par readable
const StatCard = ({ title, value, icon: Icon, tone }) => (
  <div className='flex items-center justify-between rounded-xl border border-[#eee7dc] bg-white px-4 py-3.5 shadow-sm'>
    <div>
      <p className='text-sm font-medium text-gray-500'>{title}</p>
      <h3 className='mt-0.5 text-2xl font-bold text-gray-800'>{value}</h3>
    </div>

    <div
      className={`flex h-10 w-10 items-center justify-center rounded-lg ${tone}`}
    >
      <Icon size={20} />
    </div>
  </div>
)

const StatusBadge = ({ active }) =>
  active ? (
    <span className='inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700'>
      <CheckCircle2 size={13} />
      Active
    </span>
  ) : (
    <span className='inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700'>
      <XCircle size={13} />
      Inactive
    </span>
  )

const selectCls =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#a91d24]'

const SubscriptionManagement = () => {
  const dispatch = useDispatch()

  const { packages = [], loading } = useSelector(state => state.package || {})

  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState('all')
  const [mealFilter, setMealFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const [packageModalOpen, setPackageModalOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState(null)

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [deletingSlug, setDeletingSlug] = useState(null)

  // Packages fetch
  const loadPackages = () => {
    dispatch(fetchAllPackages())
  }

  useEffect(() => {
    loadPackages()
  }, [dispatch])

  // Stats
  const totalPackages = packages.length
  const activePackages = packages.filter(pkg => pkg.isActive).length
  const inactivePackages = packages.filter(pkg => !pkg.isActive).length

  // Search + filters
  const filteredPackages = useMemo(() => {
    const searchValue = search.toLowerCase().trim()

    return packages.filter(pkg => {
      const matchesSearch =
        !searchValue ||
        pkg.name?.toLowerCase().includes(searchValue) ||
        pkg.planType?.toLowerCase().includes(searchValue) ||
        pkg.mealPreference?.toLowerCase().includes(searchValue) ||
        pkg.slug?.toLowerCase().includes(searchValue)

      const matchesPlan = planFilter === 'all' || pkg.planType === planFilter
      const matchesMeal =
        mealFilter === 'all' || pkg.mealPreference === mealFilter
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && pkg.isActive) ||
        (statusFilter === 'inactive' && !pkg.isActive)

      return matchesSearch && matchesPlan && matchesMeal && matchesStatus
    })
  }, [packages, search, planFilter, mealFilter, statusFilter])

  const openAddModal = () => {
    setEditingPackage(null)
    setPackageModalOpen(true)
  }

  const openEditModal = pkg => {
    setEditingPackage(pkg)
    setPackageModalOpen(true)
  }

  const closePackageModal = () => {
    setPackageModalOpen(false)
    setEditingPackage(null)
  }

  const openDeleteModal = pkg => {
    setSelectedPackage(pkg)
    setDeleteModalOpen(true)
  }

  const closeDeleteModal = () => {
    if (deletingSlug) return
    setDeleteModalOpen(false)
    setSelectedPackage(null)
  }

  // Deactivate package
  const handleDeletePackage = async () => {
    if (!selectedPackage) return

    try {
      setDeletingSlug(selectedPackage.slug)

      await dispatch(deletePackage(selectedPackage.slug)).unwrap()

      toast.success('Package deactivated successfully!')

      setDeleteModalOpen(false)
      setSelectedPackage(null)

      loadPackages()
    } catch (error) {
      toast.error(
        typeof error === 'string' ? error : 'Failed to deactivate package'
      )
    } finally {
      setDeletingSlug(null)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setPlanFilter('all')
    setMealFilter('all')
    setStatusFilter('all')
  }

  const hasActiveFilters =
    search ||
    planFilter !== 'all' ||
    mealFilter !== 'all' ||
    statusFilter !== 'all'

  return (
    <div className='min-h-screen bg-[#FAF7F0] p-4 sm:p-6 lg:p-7'>
      {/* Header */}
      <div className='mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
        <div>
          <h1 className='text-2xl font-bold text-gray-800'>
            Subscription Packages
          </h1>
          <p className='mt-1 text-sm text-gray-500'>
            Create, manage and organize your subscription plans.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <button
            type='button'
            onClick={loadPackages}
            disabled={loading}
            className='flex items-center justify-center gap-2 rounded-lg cursor-pointer border border-[#e6ded1] bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60'
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          <button
            type='button'
            onClick={openAddModal}
            className='flex items-center justify-center gap-2 rounded-lg bg-[#a91d24] px-4 py-2.5 cursor-pointer text-sm font-semibold text-white shadow-sm transition hover:bg-[#8f171e]'
          >
            <Plus size={17} />
            Add Package
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className='mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3'>
        <StatCard
          title='Total Packages'
          value={totalPackages}
          icon={Package}
          tone='bg-[#faf2e9] text-[#8A6423]'
        />
        <StatCard
          title='Active Packages'
          value={activePackages}
          icon={CheckCircle2}
          tone='bg-green-50 text-green-600'
        />
        <StatCard
          title='Inactive Packages'
          value={inactivePackages}
          icon={XCircle}
          tone='bg-red-50 text-red-600'
        />
      </div>

      {/* Table card */}
      <div className='overflow-hidden rounded-xl border border-[#eee7dc] bg-white shadow-sm'>
        {/* Toolbar */}
        <div className='border-b border-gray-100 p-4'>
          <div className='mb-3 flex items-center justify-between'>
            <div>
              <h2 className='font-semibold text-gray-800'>
                All Subscription Packages
              </h2>
              <p className='mt-0.5 text-xs text-gray-400'>
                Showing {filteredPackages.length} of {totalPackages} packages
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type='button'
                onClick={clearFilters}
                className='inline-flex items-center gap-1 text-sm font-medium text-[#a91d24] hover:underline'
              >
                <X size={14} />
                Clear Filters
              </button>
            )}
          </div>

          <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'>
            <div className='relative'>
              <Search
                size={17}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
              />
              <input
                type='text'
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder='Search packages...'
                className='w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#a91d24]'
              />
            </div>

            <select
              value={planFilter}
              onChange={e => setPlanFilter(e.target.value)}
              className={selectCls}
            >
              <option value='all'>All Plan Types</option>
              <option value='trial'>Trial</option>
              <option value='weekly'>Weekly</option>
              <option value='monthly'>Monthly</option>
            </select>

            <select
              value={mealFilter}
              onChange={e => setMealFilter(e.target.value)}
              className={selectCls}
            >
              <option value='all'>All Meal Preferences</option>
              <option value='both'>Lunch & Dinner</option>
              <option value='lunch'>Lunch Only</option>
              <option value='dinner'>Dinner Only</option>
            </select>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className={selectCls}
            >
              <option value='all'>All Status</option>
              <option value='active'>Active</option>
              <option value='inactive'>Inactive</option>
            </select>
          </div>
        </div>

        {loading && packages.length === 0 ? (
          <div className='flex min-h-[240px] flex-col items-center justify-center gap-3'>
            <LoaderCircle size={30} className='animate-spin text-[#a91d24]' />
            <p className='text-sm text-gray-500'>Loading packages...</p>
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className='flex min-h-[240px] flex-col items-center justify-center px-4 text-center'>
            <div className='flex h-14 w-14 items-center justify-center rounded-full bg-[#faf2e9]'>
              <Package size={26} className='text-[#8A6423]' />
            </div>

            <h3 className='mt-3 font-semibold text-gray-800'>
              No Packages Found
            </h3>

            <p className='mt-1 max-w-sm text-sm text-gray-500'>
              {hasActiveFilters
                ? 'Try changing your search or filters.'
                : 'Start by creating your first subscription package.'}
            </p>

            {hasActiveFilters ? (
              <button
                type='button'
                onClick={clearFilters}
                className='mt-4 text-sm font-semibold text-[#a91d24] hover:underline'
              >
                Clear Filters
              </button>
            ) : (
              <button
                type='button'
                onClick={openAddModal}
                className='mt-4 rounded-lg bg-[#a91d24] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8f171e]'
              >
                Create Package
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className='hidden overflow-x-auto md:block'>
              <table className='w-full min-w-[850px] text-left'>
                <thead className='bg-[#faf8f4]'>
                  <tr className='text-xs uppercase tracking-wider text-gray-500'>
                    <th className='px-5 py-3 font-semibold'>Package</th>
                    <th className='px-5 py-3 font-semibold'>Plan Type</th>
                    <th className='px-5 py-3 font-semibold'>Meal Preference</th>
                    <th className='px-5 py-3 font-semibold'>Duration</th>
                    <th className='px-5 py-3 font-semibold'>Price</th>
                    <th className='px-5 py-3 font-semibold'>Status</th>
                    <th className='px-5 py-3 text-center font-semibold'>
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className='divide-y divide-gray-100'>
                  {filteredPackages.map(pkg => (
                    <tr
                      key={pkg._id || pkg.slug}
                      className='transition hover:bg-[#fdfbf8]'
                    >
                      <td className='px-5 py-3.5'>
                        <p className='text-sm font-semibold text-gray-800'>
                          {pkg.name}
                        </p>
                        <p className='mt-0.5 text-xs text-gray-400'>
                          {pkg.slug}
                        </p>
                      </td>

                      <td className='px-5 py-3.5'>
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${
                            planStyles[pkg.planType] ||
                            'bg-gray-50 text-gray-600'
                          }`}
                        >
                          {planLabels[pkg.planType] || pkg.planType}
                        </span>
                      </td>

                      <td className='px-5 py-3.5'>
                        <div className='flex items-center gap-2 text-sm text-gray-600'>
                          <MealIcon type={pkg.mealPreference} />
                          {mealLabels[pkg.mealPreference] || pkg.mealPreference}
                        </div>
                      </td>

                      <td className='px-5 py-3.5'>
                        <div className='flex items-center gap-2 text-sm text-gray-600'>
                          <CalendarDays size={16} className='text-gray-400' />
                          {getDuration(pkg)}
                        </div>
                      </td>

                      <td className='px-5 py-3.5'>
                        <span className='text-sm font-bold text-gray-800'>
                          {formatPrice(pkg.price)}
                        </span>
                      </td>

                      <td className='px-5 py-3.5'>
                        <StatusBadge active={pkg.isActive} />
                      </td>

                      <td className='px-5 py-3.5'>
                        <div className='flex items-center justify-center gap-2'>
                          <button
                            type='button'
                            onClick={() => openEditModal(pkg)}
                            title='Edit Package'
                            className='flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100'
                          >
                            <Pencil size={15} />
                          </button>

                          {pkg.isActive && (
                            <button
                              type='button'
                              onClick={() => openDeleteModal(pkg)}
                              title='Deactivate Package'
                              className='flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100'
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className='grid grid-cols-1 gap-3 p-4 md:hidden'>
              {filteredPackages.map(pkg => (
                <div
                  key={pkg._id || pkg.slug}
                  className='rounded-xl border border-gray-100 bg-white p-4'
                >
                  <div className='flex items-start justify-between gap-3'>
                    <div className='min-w-0'>
                      <h3 className='truncate font-semibold text-gray-800'>
                        {pkg.name}
                      </h3>
                      <p className='mt-0.5 text-xs text-gray-400'>{pkg.slug}</p>
                    </div>
                    <StatusBadge active={pkg.isActive} />
                  </div>

                  <div className='mt-3 grid grid-cols-2 gap-2.5'>
                    <div className='rounded-lg bg-[#faf8f4] p-2.5'>
                      <p className='text-xs text-gray-400'>Plan Type</p>
                      <p className='mt-0.5 text-sm font-semibold capitalize text-gray-700'>
                        {planLabels[pkg.planType] || pkg.planType}
                      </p>
                    </div>

                    <div className='rounded-lg bg-[#faf8f4] p-2.5'>
                      <p className='text-xs text-gray-400'>Duration</p>
                      <p className='mt-0.5 text-sm font-semibold text-gray-700'>
                        {getDuration(pkg)}
                      </p>
                    </div>

                    <div className='rounded-lg bg-[#faf8f4] p-2.5'>
                      <p className='text-xs text-gray-400'>Meal Preference</p>
                      <p className='mt-0.5 text-sm font-semibold text-gray-700'>
                        {mealLabels[pkg.mealPreference] || pkg.mealPreference}
                      </p>
                    </div>

                    <div className='rounded-lg bg-[#faf8f4] p-2.5'>
                      <p className='text-xs text-gray-400'>Price</p>
                      <p className='mt-0.5 text-sm font-bold text-[#a91d24]'>
                        {formatPrice(pkg.price)}
                      </p>
                    </div>
                  </div>

                  <div className='mt-3 flex gap-2 border-t border-gray-100 pt-3'>
                    <button
                      type='button'
                      onClick={() => openEditModal(pkg)}
                      className='flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-100'
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    {pkg.isActive && (
                      <button
                        type='button'
                        onClick={() => openDeleteModal(pkg)}
                        className='flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100'
                      >
                        <Trash2 size={15} />
                        Deactivate
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Add / Edit Package Modal */}
      <CreatePackageModal
        isOpen={packageModalOpen}
        onClose={closePackageModal}
        editingPackage={editingPackage}
        onSuccess={loadPackages}
      />

      {/* Deactivate Confirmation Modal */}
      <DeletePackageModal
        isOpen={deleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDeletePackage}
        packageName={selectedPackage?.name}
        loading={Boolean(deletingSlug)}
      />
    </div>
  )
}

export default SubscriptionManagement
