import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  closeDisabled = false,
  size = 'max-w-md'
}) => {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    const handleEscape = event => {
      if (event.key === 'Escape' && !closeDisabled) {
        onClose?.()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose, closeDisabled])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className='fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#38291F]/40 px-3 py-5 backdrop-blur-sm sm:px-5'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`relative my-auto flex max-h-[92vh] w-full ${size} flex-col overflow-hidden rounded-2xl border border-[#EFE5DA] bg-white shadow-[0_20px_70px_rgba(65,43,27,0.18)]`}
          >
            {/* Header */}
            <div className='flex shrink-0 items-start justify-between gap-4 border-b border-[#F0E8E0] bg-gradient-to-r from-[#FFF9F2] to-white px-5 py-4 sm:px-6'>
              <h2 className='text-xl font-bold text-[#292522]'>{title}</h2>

              <button
                type='button'
                onClick={onClose}
                disabled={closeDisabled}
                aria-label='Close modal'
                className='shrink-0 cursor-pointer rounded-xl border border-[#EFE5DA] bg-white p-1 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50'
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className='min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6'>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default Modal
