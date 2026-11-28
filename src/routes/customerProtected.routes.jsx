import { Navigate, Outlet } from 'react-router-dom'

const CustomerProtected = () => {
  const isAuthenticated = true
  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to='/customer' replace />
  )
}

export default CustomerProtected
