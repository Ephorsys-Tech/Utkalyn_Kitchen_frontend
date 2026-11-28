import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

const CustomerLayout = () => {
  return (
    <div>
      <div>
        <Navbar />
        <main className='min-h-screen'>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default CustomerLayout
