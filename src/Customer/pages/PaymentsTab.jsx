import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Wallet, CreditCard, Receipt, IndianRupee } from 'lucide-react'

import { formatPaymentDate } from './dateUtils'
import { fetchCustomerPaymentHistory } from '../../redux/features/customerSubscription/customerSubscriptionThunk'

const PaymentsTab = () => {
  const dispatch = useDispatch()

  const {
    paymentHistory = [],
    totalPayments = 0,
    paymentHistoryLoading,
    paymentHistoryError
  } = useSelector(state => state.customerSubscription)

  // Fetch payment history when the customer opens My Payments.
  useEffect(() => {
    dispatch(fetchCustomerPaymentHistory())
  }, [dispatch])

  return (
    <section className='overflow-hidden rounded-2xl bg-white shadow-[0_5px_25px_rgba(0,0,0,0.045)] sm:rounded-[24px]'>
      <div className='border-b border-gray-100 px-4 py-5 sm:px-8 sm:py-6'>
        <div className='flex items-center gap-3'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-700'>
            <Wallet size={21} />
          </div>

          <div>
            <h3 className='text-lg font-extrabold text-[#242424] sm:text-xl'>
              My Payments
            </h3>

            <p className='mt-0.5 text-[10px] text-gray-500 sm:text-xs'>
              View your subscription payment history.
            </p>
          </div>
        </div>
      </div>

      <div className='p-4 sm:p-8'>
        {paymentHistoryLoading ? (
          <div className='rounded-xl bg-[#FAF7F0]/60 px-4 py-12 text-center text-sm text-gray-500'>
            Loading your payment history...
          </div>
        ) : paymentHistoryError ? (
          <div className='rounded-xl border border-red-100 bg-red-50 px-4 py-6 text-center'>
            <p className='text-sm font-semibold text-red-700'>
              Unable to load payment history
            </p>

            <p className='mt-1 text-xs text-red-600'>{paymentHistoryError}</p>

            <button
              type='button'
              onClick={() => dispatch(fetchCustomerPaymentHistory())}
              className='mt-4 rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-800 cursor-pointer'
            >
              Try Again
            </button>
          </div>
        ) : paymentHistory.length > 0 ? (
          <div className='space-y-3'>
            <div className='mb-4 flex items-center justify-between'>
              <p className='text-xs text-gray-500'>
                {totalPayments} transaction{totalPayments === 1 ? '' : 's'}
              </p>

              <button
                type='button'
                onClick={() => dispatch(fetchCustomerPaymentHistory())}
                className='text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer'
              >
                Refresh
              </button>
            </div>

            {paymentHistory.map(payment => {
              const paymentStatus = String(payment.status || '').toLowerCase()

              const statusClass =
                paymentStatus === 'paid'
                  ? 'bg-green-50 text-green-700'
                  : paymentStatus === 'pending' || paymentStatus === 'created'
                  ? 'bg-amber-50 text-amber-700'
                  : paymentStatus === 'refunded' ||
                    paymentStatus === 'partially_refunded'
                  ? 'bg-blue-50 text-blue-700'
                  : 'bg-red-50 text-red-700'

              const planName =
                payment.subscriptionId?.packageSnapshot?.name ||
                payment.packageSnapshot?.name ||
                'Subscription Payment'

              const transactionId =
                payment.razorpayPaymentId || payment.razorpayOrderId

              return (
                <div
                  key={payment._id}
                  className='flex flex-col gap-3 rounded-xl border border-gray-100 bg-[#FAF7F0]/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4'
                >
                  <div className='flex min-w-0 items-center gap-3'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-red-700 shadow-sm'>
                      <Receipt size={19} />
                    </div>

                    <div className='min-w-0'>
                      <p className='truncate text-xs font-bold text-[#242424] sm:text-sm'>
                        {planName}
                      </p>

                      <p className='mt-1 text-[10px] text-gray-500 sm:text-xs'>
                        {formatPaymentDate(payment.paidAt || payment.createdAt)}
                      </p>

                      {transactionId && (
                        <p className='mt-1 break-all text-[9px] text-gray-400'>
                          Transaction ID: {transactionId}
                        </p>
                      )}

                      {payment.paymentMethod && (
                        <p className='mt-1 text-[10px] capitalize text-gray-500'>
                          Method: {payment.paymentMethod}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className='flex items-center justify-between gap-3 sm:flex-col sm:items-end'>
                    <p className='flex items-center text-base font-extrabold text-[#242424]'>
                      <IndianRupee size={14} />

                      {Number(payment.amount || 0).toLocaleString('en-IN')}
                    </p>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[9px] font-bold capitalize ${statusClass}`}
                    >
                      {payment.status || 'Unknown'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className='flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-[#FAF7F0]/50 px-5 py-12 text-center sm:py-16'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700'>
              <CreditCard size={27} />
            </div>

            <h4 className='mt-4 text-sm font-bold text-[#242424] sm:text-base'>
              No Payment History Yet
            </h4>

            <p className='mt-2 max-w-sm text-[10px] leading-5 text-gray-500 sm:text-xs'>
              Your subscription payments will appear here once payment records
              are available.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default PaymentsTab
