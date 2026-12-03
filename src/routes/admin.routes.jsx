import { Route } from 'react-router-dom'

import AdminLogin from '../admin/pages/AdminLogin'
import AdminForgotPassword from '../admin/pages/AdminForgotPassword'

import AdminLayout from '../layouts/AdminLayout'
import AdminDashboard from '../admin/pages/AdminDashboard'
import AdminCustomers from '../admin/pages/AdminCustomers'
import AdminMenuManagement from '../admin/pages/AdminMenuManagement'
import AdminSubscriptionManagement from '../admin/pages/AdminSubscriptionManagement'
import ProtectedRoute from './protected.routes'

const AdminRoutes = (
  <Route path='/admin'>
    {/* Public Routes */}

    <Route index element={<AdminLogin />} />

    <Route path='forgot-password' element={<AdminForgotPassword />} />

    {/* Protected Routes */}

    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route path='dashboard' element={<AdminDashboard />} />
        <Route path='customers' element={<AdminCustomers />} />
        <Route path="menu" element={<AdminMenuManagement />} />
        <Route path="subscription" element={<AdminSubscriptionManagement />} />


      </Route>
    </Route>
  </Route>
)

export default AdminRoutes
