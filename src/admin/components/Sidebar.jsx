
import {
  LayoutDashboard,
  Utensils,
  CalendarDays,
  ShoppingBag,
  Users,
  Package,
  CalendarX,
  CreditCard,
  Bell,
  ChartNoAxesCombined,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png"
import Modal from "../../ui/Modal";
import LogoutModal from "./Modal/LogoutModal";
import { useState } from "react";
const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Food Management", path: "/admin/foods", icon: Utensils },
  { name: "Daily Menu", path: "/admin/menu", icon: CalendarDays },
  { name: "Orders", path: "/admin/orders", icon: ShoppingBag },
  { name: "Customers", path: "/admin/customers", icon: Users },
  { name: "Subscriptions", path: "/admin/subscriptions", icon: Package },
  { name: "Meal Cancellations", path: "/admin/cancellations", icon: CalendarX },
  { name: "Payments", path: "/admin/payments", icon: CreditCard },
  { name: "Notifications", path: "/admin/notifications", icon: Bell },
  { name: "Reports", path: "/admin/reports", icon: ChartNoAxesCombined },
];

const AdminSidebar = ({
  isMobileOpen,
  onClose,
  isExpanded,
  onMouseEnter,
  onMouseLeave,
}) => {
  const showLabels = isExpanded || isMobileOpen;
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#292524]/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={`
          fixed left-0 top-0 z-50 flex h-screen
          flex-col overflow-hidden border-r border-[#F0E8DF]
          bg-white shadow-[4px_0_20px_rgba(60,35,20,0.04)]
          transition-[width,transform] duration-300 ease-in-out
          ${isExpanded ? "w-[248px]" : "w-[72px]"}
          ${
            isMobileOpen
              ? "!w-[248px] translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Brand */}
        <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-[#F3EDE6] px-[18px]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
           <img src={logo} alt="" />
          </div>

          <div
            className={`whitespace-nowrap transition-opacity duration-200 ${
              showLabels ? "opacity-100" : "opacity-0"
            }`}
          >
            <h2 className="text-[15px] font-extrabold tracking-tight text-[#292524]">
              Utkalyn <span className="text-red-700">Kitchen</span>
            </h2>

            <p className="mt-0.5 text-[10px] font-medium tracking-wide text-gray-400">
              ADMIN PANEL
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="custom-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-5">
          <p
            className={`mb-3 whitespace-nowrap px-3 text-[10px] font-bold uppercase tracking-[1.5px] text-gray-400 transition-opacity duration-200 ${
              showLabels ? "opacity-100" : "opacity-0"
            }`}
          >
            Main Menu
          </p>

          {menuItems.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onClose}
              title={!showLabels ? name : undefined}
              className={({ isActive }) =>
                `relative flex h-11 items-center gap-3 overflow-hidden rounded-xl px-3 transition-all duration-200 ${
                  isActive
                    ? "bg-red-50 text-red-700"
                    : "text-gray-500 hover:bg-[#FAF7F0] hover:text-red-700"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-2 h-7 w-[3px] rounded-r-full bg-red-700" />
                  )}

                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.3 : 1.8}
                    className="ml-[1px] shrink-0"
                  />

                  <span
                    className={`whitespace-nowrap text-[13px] font-semibold transition-opacity duration-200 ${
                      showLabels ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {name}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="shrink-0 border-t border-[#F3EDE6] px-3 py-4">
          <NavLink
            to="/admin/settings"
            onClick={onClose}
            title={!showLabels ? "Settings" : undefined}
            className={({ isActive }) =>
              `flex h-11 items-center gap-3 overflow-hidden rounded-xl px-3 transition ${
                isActive
                  ? "bg-red-50 text-red-700"
                  : "text-gray-500 hover:bg-[#FAF7F0] hover:text-red-700"
              }`
            }
          >
            <Settings size={20} className="ml-[1px] shrink-0" />

            <span
              className={`whitespace-nowrap text-[13px] font-semibold transition-opacity duration-200 ${
                showLabels ? "opacity-100" : "opacity-0"
              }`}
            >
              Settings
            </span>
          </NavLink>

        <button
  type="button"
  onClick={() => setShowLogoutModal(true)}
  title={!showLabels ? "Logout" : undefined}
  className="mt-1 flex h-11 w-full items-center gap-3 overflow-hidden rounded-xl px-3 text-gray-500 transition hover:bg-red-50 hover:text-red-700"
>
  <LogOut size={20} className="ml-[1px] shrink-0" />

  <span
    className={`whitespace-nowrap text-[13px] font-semibold transition-opacity duration-200 ${
      showLabels ? "opacity-100" : "opacity-0"
    }`}
  >
    Logout
  </span>
</button>

        </div>
        <Modal
  isOpen={showLogoutModal}
  onClose={() => setShowLogoutModal(false)}
  title="Confirm Logout"
  description="Please confirm that you want to leave your admin account."
  confirmText="Yes, Logout"
  cancelText="Cancel"
  onConfirm={() => {
    // Add your existing logout logic here
  }}
  showFooter
  size="max-w-md"
>
  <LogoutModal />
</Modal>
      </aside>
    </>
  );
};

export default AdminSidebar;
