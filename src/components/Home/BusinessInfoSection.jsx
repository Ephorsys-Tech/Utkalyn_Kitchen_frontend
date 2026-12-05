
import { MapPin, Phone, ArrowRight } from "lucide-react";

const businessInfo = [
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
    <section className="relative bg-white px-4 py-3 sm:px-8 sm:py-4 lg:px-14 lg:py-5 xl:px-20">

      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-5 lg:gap-7">

        {businessInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-red-100/80 bg-gradient-to-br from-white via-white to-red-50/60 px-3 py-4 shadow-[0_4px_18px_rgba(80,20,20,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_10px_25px_rgba(185,28,28,0.10)] sm:gap-4 sm:rounded-2xl sm:px-5 sm:py-5"
            >
              {/* Subtle gold accent */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#E7C16F] via-red-600 to-[#E7C16F] opacity-80" />

              {/* Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white shadow-md shadow-red-200/60 transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12 sm:rounded-2xl">
                <Icon size={19} strokeWidth={2} className="sm:h-[22px] sm:w-[22px]" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-bold text-[#242424] sm:text-sm">
                  {item.title}
                </h3>

                <p className="mt-1 truncate text-[11px] font-semibold text-red-700 sm:text-sm">
                  {item.detail}
                </p>

                <div className="mt-1.5 flex items-center gap-1 text-[9px] font-medium text-gray-400 transition-colors duration-300 group-hover:text-red-600 sm:text-[11px]">
                  <span>{item.subtitle}</span>
                  <ArrowRight
                    size={11}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default BusinessInfoSection;
