
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Information We Collect",
    content: "When you use Utkalyn Kitchen, we may collect information such as:",
    points: [
      "Your name, email address and phone number.",
      "Your delivery address and delivery instructions.",
      "Your account, meal preferences and subscription details.",
      "Your order history and customer support communications.",
      "Technical information about website usage, where collected."
    ]
  },
  {
    title: "2. How We Use Your Information",
    content: "We use customer information to provide and improve our services, including:",
    points: [
      "Creating and managing your customer account.",
      "Processing meal orders and subscriptions.",
      "Preparing and coordinating meal deliveries.",
      "Sending order updates and important service notifications.",
      "Responding to customer questions and support requests.",
      "Improving our website and customer experience."
    ]
  },
  {
    title: "3. Payments and Transactions",
    content: "Payments may be processed through third-party payment providers. Their privacy policies and security practices may also apply to your payment information. Utkalyn Kitchen handles payment-related information according to its actual payment processing arrangements.",
    points: [
      "Payment provider: [Add your payment provider].",
      "Add details of any payment information stored or received by Utkalyn Kitchen."
    ]
  },
  {
    title: "4. Sharing of Information",
    content: "We do not sell personal information. Where necessary, information may be shared with service providers who help us operate our business, such as payment processors, delivery partners and website hosting providers. Information may also be disclosed where required by law."
  },
  {
    title: "5. Data Security",
    content: "We take reasonable steps to protect your personal information against unauthorised access, loss, misuse or disclosure. However, no online platform or electronic storage method can guarantee complete security."
  },
  {
    title: "6. Data Retention",
    content: "We retain personal information only for as long as necessary for the purposes described in this policy or as required by applicable law. Our account deletion and record-retention procedures should be specified here."
  },
  {
    title: "7. Cookies and Website Technologies",
    content: "Our website may use cookies or similar technologies to support essential website functions, remember preferences and understand website usage. Details of the actual cookies and analytics tools used should be added here."
  },
  {
    title: "8. Your Privacy Rights",
    content: "Subject to applicable law, you may request access to, correction of or deletion of your personal information. You may also contact us with questions about how your information is handled."
  },
  {
    title: "9. Changes to This Policy",
    content: "We may update this Privacy Policy when our services or practices change. The updated version will be published on this page with a revised update date."
  }
];

const PrivacyPolicy = () => {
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
                <ShieldCheck size={29} />
              </div>

              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-yellow-300">
                Your Trust Matters
              </p>

              <h1 className="text-3xl font-bold leading-tight sm:text-4xl xl:text-[46px]">
                Privacy
                <span className="block text-yellow-400">Policy</span>
              </h1>

              <div className="my-6 h-1 w-16 rounded-full bg-yellow-400" />

              <p className="max-w-sm text-sm leading-7 text-red-50 sm:text-base">
                Your privacy is important to us. Here's how we handle and
                protect your personal information when you use Utkalyn Kitchen.
              </p>

              <div className="mt-10 border-t border-white/20 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-yellow-300">
                  Utkalyn Kitchen
                </p>
                <p className="mt-2 text-sm text-white/80">
                  Your information. Your trust. Our responsibility.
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
                Privacy & Information Protection
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                This Privacy Policy explains how Utkalyn Kitchen ("we", "our",
                or "us") collects, uses and protects information when you visit
                our website, create an account, order meals or subscribe to our
                services.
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
                10. Contact Us
              </h3>
              <p className="text-sm leading-7 text-gray-600">
                For questions or requests relating to this Privacy Policy,
                contact Utkalyn Kitchen.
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

export default PrivacyPolicy;
