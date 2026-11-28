import {Routes } from 'react-router-dom'
import PublicRoutes from './public.routes'
import AdminRoutes from './admin.routes'

const AppRoutes = () => {
  return (
      <Routes>
        {PublicRoutes}
        {AdminRoutes}
      </Routes>
  )
}

export default AppRoutes
