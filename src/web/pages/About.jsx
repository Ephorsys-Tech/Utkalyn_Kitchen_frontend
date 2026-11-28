import AboutCTA from "../../components/About/AboutCTA"
import AboutHero from "../../components/About/AboutHero"
import OurMission from "../../components/About/OurMission"
import OurStory from "../../components/About/OurStory"
import WhyChooseUs from "../../components/About/WhyChooseUs"

const About = () => {
  return (
    <main>
      <AboutHero />
      <OurStory />
     <WhyChooseUs/>
 <OurMission />
      <AboutCTA />
    </main>
  )
}

export default About
