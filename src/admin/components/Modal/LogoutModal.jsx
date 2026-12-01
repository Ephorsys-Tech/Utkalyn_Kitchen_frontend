
import { LogOut } from "lucide-react";

const LogoutModal = () => {
  return (
    <div className="flex flex-col items-center py-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <LogOut size={30} strokeWidth={1.8} />
      </div>

      <h3 className="text-base font-bold text-[#292524]">
        Are you sure you want to logout?
      </h3>

      <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
        You will be logged out of your admin account.
        You can sign in again anytime.
      </p>
    </div>
  );
};

export default LogoutModal;
