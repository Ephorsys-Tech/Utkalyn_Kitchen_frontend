import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import {
  Users,
  Package,
  CreditCard,
  UtensilsCrossed,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  RefreshCw,
  AlertCircle
} from 'lucide-react'

import { fetchAdminDashboard } from '../../redux/features/adminDashboard/adminDashboardThunk'

/* ---------- Helpers ---------- */

const formatCurrency = amount =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount || 0)

const formatDate = date => {
  if (!date) return 'N/A'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return 'N/A'

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const formatChartDate = date => {
  if (!date) return ''

  const parsed = new Date(date.length === 7 ? `${date}-01` : date)

  if (Number.isNaN(parsed.getTime())) return date

  return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

// Axis ka max round number banata hai (1, 2, 5 x 10^n)
const niceMax = value => {
  if (value <= 0) return 1

  const power = 10 ** Math.floor(Math.log10(value))
  const fraction = value / power

  if (fraction <= 1) return power
  if (fraction <= 2) return 2 * power
  if (fraction <= 5) return 5 * power
  return 10 * power
}

const RANGES = [
  { value: '7d', label: '7D', text: 'last 7 days' },
  { value: '30d', label: '30D', text: 'last 30 days' },
  { value: '90d', label: '90D', text: 'last 90 days' },
  { value: '1y', label: '1Y', text: 'last year' }
]

const STATUS_COLORS = {
  paid: 'bg-green-100 text-green-700',
  active: 'bg-green-100 text-green-700',
  completed: 'bg-blue-100 text-blue-700',
  pending: 'bg-yellow-100 text-yellow-700',
  created: 'bg-yellow-100 text-yellow-700',
  paused: 'bg-orange-100 text-orange-700',
  failed: 'bg-red-100 text-red-700',
  cancelled: 'bg-red-100 text-red-700',
  refunded: 'bg-purple-100 text-purple-700',
  partially_refunded: 'bg-purple-100 text-purple-700',
  expired: 'bg-gray-100 text-gray-700'
}

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold capitalize ${
      STATUS_COLORS[status] || 'bg-gray-100 text-gray-600'
    }`}
  >
    {(status || 'unknown').replaceAll('_', ' ')}
  </span>
)

/* ---------- KPI card (icon left, number right) ---------- */

const KpiCard = ({
  icon: Icon,
  label,
  value,
  growth,
  rangeText,
  isCurrency
}) => {
  const hasGrowth = growth !== undefined && growth !== null
  const positive = Number(growth || 0) >= 0

  return (
    <div className='flex items-center gap-4 rounded-2xl border border-[#EDE6DA] bg-white p-5'>
      <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#B91C1C]'>
        <Icon size={26} />
      </div>

      <div className='min-w-0'>
        <p className='text-sm font-medium text-[#242424]'>{label}</p>

        <p className='mt-0.5 truncate text-2xl font-extrabold tabular-nums text-[#242424]'>
          {isCurrency
            ? formatCurrency(value)
            : Number(value || 0).toLocaleString('en-IN')}
        </p>

        {hasGrowth && (
          <p className='mt-1 flex flex-wrap items-center gap-1 text-xs'>
            <span
              className={`flex items-center gap-0.5 font-semibold ${
                positive ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {positive ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
              {positive ? '+' : '-'}
              {Math.abs(Number(growth))}%
            </span>
            <span className='text-gray-500'>vs {rangeText}</span>
          </p>
        )}
      </div>
    </div>
  )
}

/* ---------- Revenue chart (with Revenue / Subscriptions toggle) ---------- */

const RevenueCard = ({ data = [] }) => {
  const [metric, setMetric] = useState('revenue')
  const [hover, setHover] = useState(null)

  const chartData = useMemo(
    () => [...data].sort((a, b) => a.date.localeCompare(b.date)),
    [data]
  )

  // Subscriptions toggle tabhi dikhega jab API data mein woh series ho
  const hasSubscriptions = chartData.some(
    item => item.subscriptions !== undefined
  )
  const activeMetric = hasSubscriptions ? metric : 'revenue'

  const valueOf = item => Number(item[activeMetric] || 0)
  const formatValue = value =>
    activeMetric === 'revenue'
      ? formatCurrency(value)
      : Number(value).toLocaleString('en-IN')

  const width = 700
  const height = 260
  const left = 88
  const right = 16
  const top = 16
  const bottom = 32

  const maxValue = Math.max(...chartData.map(valueOf), 1)
  const roundedMax = niceMax(maxValue)

  const points = chartData.map((item, index) => ({
    x:
      left +
      (index / Math.max(chartData.length - 1, 1)) * (width - left - right),
    y: top + (1 - valueOf(item) / roundedMax) * (height - top - bottom),
    date: item.date,
    value: valueOf(item)
  }))

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ')

  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${height - bottom} L ${
        points[0].x
      } ${height - bottom} Z`
    : ''

  const gridLines = Array.from({ length: 6 }, (_, i) => ({
    value: (roundedMax / 5) * (5 - i),
    y: top + (i / 5) * (height - top - bottom)
  }))

  const labelStep = Math.max(1, Math.ceil(chartData.length / 7))
  const active = hover !== null ? points[hover] : null

  const tipWidth = 116
  const tipX = active
    ? Math.min(
        Math.max(active.x - tipWidth / 2, left),
        width - right - tipWidth
      )
    : 0
  const tipY = active ? Math.max(active.y - 52, 2) : 0

  return (
    <section className='min-w-0 rounded-2xl border border-[#EDE6DA] bg-white p-5 lg:col-span-3'>
      <div className='mb-3 flex items-center justify-between gap-3'>
        <h3 className='text-lg font-bold text-[#242424]'>Revenue Overview</h3>

        {hasSubscriptions && (
          <div className='flex gap-2'>
            {[
              { id: 'revenue', label: 'Revenue' },
              { id: 'subscriptions', label: 'Subscriptions' }
            ].map(item => (
              <button
                key={item.id}
                type='button'
                onClick={() => {
                  setMetric(item.id)
                  setHover(null)
                }}
                className={`cursor-pointer rounded-lg border px-4 py-1.5 text-sm font-semibold transition ${
                  activeMetric === item.id
                    ? 'border-[#8B1212] bg-[#8B1212] text-white'
                    : 'border-gray-300 bg-white text-[#242424] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {!chartData.length ? (
        <div className='flex h-60 items-center justify-center text-sm text-gray-400'>
          No data available for this period.
        </div>
      ) : (
        <div className='w-full overflow-x-auto'>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className='h-auto w-full min-w-[520px]'
            role='img'
            aria-label='Overview chart'
            onMouseLeave={() => setHover(null)}
          >
            <defs>
              <linearGradient id='areaFill' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0%' stopColor='#B91C1C' stopOpacity='0.22' />
                <stop offset='100%' stopColor='#B91C1C' stopOpacity='0.02' />
              </linearGradient>
            </defs>

            {gridLines.map((line, i) => (
              <g key={i}>
                <line
                  x1={left}
                  y1={line.y}
                  x2={width - right}
                  y2={line.y}
                  stroke='#EEF0F2'
                />
                <text
                  x={left - 10}
                  y={line.y + 4}
                  textAnchor='end'
                  fontSize='11'
                  fill='#4B5563'
                >
                  {formatValue(line.value)}
                </text>
              </g>
            ))}

            <path d={areaPath} fill='url(#areaFill)' />
            <path
              d={linePath}
              fill='none'
              stroke='#B91C1C'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />

            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={hover === i ? 5 : 3.5}
                fill='#B91C1C'
              />
            ))}

            {points.map((p, i) =>
              i % labelStep === 0 || i === points.length - 1 ? (
                <text
                  key={i}
                  x={p.x}
                  y={height - 10}
                  textAnchor='middle'
                  fontSize='11'
                  fill='#4B5563'
                >
                  {formatChartDate(p.date)}
                </text>
              ) : null
            )}

            {active && (
              <g pointerEvents='none'>
                <line
                  x1={active.x}
                  y1={top}
                  x2={active.x}
                  y2={height - bottom}
                  stroke='#B91C1C'
                  strokeOpacity='0.3'
                  strokeDasharray='3 3'
                />
                <rect
                  x={tipX}
                  y={tipY}
                  width={tipWidth}
                  height='40'
                  rx='8'
                  fill='#242424'
                />
                <text x={tipX + 10} y={tipY + 16} fontSize='11' fill='#BEB8AE'>
                  {formatChartDate(active.date)}
                </text>
                <text
                  x={tipX + 10}
                  y={tipY + 32}
                  fontSize='13'
                  fontWeight='700'
                  fill='white'
                >
                  {formatValue(active.value)}
                </text>
              </g>
            )}

            {/* Hover area */}
            {points.map((p, i) => {
              const from = i === 0 ? left : (points[i - 1].x + p.x) / 2
              const to =
                i === points.length - 1
                  ? width - right
                  : (p.x + points[i + 1].x) / 2

              return (
                <rect
                  key={i}
                  x={from}
                  y={top}
                  width={Math.max(to - from, 1)}
                  height={height - top - bottom}
                  fill='transparent'
                  className='cursor-pointer'
                  onMouseEnter={() => setHover(i)}
                />
              )
            })}
          </svg>
        </div>
      )}
    </section>
  )
}

/* ---------- Subscription status (donut + legend) ---------- */

const SUBSCRIPTION_ITEMS = [
  { key: 'active', label: 'Active', color: '#16A34A', always: true },
  { key: 'paused', label: 'Paused', color: '#FACC15', always: true },
  { key: 'completed', label: 'Completed', color: '#3B82F6', always: true },
  { key: 'cancelled', label: 'Cancelled', color: '#EF4444', always: true },
  { key: 'pending', label: 'Pending', color: '#A78BFA' },
  { key: 'expired', label: 'Expired', color: '#9CA3AF' }
]

const StatusCard = ({ status = {} }) => {
  const total = SUBSCRIPTION_ITEMS.reduce(
    (sum, item) => sum + Number(status[item.key] || 0),
    0
  )

  const radius = 54
  const circumference = 2 * Math.PI * radius
  const gap = total > 0 ? 1.5 : 0 // segments ke beech patla white gap
  let offset = 0

  // Zero wale pending/expired legend mein nahi dikhte
  const legend = SUBSCRIPTION_ITEMS.filter(
    item => item.always || Number(status[item.key] || 0) > 0
  )

  return (
    <section className='min-w-0 rounded-2xl border border-[#EDE6DA] bg-white p-5 lg:col-span-2'>
      <h3 className='mb-4 text-lg font-bold text-[#242424]'>
        Subscription Status
      </h3>

      <div className='flex flex-col items-center gap-6 sm:flex-row sm:justify-center'>
        <div className='relative h-44 w-44 shrink-0'>
          <svg viewBox='0 0 140 140' className='h-full w-full -rotate-90'>
            <circle
              cx='70'
              cy='70'
              r={radius}
              fill='none'
              stroke='#F0EBE3'
              strokeWidth='20'
            />

            {SUBSCRIPTION_ITEMS.map(item => {
              const count = Number(status[item.key] || 0)

              if (!count || !total) return null

              const length = (count / total) * circumference
              const segment = (
                <circle
                  key={item.key}
                  cx='70'
                  cy='70'
                  r={radius}
                  fill='none'
                  stroke={item.color}
                  strokeWidth='20'
                  strokeDasharray={`${Math.max(
                    length - gap,
                    0.01
                  )} ${circumference}`}
                  strokeDashoffset={-offset}
                >
                  <title>
                    {item.label}: {count}
                  </title>
                </circle>
              )

              offset += length

              return segment
            })}
          </svg>

          <div className='absolute inset-0 flex flex-col items-center justify-center'>
            <span className='text-3xl font-extrabold tabular-nums text-[#242424]'>
              {Number(status.active || 0).toLocaleString('en-IN')}
            </span>
            <span className='text-sm font-medium text-gray-600'>Active</span>
          </div>
        </div>

        <ul className='w-full max-w-[230px] space-y-3'>
          {legend.map(item => {
            const count = Number(status[item.key] || 0)
            const percentage = total
              ? ((count / total) * 100).toFixed(1)
              : '0.0'

            return (
              <li
                key={item.key}
                className='flex items-center justify-between gap-3 text-sm'
              >
                <span className='flex items-center gap-2 text-[#242424]'>
                  <span
                    className='h-3 w-3 rounded-full'
                    style={{ backgroundColor: item.color }}
                  />
                  {item.label}
                </span>

                <span className='font-semibold tabular-nums text-[#242424]'>
                  {count.toLocaleString('en-IN')}
                  <span className='ml-1 font-normal text-gray-500'>
                    ({percentage}%)
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Tables ---------- */

const TableCard = ({ title, onViewAll, children }) => (
  <section className='min-w-0 rounded-2xl border border-[#EDE6DA] bg-white p-5'>
    <div className='mb-4 flex items-center justify-between gap-3'>
      <h3 className='text-lg font-bold text-[#242424]'>{title}</h3>

      <button
        type='button'
        onClick={onViewAll}
        className='flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#B91C1C] transition hover:text-red-800'
      >
        View All
        <ArrowRight size={15} />
      </button>
    </div>

    {children}
  </section>
)

const Th = ({ children }) => (
  <th className='px-3 py-2.5 text-xs font-semibold text-[#242424] first:rounded-l-lg last:rounded-r-lg'>
    {children}
  </th>
)

const EmptyRows = ({ message }) => (
  <p className='py-10 text-center text-sm text-gray-400'>{message}</p>
)

/* ---------- Main ---------- */

const AdminDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    overview = {},
    revenueOverview = [],
    subscriptionStatus = {},
    recentPayments = [],
    recentSubscriptions = [],
    filters,
    loading,
    error
  } = useSelector(state => state.adminDashboard)

  useEffect(() => {
    dispatch(fetchAdminDashboard('30d'))
  }, [dispatch])

  const currentRange = filters?.range || '30d'
  const rangeText =
    RANGES.find(range => range.value === currentRange)?.text || 'last 30 days'

  const reload = () => dispatch(fetchAdminDashboard(currentRange))

  return (
    <div className='min-h-screen bg-[#FAF7F0] p-4 '>
      <div className='mx-auto  space-y-5'>
        {/* Header */}
        <header className='flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
          <div>
            <h1 className='text-2xl font-bold text-[#242424]'>Dashboard</h1>
            <p className='mt-0.5 text-sm text-gray-500'>
              Overview of your food subscription business
            </p>
          </div>

          <div className='flex items-center gap-2'>
            <div
              role='radiogroup'
              aria-label='Date range'
              className='flex rounded-lg border border-[#EDE6DA] bg-white p-1'
            >
              {RANGES.map(range => {
                const selected = currentRange === range.value

                return (
                  <button
                    key={range.value}
                    type='button'
                    role='radio'
                    aria-checked={selected}
                    disabled={loading}
                    onClick={() => dispatch(fetchAdminDashboard(range.value))}
                    className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed ${
                      selected
                        ? 'bg-[#8B1212] text-white'
                        : 'text-gray-500 hover:bg-[#FAF7F0] hover:text-[#242424]'
                    }`}
                  >
                    {range.label}
                  </button>
                )
              })}
            </div>

            <button
              type='button'
              onClick={reload}
              disabled={loading}
              title='Refresh'
              aria-label='Refresh dashboard'
              className='flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#EDE6DA] bg-white text-gray-600 transition hover:text-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-50'
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </header>

        {/* Error */}
        {error && (
          <div
            role='alert'
            className='flex flex-col gap-2 rounded-lg border border-red-200 bg-red-50 p-3 sm:flex-row sm:items-center sm:justify-between'
          >
            <p className='flex items-center gap-2 text-sm text-red-700'>
              <AlertCircle size={17} />
              {error}
            </p>
            <button
              type='button'
              onClick={reload}
              className='cursor-pointer text-sm font-semibold text-red-700 underline'
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading mein layout nahi hilta, bas dim hota hai */}
        <div
          className={`space-y-5 transition-opacity ${
            loading ? 'pointer-events-none opacity-60' : ''
          }`}
          aria-busy={loading}
        >
          {/* KPI cards */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
            <KpiCard
              icon={Users}
              label='Total Customers'
              value={overview.totalCustomers}
              growth={overview.growth?.customers}
              rangeText={rangeText}
            />

            <KpiCard
              icon={Package}
              label='Active Subscriptions'
              value={overview.activeSubscriptions}
              growth={overview.growth?.subscriptions}
              rangeText={rangeText}
            />

            <KpiCard
              icon={CreditCard}
              label='Total Revenue'
              value={overview.totalRevenue}
              growth={overview.growth?.revenue}
              rangeText={rangeText}
              isCurrency
            />

            {/* Backend field ka naam alag ho to yahan badal dena */}
            <KpiCard
              icon={UtensilsCrossed}
              label='Meals Delivered'
              value={overview.mealsDelivered ?? overview.totalMealsDelivered}
              growth={overview.growth?.meals ?? overview.growth?.mealsDelivered}
              rangeText={rangeText}
            />
          </div>

          {/* Chart + donut */}
          <div className='grid grid-cols-1 gap-5 lg:grid-cols-5'>
            <RevenueCard data={revenueOverview} />
            <StatusCard status={subscriptionStatus} />
          </div>

          {/* Tables */}
          <div className='grid grid-cols-1 gap-5 xl:grid-cols-2'>
            <TableCard
              title='Recent Payments'
              onViewAll={() => navigate('/admin/payments')}
            >
              {recentPayments.length === 0 ? (
                <EmptyRows message='No payment records found.' />
              ) : (
                <div className='overflow-x-auto'>
                  <table className='w-full min-w-[620px] text-left text-sm'>
                    <thead>
                      <tr className='bg-[#F3F4F6]'>
                        {/* <Th>Payment ID</Th> */}
                        <Th>Customer</Th>
                        <Th>Package</Th>
                        <Th>Amount</Th>
                        <Th>Status</Th>
                        <Th>Date</Th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentPayments.map(payment => (
                        <tr
                          key={payment._id}
                          className='border-b border-gray-100 transition last:border-0 hover:bg-[#FFFCF6]'
                        >
                          {/* <td className='whitespace-nowrap px-3 py-3 text-[#242424]'>
                            {payment.razorpayPaymentId ||
                              payment.receiptNumber ||
                              payment._id?.slice(-8)}
                          </td> */}
                          <td className='px-3 py-3 text-[#242424]'>
                            {payment.customerId?.fullName || 'Unknown'}
                          </td>
                          <td className='px-3 py-3 text-gray-600'>
                            {payment.packageSnapshot?.name || 'N/A'}
                          </td>
                          <td className='whitespace-nowrap px-3 py-3 font-semibold tabular-nums text-[#242424]'>
                            {formatCurrency(payment.amount)}
                          </td>
                          <td className='px-3 py-3'>
                            <StatusBadge status={payment.status} />
                          </td>
                          <td className='whitespace-nowrap px-3 py-3 text-gray-600'>
                            {formatDate(payment.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TableCard>

            <TableCard
              title='Recent Subscriptions'
              onViewAll={() => navigate('/admin/subscriptions')}
            >
              {recentSubscriptions.length === 0 ? (
                <EmptyRows message='No subscription records found.' />
              ) : (
                <div className='overflow-x-auto'>
                  <table className='w-full min-w-[560px] text-left text-sm'>
                    <thead>
                      <tr className='bg-[#F3F4F6]'>
                        <Th>Customer</Th>
                        <Th>Package</Th>
                        <Th>Start Date</Th>
                        <Th>End Date</Th>
                        <Th>Status</Th>
                      </tr>
                    </thead>

                    <tbody>
                      {recentSubscriptions.map(subscription => (
                        <tr
                          key={subscription._id}
                          className='border-b border-gray-100 transition last:border-0 hover:bg-[#FFFCF6]'
                        >
                          <td className='px-3 py-3 text-[#242424]'>
                            {subscription.customerId?.fullName || 'Unknown'}
                          </td>
                          <td className='px-3 py-3 text-gray-600'>
                            {subscription.packageSnapshot?.name || 'N/A'}
                          </td>
                          <td className='whitespace-nowrap px-3 py-3 text-gray-600'>
                            {formatDate(subscription.startDate)}
                          </td>
                          <td className='whitespace-nowrap px-3 py-3 text-gray-600'>
                            {formatDate(subscription.currentEndDate)}
                          </td>
                          <td className='px-3 py-3'>
                            <StatusBadge status={subscription.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </TableCard>
          </div>

          {filters?.endDate && (
            <p className='text-right text-xs text-gray-400'>
              Data period: {formatDate(filters.startDate)} –{' '}
              {formatDate(filters.endDate)}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
