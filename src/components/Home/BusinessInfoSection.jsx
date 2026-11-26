
import { Clock3, MapPin, Phone } from "lucide-react";

const businessInfo = [
  {
    icon: Clock3,
    title: "Working Hours",
    detail: "Today 10:00 AM - 7:00 PM",
    subtitle: "We're here to serve you",
  },
  {
    icon: MapPin,
    title: "Our Location",
    detail: "Your Business Address",
    subtitle: "Get Directions",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 XXXXX XXXXX",
    subtitle: "We're happy to help",
  },
];

const BusinessInfoSection = () => {
  return (
    <section className="relative bg-white px-5 py-12 sm:px-8 lg:px-14 lg:py-5 xl:px-20">

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">

        {businessInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex flex-col items-center rounded-2xl border border-orange-50 bg-white px-5 py-7 text-center shadow-[0_8px_35px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(245,158,11,0.12)]"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-lg shadow-orange-200 transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} strokeWidth={2} />
              </div>

              <h3 className="text-base font-bold text-[#242424]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-gray-600">
                {item.detail}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {item.subtitle}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default BusinessInfoSection;
