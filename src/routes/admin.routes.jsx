import { Route } from 'react-router-dom'

import AdminLogin from '../admin/pages/AdminLogin'
import AdminForgotPassword from '../admin/pages/AdminForgotPassword'

import AdminLayout from '../layouts/AdminLayout'
import AdminDashboard from '../admin/pages/AdminDashboard'
import AdminCustomers from '../admin/pages/AdminCustomers'
import AdminMenuManagement from '../admin/pages/AdminMenuManagement'
import AdminSubscriptionManagement from '../admin/pages/AdminSubscriptionManagement'
import AdminTodayMeals from '../admin/pages/AdminTodayMeals'

import ProtectedRoute from './protected.routes'
import AdminCustomerDetails from '../admin/pages/CustomerDetails'
import AdminCustomerEdit from '../admin/pages/EditCustomer'
import AdminSubscriptionRequests from '../admin/pages/AdminSubscriptionRequests'
import AdminSubscriptionRequestDetails from '../admin/pages/AdminSubscriptionRequestDetails'

const AdminRoutes = (
  <Route path='/admin'>
    {/* Public Routes */}
    <Route index element={<AdminLogin />} />
    <Route path='forgot-password' element={<AdminForgotPassword />} />

    {/* Protected Routes */}
    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route path='dashboard' element={<AdminDashboard />} />

        {/* Today's Meals */}
        <Route path='today-meals' element={<AdminTodayMeals />} />

        {/* Customer Management */}
        <Route path='customers' element={<AdminCustomers />} />
        <Route
          path='customers/:customerId'
          element={<AdminCustomerDetails />}
        />
        <Route
          path='customers/:customerId/edit'
          element={<AdminCustomerEdit />}
        />

        <Route
          path='/admin/subscription-requests'
          element={<AdminSubscriptionRequests />}
        />

        <Route
          path='/admin/subscription-requests/:id'
          element={<AdminSubscriptionRequestDetails />}
        />

        {/* Other Management */}
        <Route path='menu' element={<AdminMenuManagement />} />
        <Route path='subscription' element={<AdminSubscriptionManagement />} />
      </Route>
    </Route>
  </Route>
)

export default AdminRoutes
