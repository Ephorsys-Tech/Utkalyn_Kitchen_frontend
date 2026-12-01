
import { useLocation } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  UserRound,
} from "lucide-react";

const pageTitles = {
  "/admin/dashboard": "Dashboard",
  "/admin/foods": "Food Management",
  "/admin/menu": "Daily Menu",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
  "/admin/subscriptions": "Subscriptions",
  "/admin/cancellations": "Meal Cancellations",
  "/admin/payments": "Payments",
  "/admin/notifications": "Notifications",
  "/admin/reports": "Reports",
  "/admin/settings": "Settings",
};

const AdminTopbar = ({ onMenuClick }) => {
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] || "Admin Panel";

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-[#F0E8DF] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

      {/* Left: Menu + Page Title */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-600 transition hover:bg-red-50 hover:text-red-700 md:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold text-[#292524] sm:text-lg">
            {pageTitle}
          </h1>

          <p className="mt-0.5 hidden text-[11px] text-gray-400 sm:block">
            Utkalyn Kitchen / {pageTitle}
          </p>
        </div>
      </div>

      {/* Right: Search + Notifications + Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">

        {/* Search */}
        <div className="hidden h-10 w-52 items-center gap-2.5 rounded-xl border border-[#EEE7DF] bg-[#FAF7F0]/70 px-3 transition focus-within:border-red-300 focus-within:bg-white lg:flex xl:w-64">
          <Search size={17} className="shrink-0 text-gray-400" />

          <input
            type="search"
            placeholder="Search anything..."
            className="w-full bg-transparent text-xs text-[#292524] outline-none placeholder:text-gray-400"
          />

          <span className="rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[9px] text-gray-400">
            /
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EEE7DF] bg-white text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
        >
          <Bell size={18} />

          <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-white bg-red-600" />
        </button>

        {/* Divider */}
        <div className="hidden h-9 w-px bg-[#EEE7DF] sm:block" />

        {/* Admin Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#F0E8DF] bg-[#FAF7F0] text-red-700">
            <UserRound size={19} />
          </div>

          <div className="hidden min-w-0 sm:block">
            <p className="max-w-[110px] truncate text-xs font-bold text-[#292524]">
              Admin
            </p>

            <p className="mt-0.5 text-[10px] text-gray-400">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={15}
            className="hidden text-gray-400 sm:block"
          />
        </div>
      </div>
    </header>
  );
};

export default AdminTopbar;
