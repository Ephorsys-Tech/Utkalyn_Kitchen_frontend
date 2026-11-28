
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Headset,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    title: "Phone Numbers",
    value: "+91 XXXXX XXXXX",
    color: "bg-orange-500",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "hello@yourfoodbrand.com",
    color: "bg-blue-500",
    href: "mailto:hello@yourfoodbrand.com",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Your City, India",
    color: "bg-red-500",
    href: null,
  },
  {
    icon: Headset,
    title: "Support",
    value: "24/7 Support",
    color: "bg-lime-600",
    href: null,
  },
];

const ContactDetails = () => {
  return (
    <section className="bg-[#FAF7F0] px-5 pb-2 pt-12 sm:px-8 sm:pt-8 lg:px-14 xl:px-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactDetails.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              className={`group relative flex min-h-[100px] items-end justify-end overflow-hidden rounded-lg ${item.color} px-5 py-5 text-right text-white shadow-[0_4px_0_#242424]`}
            >
              {/* Decorative icon circle */}
              <div className="absolute -left-3 -top-3 flex h-16 w-16 items-center justify-center rounded-full bg-black/10">
                <Icon size={20} strokeWidth={2.5} />
              </div>

              {/* Decorative bottom icon */}
              <Icon
                size={42}
                className="absolute -bottom-3 -left-2 rotate-[-15deg] text-white/15"
              />

              <div className="relative z-10">
                <p className="text-sm font-bold sm:text-base">
                  {item.value}
                </p>

                <p className="mt-1 text-xs font-medium text-white/90">
                  {item.title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactDetails;
