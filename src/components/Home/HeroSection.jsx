
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import foodhero from "../../assets/foodhero.png";
import foodhero1 from "../../assets/foodhero1.png";
import foodhero2 from "../../assets/foodhero2.png";

import HeroBack from "../../assets/HeroBack.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// Only descriptions change. Heading remains constant.
const descriptions = [
  "Enjoy fresh, delicious and healthy meals prepared with love every day. Choose your favourite food subscription and make every meal special.",

  "Discover wonderful flavours, freshly prepared meals and quality ingredients. Let us make your everyday lunch and dinner more delightful.",

  "Good food should be part of every day. Enjoy delicious meals, convenient subscriptions and freshness delivered straight to your doorstep.",
];

// Anticlockwise triangular movement:
// Left -> Bottom Right -> Top Right -> Left
const nextPosition = {
  center: "bottom",
  bottom: "top",
  top: "center",
};

const initialPlates = [
  {
    id: 1,
    image: foodhero,
    position: "center",
  },
  {
    id: 2,
    image: foodhero1,
    position: "top",
  },
  {
    id: 3,
    image: foodhero2,
    position: "bottom",
  },
];
const socialLinks = [
  {
    label: 'Facebook',
    icon: FaFacebookF,
    url: 'https://www.facebook.com/ephorx',
    hover: 'bg-[#1877F2] hover:border-[#1877F2]',
  },
  {
    label: 'Instagram',
    icon: FaInstagram,
    url: 'https://www.instagram.com/ephorxofficial?utm_source=qr&gwpx=eWRuY2N6MDRheDZ5',
    hover: 'bg-gradient-to-tr hover:from-[#FEDA75] via-[#FA7E1E] via-[#D62976] to-[#962FBF] ',
  },
  
  {
    label: 'X',
    icon: FaXTwitter,
    url: 'https://x.com/ephorxltd',
    hover: 'bg-black hover:border-black',
  },
  {
    label: 'YouTube',
    icon: FaYoutube,
    url: 'https://www.youtube.com/@Ephorxlimited',
    hover: 'bg-[#FF0000] hover:border-[#FF0000]',
  },
]

const HeroSection = () => {
  const [descriptionIndex, setDescriptionIndex] = useState(0);
  const [plates, setPlates] = useState(initialPlates);

  // Change DESCRIPTION only every 3 seconds.
  useEffect(() => {
    const timer = setInterval(() => {
      setDescriptionIndex((prev) => (prev + 1) % descriptions.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Smooth anticlockwise food plate rotation.
  useEffect(() => {
    const timer = setInterval(() => {
      setPlates((prev) =>
        prev.map((plate) => ({
          ...plate,
          position: nextPosition[plate.position],
        }))
      );
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#750D1C] lg:h-[89svh] lg:min-h-[570px]">

      {/* =====================================
          BACKGROUND IMAGE
      ====================================== */}

      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src={HeroBack}
          alt=""
          className="h-full w-full scale-110 object-cover object-center blur-[9px]"
        />
      </div>

      {/* RED GRADIENT OVERLAY */}
<div className="absolute inset-0 -z-20 bg-gradient-to-br from-red-600/75 via-red-700/40 to-orange-600/40" />
      {/* Soft background lighting */}
      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-red-300/15 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-48 right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-[#E6A84A]/10 blur-[120px]" />

      {/* =====================================
          MAIN LAYOUT
      ====================================== */}

      <div className="relative mx-auto grid min-h-[100svh] w-full grid-cols-1 items-center gap-0 px-5 pb-5 pt-8 sm:px-8 lg:h-full lg:min-h-0 lg:grid-cols-2 lg:gap-8 lg:px-14 lg:pb-8 lg:pt-1 xl:px-20">

        {/* =====================================
            LEFT CONTENT
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 order-1 flex flex-col justify-center pt-3 lg:pt-0"
        >

          {/* Eyebrow */}
         

          {/* CONSTANT HEADING */}
          <h1 className="max-w-xl text-[34px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-[54px] lg:text-[48px] xl:text-[60px]">
            Your Favourite Food

            <br />

            Delivered Hot &

            <br />

            <span className="bg-gradient-to-r from-[#FFF0C7] via-[#EBC779] to-[#D9A84E] bg-clip-text font-serif italic text-transparent">
              Fresh.
            </span>
          </h1>

          {/* Elegant gold line */}
          <div className="mt-5 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#F4DDAA] to-[#B78335] shadow-[0_0_12px_rgba(234,196,119,0.4)] sm:mt-6" />

          {/* ONLY DESCRIPTION ANIMATES */}
          <div className="relative mt-5 min-h-[100px] max-w-md overflow-hidden sm:min-h-[105px] lg:min-h-[115px]">

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={descriptionIndex}
                initial={{ opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 25 }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 text-xs leading-6 text-white/80 sm:text-sm sm:leading-7 lg:text-base"
              >
                {descriptions[descriptionIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mb-3 flex items-center gap-3">
            <span className="text-sm font-medium text-slate-200">
              Follow us
            </span>

            <div className="flex gap-2">
              {socialLinks.map(({ label, icon: Icon, url, hover }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-slate-200 transition-all duration-300 ${hover} hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-3 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-5">

            <Link
              to="/packages"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#F5D58E] to-[#D9A84E] px-6 py-3.5 text-[10px] font-extrabold uppercase tracking-wider text-[#45101A] shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:from-white hover:to-white sm:px-8 sm:py-4 sm:text-xs"
            >
              Order Now

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F4DDAA]/60 px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-white hover:bg-white/10 sm:px-7 sm:py-4 sm:text-xs"
            >
              Explore Menu

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>

          

          {/* Small bottom accent */}
          <div className="mt-7 hidden items-center gap-3 lg:flex">
            <span className="h-px w-9 bg-[#EAC477]/60" />
            <span className="text-[9px] font-medium uppercase tracking-[2px] text-white/50">
              MADE WITH LOVE · SERVED FRESH
            </span>
          </div>
        </motion.div>

        {/* =====================================
            RIGHT FOOD PLATES
        ====================================== */}

        <div className="relative order-2 flex h-[265px] w-full items-center justify-center sm:h-[330px] md:h-[380px] lg:h-full lg:min-h-[500px]">

          {/* Background food glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4C77D]/10 blur-[75px] sm:h-[320px] sm:w-[320px] lg:h-[430px] lg:w-[430px]" />

          {/* Three moving plates */}
          <div className="relative h-full w-full max-w-[560px]">

            {plates.map((plate) => {
              const isActive = plate.position === "center";

              return (
                <motion.div
                  key={plate.id}
                  animate={{
                    scale: isActive ? 1 : 0.68,
                    opacity: isActive ? 1 : 0.76,
                  }}
                  transition={{
                    scale: {
                      duration: 2.35,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: {
                      duration: 1.1,
                      ease: "easeInOut",
                    },
                  }}
                  className={`food-plate food-${plate.position}`}
                >

                  {/* Soft golden glow on active plate */}
                  {isActive && (
                    <div className="pointer-events-none absolute -inset-[10%] rounded-full bg-[#F3C879]/20 blur-2xl" />
                  )}

                  {/* Plate */}
                 <div
  className={`relative flex h-[78%] w-full items-center justify-center rounded-[50%] p-[0px] transition-all duration-1000 ${
    isActive
      ? "border border-[#F4DDAA]/60 bg-white/[0.12] shadow-[0_15px_45px_rgba(0,0,0,0.35),0_0_25px_rgba(234,196,119,0.16)]"
      : "border border-white/15 bg-white/[0.05] shadow-[0_10px_25px_rgba(0,0,0,0.22)]"
  }`}
>
                    <img
                      src={plate.image}
                      alt="Delicious freshly prepared food"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>

      {/* =====================================
          TRIANGLE POSITIONING
      ====================================== */}

      <style>{`
        .food-plate {
          position: absolute;
          aspect-ratio: 1 / 1;
          display: flex;
          will-change: left, top, transform;
          transition:
            left 1.35s cubic-bezier(0.22, 1, 0.36, 1),
            top 1.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Desktop: left-pointing triangle */

        .food-center {
          left: 30%;
          top: 50%;
          width: min(69%, 399px);
          translate: -50% -50%;
          z-index: 5;
        }

        .food-top {
          left: 91%;
          top: 17%;
          width: min(48%, 230px);
          translate: -50% -50%;
          z-index: 2;
        }

        .food-bottom {
          left: 91%;
          top: 85%;
          width: min(48%, 220px);
          translate: -50% -50%;
          z-index: 2;
        }

        /* Mobile: compact upward triangle */

        @media (max-width: 1023px) {
          .food-center {
            left: 50%;
            top: 53%;
            width: min(50%, 255px);
          }

          .food-top {
            left: 13%;
            top: 19%;
            width: min(36%, 155px);
          }

          .food-bottom {
            left: 91%;
            top: 74%;
            width: min(36%, 155px);
          }
        }

        @media (max-width: 480px) {
          .food-center {
            width: 57%;
          }

          .food-top,
          .food-bottom {
            width: 35%;
          }
        }

        @media (max-width: 360px) {
          .food-center {
            width: 56%;
          }

          .food-top,
          .food-bottom {
            width: 38%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .food-plate {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
