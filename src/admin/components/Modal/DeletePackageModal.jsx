import React from 'react'
import { AlertTriangle, PowerOff, LoaderCircle } from 'lucide-react'
import Modal from '../../../ui/Modal'

const DeletePackageModal = ({
  isOpen,
  onClose,
  onConfirm,
  packageName = 'this package',
  loading = false
}) => {
  const handleConfirm = () => {
    if (!loading) {
      onConfirm?.()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title='Deactivate Package'
      size='max-w-md'
      closeDisabled={loading}
    >
      <div className='p-1'>
        <div className='flex flex-col items-center text-center'>
          <h2 className='mt-4 text-lg font-semibold text-gray-800'>
            Deactivate this package?
          </h2>

          <p className='mt-1.5 text-sm leading-6 text-gray-500'>
            <span className='font-semibold text-gray-800'>{packageName}</span>{' '}
            will no longer be available for new subscriptions.
          </p>
        </div>

        {/* Info note */}
        <div className='mt-4 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-800'>
          Existing subscribers are not affected. You can edit and activate the
          package again anytime.
        </div>

        <div className='mt-5 flex gap-3'>
          <button
            type='button'
            onClick={onClose}
            disabled={loading}
            className='flex-1 rounded-lg border cursor-pointer border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'
          >
            Cancel
          </button>

          <button
            type='button'
            onClick={handleConfirm}
            disabled={loading}
            className='flex flex-1 items-center justify-center cursor-pointer gap-2 rounded-lg bg-[#a91d24] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8f171e] disabled:cursor-not-allowed disabled:opacity-60'
          >
            {loading ? (
              <>
                <LoaderCircle size={16} className='animate-spin' />
                Deactivating...
              </>
            ) : (
              <>
                <PowerOff size={16} />
                Deactivate
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default DeletePackageModal
