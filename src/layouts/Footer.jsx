
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Star,
} from "lucide-react";
import logo from "../assets/logo.png";

const footerLinks = {
  explore: [
    { name: "Home", path: "/" },
    { name: "Our Menu", path: "/menu" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ],
  plans: [
    { name: "Daily Meals", path: "/packages" },
    { name: "Weekly Plans", path: "/packages" },
    { name: "Monthly Plans", path: "/packages" },
    { name: "Explore All Plans", path: "/packages" },
  ],
};

const footerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Footer = () => {
  return (
    <footer className="bg-[#FAF7F0] px-5 pb-5 pt-8 sm:px-8 lg:px-14 xl:px-20">
      {/* Main Footer Panel */}
      <div className="relative isolate overflow-hidden rounded-t-[28px] bg-red-600">

        {/* Hero-inspired curved decoration */}
        <div className="pointer-events-none absolute -right-36 -top-52 -z-10 h-[500px] w-[500px] rounded-full border-[75px] border-white/10" />

        <div className="pointer-events-none absolute -bottom-64 right-[24%] -z-10 h-[420px] w-[420px] rounded-full border-[55px] border-white/10" />

        {/* Footer Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="relative z-10 grid grid-cols-2 gap-x-8 gap-y-12 px-6 pb-12 pt-14 sm:grid-cols-3 sm:px-10 lg:grid-cols-12 lg:gap-7 lg:px-12 lg:pb-14 lg:pt-20 xl:px-16"
        >

          {/* Brand */}
          <motion.div
            variants={footerVariants}
            className="col-span-2 sm:col-span-3 lg:col-span-2"
          >
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center transition-transform duration-300 group-hover:-rotate-6">
                <img
                  src={logo}
                  alt="Fresh Meals logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-white">
                Fresh
                <br />
                Meals<span className="text-red-100">.</span>
              </span>
            </Link>

            <p className="mt-7 max-w-[220px] text-sm leading-7 text-red-100">
              Freshly prepared meals, made with care and delivered
              with love. Good food for your everyday life.
            </p>
          </motion.div>

          {/* Explore */}
          <motion.div
            variants={footerVariants}
            className="lg:col-span-2"
          >
            <h3 className="text-base font-bold text-white">
              Explore
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.explore.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="group flex w-fit items-center gap-2 text-sm text-red-100 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Plans */}
          <motion.div
            variants={footerVariants}
            className="lg:col-span-2"
          >
            <h3 className="text-base font-bold text-white">
              Our Plans
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.plans.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="group flex w-fit items-center gap-2 text-sm text-red-100 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Address */}
          <motion.div
            variants={footerVariants}
            className="lg:col-span-2"
          >
            <h3 className="text-base font-bold text-white">
              Find Us
            </h3>

            <div className="mt-6 flex items-start gap-3">
              <MapPin
                size={19}
                className="mt-0.5 shrink-0 text-white"
              />
              <p className="text-sm leading-6 text-red-100">
                Fresh food, delivered right to your doorstep.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-black hover:font-semibold"
            >
              Get Directions
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>

          {/* Phone */}
          <motion.div
            variants={footerVariants}
            className="lg:col-span-2"
          >
            <h3 className="text-base font-bold text-white">
              Phone
            </h3>

            <div className="mt-6 flex items-start gap-3">
              <Phone
                size={18}
                className="mt-0.5 shrink-0 text-white"
              />
              <p className="text-sm leading-6 text-red-100">
                Have questions?
                <br />
                Talk to our team.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-black hover:font-semibold"
            >
              Contact Us
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>

          {/* Email & Social */}
          <motion.div
            variants={footerVariants}
            className="lg:col-span-2"
          >
            <h3 className="text-base font-bold text-white">
              Say Hello
            </h3>

            <div className="mt-6 flex items-start gap-3">
              <Mail
                size={18}
                className="mt-0.5 shrink-0 text-white"
              />
              <p className="text-sm leading-6 text-red-100">
                We'd love to hear from you.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-black hover:font-semibold"
            >
              Send a Message
              <ArrowUpRight size={15} />
            </Link>

            <div className="mt-7 flex items-center gap-2">
              {[Star, Star, Star].map((Icon, index) => (
                <div
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-600 transition-all duration-300 hover:-translate-y-1 hover:bg-red-950 hover:text-white"
                >
                  <Icon size={16} />
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>

        {/* Bottom Copyright */}
        <div className="relative z-10 border-t border-white/40 px-6 py-6 sm:px-10 lg:px-12 xl:px-16">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

            <p className="text-xs font-medium text-red-100">
              © {new Date().getFullYear()} Fresh Meals. All rights reserved.
            </p>

            <p className="text-xs font-medium text-red-100">
              Fresh food. Happy moments. Everyday.
            </p>

            <Link
              to="/contact"
              className="text-xs font-bold text-white transition-colors hover:text-red-100"
            >
              Need Help?
            </Link>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
