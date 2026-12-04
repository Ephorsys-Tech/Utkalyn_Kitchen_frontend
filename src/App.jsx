import ScrollToTop from './components/ScrollToTop'
import Toaster from './components/Toaster'
import AppRoutes from './routes'
import AuthBootstrap from './components/AuthBootstrap'

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Toaster />

      <AuthBootstrap>
        <AppRoutes />
      </AuthBootstrap>
    </>
  )
}

export default App
