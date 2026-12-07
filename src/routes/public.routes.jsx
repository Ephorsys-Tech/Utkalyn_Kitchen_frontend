import { Route } from 'react-router-dom'
import Home from '../web/pages/Home'
import Menu from '../web/pages/Menu'
import About from '../web/pages/About'
import Package from '../web/pages/Package'
import Contact from '../web/pages/Contact'
import NotFound from '../NotFound'
import MainLayout from '../layouts/MainLayout'
import PackageDetails from '../web/pages/PackageDetails'
import PrivacyPolicy from '../web/pages/PrivacyPolicy'
import TermsAndConditions from '../web/pages/TermsAndConditions'

const PublicRoutes = (
  <Route path='/' element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path='/menu' element={<Menu />} />
    <Route path='/about' element={<About />} />
    <Route path='/packages' element={<Package />} />
    <Route path='/packages/:slug' element={<PackageDetails />} />
    <Route path='/contact' element={<Contact />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
<Route path="/terms-and-conditions" element={<TermsAndConditions />} />
    <Route path='*' element={<NotFound />} />
  </Route>
)

export default PublicRoutes
