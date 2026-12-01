import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

const CustomerProtected = () => {
  const location = useLocation()

  const { isAuthenticated, customer } = useSelector(state => state.customerAuth)

  return isAuthenticated && customer ? (
    <Outlet />
  ) : (
    <Navigate to='/customer' replace state={{ from: location }} />
  )
}

export default CustomerProtected
