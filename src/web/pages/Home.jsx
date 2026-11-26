import BusinessInfoSection from "../../components/Home/BusinessInfoSection"
import CTASection from "../../components/Home/CTASection"
import CustomerReviews from "../../components/Home/CustomerReviews"
import FlexibleSubscription from "../../components/packages/FlexibleSubscription"
import HeroSection from "../../components/Home/HeroSection"
import HowItWorks from "../../components/Home/HowItWorks"
import MealPlans from "../../components/packages/MealPlans"
import TodaysSpecial from "../../components/Home/TodaysSpecial"

const Home = () => {
  return (
    <main>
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
