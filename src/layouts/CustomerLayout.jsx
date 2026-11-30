import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import MobileBottomNav from '../components/MobileBottomNav'

const CustomerLayout = () => {
  return (
    <div>
      <div>
        <Navbar />
        <main className='min-h-screen'>
          <Outlet />
        </main>
        <Footer />
         <MobileBottomNav/>
      </div>
    </div>
  )
}

export default CustomerLayout
