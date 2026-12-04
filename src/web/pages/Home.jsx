import BusinessInfoSection from "../../components/Home/BusinessInfoSection"
import CTASection from "../../components/Home/CTASection"
import CustomerReviews from "../../components/Home/CustomerReviews"
import HeroSection from "../../components/Home/HeroSection"
import HowItWorks from "../../components/Home/HowItWorks"
import TodaysSpecial from "../../components/Home/TodaysSpecial"
import SEO from "../../components/SEO"

const Home = () => {
  return (
    <main>
       
         <SEO
        title="Utkalyn Kitchen | Fresh Daily Food & Meal Subscriptions"
        description="Discover Utkalyn Kitchen for fresh daily meals, flexible food subscriptions, and convenient meal plans. Explore our menu and choose your food package."
      />
        <HeroSection/>
        <BusinessInfoSection/>
        <TodaysSpecial/>
        <HowItWorks/>
       
        <CustomerReviews />
        <CTASection/>

    </main>
  )
}

export default Home
