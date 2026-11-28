import MobileBottomNav from "./components/MobileBottomNav"
import ScrollToTop from "./components/ScrollToTop"
import AppRoutes from "./routes"

const App = () => {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
      <MobileBottomNav />
    </>
  )
}

export default App
