import AboutCTA from "../../components/About/AboutCTA"
import AboutHero from "../../components/About/AboutHero"
import OurMission from "../../components/About/OurMission"
import OurStory from "../../components/About/OurStory"
import WhyChooseUs from "../../components/About/WhyChooseUs"
import SEO from "../../components/SEO"

const About = () => {
  return (
    <main>
      <SEO
  title="About Utkalyn Kitchen | Fresh Food & Meal Subscriptions"
  description="Learn about Utkalyn Kitchen, our approach to fresh daily meals, flexible food subscriptions, and convenient meal plans."
/>
      <AboutHero />
      <OurStory />
     <WhyChooseUs/>
 <OurMission />
      <AboutCTA />
    </main>
  )
}

export default About
