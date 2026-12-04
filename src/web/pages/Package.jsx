import FlexibleSubscription from '../../components/packages/FlexibleSubscription'
import MealPlans from '../../components/packages/MealPlans'
import SubscriptionSteps from '../../components/packages/SubscriptionSteps'
import SEO from '../../components/SEO'

const Package = () => {
  return (
    <main>
      <SEO
        title='Meal Subscription Plans | Utkalyn Kitchen'
        description='Explore Utkalyn Kitchen meal subscription plans. Choose flexible daily and weekly food packages for convenient fresh meals.'
      />
      <MealPlans />
      <FlexibleSubscription />
      <SubscriptionSteps />
    </main>
  )
}

export default Package
