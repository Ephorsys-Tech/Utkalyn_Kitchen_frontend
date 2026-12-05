import { CreditCard, Loader2 } from 'lucide-react'
import useCustomerPayment from '../../hooks/useCustomerPayment'

const CompletePaymentButton = ({ subscription, onSuccess }) => {
  const { startSubscriptionPayment, processingSubscriptionId } =
    useCustomerPayment()

  // Show button only for pending payments
  if (
    subscription?.status !== 'pending' ||
    subscription?.paymentStatus !== 'pending'
  ) {
    return null
  }

  const isProcessing = processingSubscriptionId === subscription?._id

  return (
    <button
      type='button'
      disabled={isProcessing}
      onClick={() => startSubscriptionPayment(subscription, onSuccess)}
      className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60'
    >
      {isProcessing ? (
        <>
          <Loader2 size={16} className='animate-spin' />
          Processing Payment...
        </>
      ) : (
        <>
          <CreditCard size={16} />
          Complete Payment
        </>
      )}
    </button>
  )
}

export default CompletePaymentButton
