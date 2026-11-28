import { Routes } from 'react-router-dom'
import PublicRoutes from './public.routes'
import AdminRoutes from './admin.routes'
import CustomerRoutes from './customer.routes'

const AppRoutes = () => {
  return (
    <Routes>
      {PublicRoutes}
      {AdminRoutes}
      {CustomerRoutes}
    </Routes>
  )
}

export default AppRoutes
