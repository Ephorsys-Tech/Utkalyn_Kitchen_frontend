
import { motion } from "framer-motion";
import { FileText, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. About Our Services",
    content: "Utkalyn Kitchen provides food ordering and meal subscription services. Available meals, daily and weekly plans, prices and delivery details are displayed on our website and may vary depending on availability and location."
  },
  {
    title: "2. Customer Accounts",
    content: "Customers are responsible for providing accurate information when registering and using our services.",
    points: [
      "Keep your account information accurate and up to date.",
      "Maintain the confidentiality of your login credentials.",
      "Notify us if you suspect unauthorised access to your account.",
      "Do not misuse the website or another customer's account."
    ]
  },
  {
    title: "3. Orders and Meal Availability",
    content: "All orders are subject to availability and confirmation. Menu items, ingredients and availability may change. If a selected meal becomes unavailable, our actual notification, substitution and refund procedure should be followed and communicated to the customer."
  },
  {
    title: "4. Meal Subscription Plans",
    content: "Utkalyn Kitchen may offer daily and weekly meal subscription plans. The price, duration, meal schedule and services included will be displayed when selecting a plan. Any renewal or automatic payment arrangement must be clearly disclosed before the customer confirms the subscription."
  },
  {
    title: "5. Pricing and Payments",
    content: "Prices and applicable additional charges will be displayed before checkout. Customers should review their order details and total amount before confirming payment.",
    points: [
      "Payment methods: [Add your actual payment methods].",
      "Payment provider: [Add your payment provider].",
      "Applicable taxes or delivery charges should be disclosed before checkout."
    ]
  },
  {
    title: "6. Cancellations and Refunds",
    content: "Meal cancellations, meal skips, subscription changes and refunds are subject to the cancellation and refund policy communicated to customers when purchasing a plan.",
    points: [
      "Cancellation deadline: [Add your actual deadline].",
      "Eligible cancellation dates: [Add your actual rules].",
      "Refund eligibility: [Add your actual conditions].",
      "Refund processing time: [Add your actual timeframe]."
    ]
  },
  {
    title: "7. Delivery",
    content: "Customers must provide a complete and accurate delivery address and contact number. Delivery times may depend on the delivery location, meal schedule, availability and operational conditions.",
    points: [
      "Delivery areas: [Add your service areas].",
      "Delivery timings: [Add your delivery time windows].",
      "Delivery charges: [Add your actual delivery charges]."
    ]
  },
  {
    title: "8. Food Allergies and Dietary Preferences",
    content: "Customers should inform us about relevant food allergies or dietary requirements before placing an order. Please contact us to confirm whether a particular meal is suitable for your needs. Add accurate information about ingredients and cross-contact risks based on your actual kitchen practices."
  },
  {
    title: "9. Acceptable Website Use",
    content: "You agree not to use our website for unlawful activities, attempt unauthorised access, interfere with website operations or misuse our services."
  },
  {
    title: "10. Changes to Services and Terms",
    content: "We may update our menu, subscription offerings, website features or these Terms and Conditions from time to time. Updated terms will be published on this page, subject to applicable law and any required customer notice."
  },
  {
    title: "11. Governing Law",
    content: "These terms are subject to the applicable laws of India. Any jurisdiction and dispute-resolution provisions should be finalised based on the business's actual location and applicable law."
  }
];

const TermsAndConditions = () => {
  return (
    <section className="bg-[#FAF7F0] px-4 py-8 sm:px-8 lg:px-14 xl:px-20 lg:py-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.85fr_1.65fr] lg:gap-8">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-2xl bg-red-600 px-6 py-8 text-white shadow-lg sm:px-9 sm:py-10 lg:min-h-[430px] lg:px-8 lg:py-10"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
            <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full border-[25px] border-yellow-400/20" />

            <div className="relative z-10">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-yellow-400">
                <FileText size={29} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-yellow-300">
                Clear & Simple
              </p>

              <h1 className="text-3xl font-bold leading-tight sm:text-4xl xl:text-[46px]">
                Terms &
                <span className="block text-yellow-400">Conditions</span>
              </h1>

              <div className="my-6 h-1 w-16 rounded-full bg-yellow-400" />

              <p className="max-w-sm text-sm leading-7 text-red-50 sm:text-base">
                A few important things to know before enjoying fresh meals
                and subscriptions from Utkalyn Kitchen.
              </p>

              <div className="mt-10 border-t border-white/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Utkalyn Kitchen
                </p>
                <p className="mt-2 text-sm text-white/80">
                  Fresh meals. Simple subscriptions. Better everyday eating.
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-2xl border border-[#F0E8DA] bg-white px-5 py-7 shadow-[0_8px_30px_rgba(75,50,20,0.06)] sm:px-8 sm:py-9 lg:px-9"
          >
            <div className="mb-6 border-b border-[#F0E8DA] pb-5">
              <h2 className="text-xl font-bold text-[#242424]">
                Terms of Service
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                These Terms and Conditions govern your use of the Utkalyn Kitchen
                website and its food ordering and subscription services. By
                accessing our website or placing an order, you agree to these
                terms.
              </p>
            </div>

            <div className="space-y-7">
              {sections.map((item) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="border-b border-[#F0E8DA] pb-6 last:border-0 last:pb-0"
                >
                  <h3 className="mb-2 text-base font-bold text-red-700 sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {item.content}
                  </p>

                  {item.points && (
                    <ul className="mt-3 space-y-2 pl-5 text-sm leading-7 text-gray-600">
                      {item.points.map((point) => (
                        <li key={point} className="list-disc pl-1">
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>

            {/* CONTACT */}
            <div className="mt-7 rounded-xl border border-[#F0E8DA] bg-[#FAF7F0] p-5">
              <h3 className="mb-2 text-base font-bold text-red-700">
                12. Contact Us
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                For questions about these Terms and Conditions, please contact
                Utkalyn Kitchen.
              </p>
              <p className="mt-3 text-sm font-semibold text-[#242424]">
                Email: [Add your official support email]
              </p>
              <p className="text-sm font-semibold text-[#242424]">
                Address: [Add your business address]
              </p>
            </div>

            <p className="mt-6 text-xs text-gray-400">
              Last updated: [Add publication date]
            </p>
          </motion.div>
        </div>

        {/* BACK HOME */}
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>

      </div>
    </section>
  );
};

export default TermsAndConditions;
