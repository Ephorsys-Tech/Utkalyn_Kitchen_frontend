import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import MobileBottomNav from '../components/MobileBottomNav'

const MainLayout = () => {
  return (
    <div className='min-h-screen'>
      <Navbar />

      {/* Global Navbar Spacing */}
      <main className='min-h-screen pt-[82px] pb-24 lg:pb-0'>
        <Outlet />
      </main>

      <Footer />

      <MobileBottomNav />
    </div>
  )
}

export default MainLayout
