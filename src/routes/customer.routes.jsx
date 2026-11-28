import { Route } from 'react-router-dom'

import CustomerLogin from '../Customer/pages/CustomerLogin'
import CustomerProtected from './customerProtected.routes'
import CustomerLayout from '../layouts/CustomerLayout'
import CustomerDashboard from '../Customer/pages/CustomerDashboard'
import CustomerRegister from '../Customer/pages/CustomerRegister'

const CustomerRoutes = (
  <Route path='/customer' element={<CustomerLayout />}>
    {/* Public Routes */}
    <Route index element={<CustomerLogin />} />
    <Route path='register' element={<CustomerRegister />} />

    {/* Protected Routes */}
    <Route element={<CustomerProtected />}>
      <Route path='dashboard' element={<CustomerDashboard />} />
    </Route>
  </Route>
)

export default CustomerRoutes
