import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import toast from 'react-hot-toast'

import { logoutAdmin } from '../../../redux/features/auth/authThunk'
import Modal from '../../../ui/Modal'

const LogoutModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { logoutLoading } = useSelector(state => state.auth)

  const [error, setError] = useState('')

  // Logout Handler
  const handleLogout = async () => {
    try {
      setError('')

      const response = await dispatch(logoutAdmin()).unwrap()

      toast.success(response?.message || 'Admin logged out successfully.')

      onClose?.()

      navigate('/admin', {
        replace: true
      })
    } catch (err) {
      console.error('Admin Logout Error:', err)

      const errorMessage =
        typeof err === 'string'
          ? err
          : err?.message || 'Unable to logout. Please try again.'

      setError(errorMessage)
      toast.error(errorMessage)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title='Confirm Logout'
      size='max-w-sm'
      closeDisabled={logoutLoading}
    >
      <div className='text-center'>
        {/* Confirmation */}
        <h3 className='font-semibold text-gray-800'>
          Are you sure you want to logout?
        </h3>

        <p className='mt-2 text-sm text-gray-500'>
          You will be logged out of your admin account.
        </p>

        {/* API Error */}
        {error && (
          <div
            role='alert'
            className='mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700'
          >
            {error}
          </div>
        )}

        {/* Actions */}
        <div className='mt-6 flex justify-end gap-3'>
          <button
            type='button'
            onClick={onClose}
            disabled={logoutLoading}
            className='rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50'
          >
            Cancel
          </button>

          <button
            type='button'
            onClick={handleLogout}
            disabled={logoutLoading}
            className='flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <LogOut size={16} />

            {logoutLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default LogoutModal
