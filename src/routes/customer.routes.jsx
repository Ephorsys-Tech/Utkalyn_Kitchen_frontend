import { Route } from 'react-router-dom'

import CustomerLogin from '../Customer/pages/CustomerLogin'
import CustomerProtected from './customerProtected.routes'
import CustomerLayout from '../layouts/CustomerLayout'
import CustomerDashboard from '../Customer/pages/CustomerDashboard'
import CustomerRegister from '../Customer/pages/CustomerRegister'
import CustomerForgotPassword from '../Customer/pages/CustomerForgotPassword'
import CustomerVerifyPhoneOtp from '../Customer/pages/CustomerVerifyPhoneOtp'
import CustomerForgotPasswordOtp from '../Customer/pages/CustomerForgotPasswordOtp'
import CustomerResetPassword from '../Customer/pages/CustomerResetPassword'

const CustomerRoutes = (
  <Route path='/customer' element={<CustomerLayout />}>
    {/* Public Routes */}
    <Route index element={<CustomerLogin />} />

    <Route path='register' element={<CustomerRegister />} />

    {/* Registration Phone Verification */}
    <Route path='verify-phone-otp' element={<CustomerVerifyPhoneOtp />} />

    {/* Forgot Password Flow */}
    <Route path='forgot-password' element={<CustomerForgotPassword />} />

    <Route path='forgot-password-otp' element={<CustomerForgotPasswordOtp />} />

    <Route path='reset-password' element={<CustomerResetPassword />} />

    {/* Protected Routes */}
    <Route element={<CustomerProtected />}>
      <Route path='dashboard' element={<CustomerDashboard />} />
    </Route>
  </Route>
)

export default CustomerRoutes
