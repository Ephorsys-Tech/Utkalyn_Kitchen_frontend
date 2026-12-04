import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ProtectedRoute = () => {
  const { isAuthenticated, admin } = useSelector(state => state.auth)

  return isAuthenticated && admin ? (
    <Outlet />
  ) : (
    <Navigate to='/admin' replace />
  )
}

export default ProtectedRoute
