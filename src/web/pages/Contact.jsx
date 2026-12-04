import ContactHero from '../../components/contact/ContactHero'
import ContactInfo from '../../components/contact/ContactInfo'
import ContactForm from '../../components/contact/ContactForm'
import ContactCTA from '../../components/contact/ContactCTA'
import SEO from '../../components/SEO'

const Contact = () => {
  return (
    <main>
      <SEO
  title="Contact Utkalyn Kitchen | Meal Subscription Enquiries"
  description="Get in touch with Utkalyn Kitchen for meal subscription enquiries, food packages, daily menus, and customer support."
/>
         <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactCTA />
    </main>
  )
}

export default Contact
