
import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Phone,
  Mail,
  ChevronDown,
} from "lucide-react";

const initialCustomers = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 9876543210",
    active: true,
  },
  {
    id: 2,
    name: "Rahul Das",
    email: "rahul@gmail.com",
    phone: "+91 9123456789",
    active: true,
  },
  {
    id: 3,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    phone: "+91 9988776655",
    active: false,
  },
  {
    id: 4,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "+91 9090909090",
    active: true,
  },
  {
    id: 5,
    name: "Neha Singh",
    email: "neha@gmail.com",
    phone: "+91 9876501234",
    active: false,
  },
  {
    id: 6,
    name: "Rohan Mehta",
    email: "rohan@gmail.com",
    phone: "+91 9876123450",
    active: true,
  },
];

const Customers = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [modalType, setModalType] = useState("");
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const activeCount = customers.filter((c) => c.active).length;
  const inactiveCount = customers.length - activeCount;

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        customer.name,
        customer.email,
        customer.phone,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && customer.active) ||
        (filter === "inactive" && !customer.active);

      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filter]);

  const toggleStatus = (id) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === id
          ? { ...customer, active: !customer.active }
          : customer
      )
    );
  };

  const closeModal = () => {
    setSelectedCustomer(null);
    setModalType("");
  };

  const openEdit = (customer) => {
    setSelectedCustomer(customer);
    setEditForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
    });
    setModalType("edit");
    setOpenMenu(null);
  };

  const saveEdit = (e) => {
    e.preventDefault();

    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === selectedCustomer.id
          ? { ...customer, ...editForm }
          : customer
      )
    );

    closeModal();
  };

  const deleteCustomer = () => {
    setCustomers((prev) =>
      prev.filter((customer) => customer.id !== selectedCustomer.id)
    );
    closeModal();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] px-4 py-1 sm:px-6 lg:px-1">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F4C542]" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B91C1C]">
                UTKALYN KITCHEN
              </p>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#242424]">
              Customers
            </h1>

            <p className="mt-1.5 text-sm text-[#77716A]">
              Here's your customer list.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#E6DCCB] bg-white px-4 py-3 shadow-sm">
              <Users size={18} className="text-[#B91C1C]" />
              <span className="text-sm font-bold text-[#242424]">
                {customers.length}
              </span>
              <span className="text-xs text-[#827A70]">
                Total customers
              </span>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-7 grid grid-cols-3 gap-2 sm:gap-4">
          <SummaryCard
            title="Total Customers"
            value={customers.length}
            subtitle="All registered customers"
            icon={<Users size={23} />}
            theme="red"
          />

          <SummaryCard
            title="Active Customers"
            value={activeCount}
            subtitle="Currently active accounts"
            icon={<UserCheck size={23} />}
            theme="yellow"
          />

          <SummaryCard
            title="Inactive Customers"
            value={inactiveCount}
            subtitle="Currently inactive accounts"
            icon={<UserX size={23} />}
            theme="dark"
          />
        </div>

        {/* Customer Directory */}
        <section className="overflow-visible rounded-2xl border border-[#E7DFD2] bg-white shadow-[0_8px_30px_rgba(36,36,36,0.06)]">

          {/* Directory Heading */}
          <div className="flex flex-col gap-3 border-b border-[#EEE9E1] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-[#242424]">
                  Customer Directory
                </h2>
                <span className="rounded-md bg-[#FFF2D0] px-2 py-1 text-[10px] font-bold text-[#866000]">
                  {customers.length} RECORDS
                </span>
              </div>

              <p className="mt-1 text-xs text-[#92887D]">
                View and manage all your customers in one place.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* Filter */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setFilter(
                      filter === "all"
                        ? "active"
                        : filter === "active"
                        ? "inactive"
                        : "all"
                    )
                  }
                  className="flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E8E1D7] px-4 text-sm font-semibold text-[#514A42] transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
                >
                  <SlidersHorizontal size={15} />
                  Filters
                  <ChevronDown size={14} />
                </button>
              </div>

              {/* Search */}
              <div className="flex h-10 items-center gap-2 rounded-lg border border-[#E8E1D7] px-3 transition focus-within:border-[#B91C1C] focus-within:ring-2 focus-within:ring-[#B91C1C]/10 sm:w-64">
                <Search size={16} className="text-[#91877C]" />

                <input
                  type="text"
                  placeholder="Search customers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#242424] outline-none placeholder:text-[#AAA198]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="text-[#91877C] hover:text-[#B91C1C]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Status Filter */}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="h-10 rounded-lg border border-[#E8E1D7] bg-white px-3 text-sm font-medium text-[#514A42] outline-none focus:border-[#B91C1C]"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-[#EEE9E1] bg-[#FCFAF6]">
                  <th className="px-5 py-4 text-xs font-bold text-[#625B53]">
                    Customer Name
                  </th>

                  <th className="px-5 py-4 text-xs font-bold text-[#625B53]">
                    Phone Number
                  </th>

                  <th className="px-5 py-4 text-xs font-bold text-[#625B53]">
                    Email Address
                  </th>

                  <th className="px-5 py-4 text-xs font-bold text-[#625B53]">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-bold text-[#625B53]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0ECE5]">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="group transition-colors hover:bg-[#FFFCF6]"
                  >
                    {/* Customer Name */}
                    <td className="px-5 py-[17px]">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#242424] text-sm font-bold text-[#F4C542] shadow-sm">
                          {customer.name
                            .split(" ")
                            .map((word) => word[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#242424]">
                            {customer.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#9A9186]">
                            Customer #{String(customer.id).padStart(3, "0")}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="px-5 py-[17px] text-sm text-[#625B53]">
                      {customer.phone}
                    </td>

                    {/* Email */}
                    <td className="px-5 py-[17px] text-sm text-[#625B53]">
                      {customer.email}
                    </td>

                    {/* Active / Inactive Toggle */}
                    <td className="px-5 py-[17px]">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={customer.active}
                          aria-label={`Set ${customer.name} ${
                            customer.active ? "inactive" : "active"
                          }`}
                          onClick={() => toggleStatus(customer.id)}
                          className={`relative h-[22px] w-[40px] shrink-0 rounded-full transition-colors duration-200 ${
                            customer.active
                              ? "bg-[#B91C1C]"
                              : "bg-[#C7C3BC]"
                          }`}
                        >
                          <span
                            className={`absolute left-[3px] top-[3px] h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                              customer.active ? "translate-x-[18px]" : ""
                            }`}
                          />
                        </button>

                        <span
                          className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                            customer.active
                              ? "bg-[#EAF6ED] text-[#267847]"
                              : "bg-[#F8EAE7] text-[#A33B2D]"
                          }`}
                        >
                          {customer.active ? "Active" : "Inactive"}
                        </span>
                      </div>
                    </td>

                    {/* Three Dot Menu */}
                    <td className="relative px-5 py-[17px] text-right ">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(
                            openMenu === customer.id ? null : customer.id
                          )
                        }
                        className={`rounded-lg p-2 transition cursor-pointer ${
                          openMenu === customer.id
                            ? "bg-[#F9EDEA] text-[#B91C1C]"
                            : "text-[#81796F] hover:bg-[#FFF2D0] hover:text-[#B91C1C]"
                        }`}
                        aria-label={`Actions for ${customer.name}`}
                      >
                        <MoreHorizontal size={21} />
                      </button>

                      {openMenu === customer.id && (
                        <div className="absolute right-12 bottom-0 z-30 w-44 rounded-xl border border-[#E8E1D7] bg-white  p-1.5 text-left shadow-[0_12px_35px_rgba(36,36,36,0.16)] ">
                          <ActionItem
                            icon={<Eye size={15} />}
                            label="View Details"
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setModalType("view");
                              setOpenMenu(null);
                            }}
                          />

                          <ActionItem
                            icon={<Pencil size={15} />}
                            label="Edit Customer"
                            onClick={() => openEdit(customer)}
                          />

                          <div className="my-1 border-t border-[#EEE9E1] " />

                          <ActionItem
                            icon={<Trash2 size={15} />}
                            label="Delete Customer"
                            danger
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setModalType("delete");
                              setOpenMenu(null);
                            }}
                          />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-16 text-center">
                      <Users
                        size={30}
                        className="mx-auto text-[#B91C1C]"
                      />
                      <p className="mt-3 text-sm font-bold text-[#242424]">
                        No customers found
                      </p>
                      <p className="mt-1 text-xs text-[#92887D]">
                        Try searching with another name, phone or email.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="flex flex-col gap-2 border-t border-[#EEE9E1] bg-[#FCFAF6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#827A70]">
              Showing{" "}
              <strong className="text-[#242424]">
                {filteredCustomers.length}
              </strong>{" "}
              of{" "}
              <strong className="text-[#242424]">
                {customers.length}
              </strong>{" "}
              customers
            </p>

            <p className="text-[10px] font-bold tracking-[0.15em] text-[#B91C1C]">
              UTKALYN KITCHEN
            </p>
          </div>
        </section>
      </div>

      {/* Modal */}
      {modalType && selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171411]/60 p-4 backdrop-blur-[3px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E8E1D7] bg-white shadow-2xl">

            <div className="flex items-center justify-between bg-[#242424] px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F4C542]">
                  UTKALYN KITCHEN
                </p>

                <h3 className="mt-1 text-lg font-bold text-white">
                  {modalType === "view"
                    ? "Customer Details"
                    : modalType === "edit"
                    ? "Edit Customer"
                    : "Delete Customer"}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              {modalType === "view" && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 rounded-xl bg-[#FAF7F0] p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242424] text-base font-bold text-[#F4C542]">
                      {customerInitials(selectedCustomer.name)}
                    </div>

                    <div>
                      <p className="font-bold text-[#242424]">
                        {selectedCustomer.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#92887D]">
                        Customer #{selectedCustomer.id}
                      </p>
                    </div>
                  </div>

                  <DetailRow
                    icon={<Phone size={17} />}
                    label="Phone Number"
                    value={selectedCustomer.phone}
                  />

                  <DetailRow
                    icon={<Mail size={17} />}
                    label="Email Address"
                    value={selectedCustomer.email}
                  />

                  <div className="flex items-center justify-between border-t border-[#EEE9E1] pt-4">
                    <span className="text-sm text-[#77716A]">
                      Account Status
                    </span>

                    <span
                      className={`rounded-md px-3 py-1 text-xs font-bold ${
                        selectedCustomer.active
                          ? "bg-[#EAF6ED] text-[#267847]"
                          : "bg-[#F8EAE7] text-[#A33B2D]"
                      }`}
                    >
                      {selectedCustomer.active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full rounded-lg bg-[#B91C1C] py-3 text-sm font-bold text-white transition hover:bg-[#991B1B]"
                  >
                    Close
                  </button>
                </div>
              )}

              {modalType === "edit" && (
                <form onSubmit={saveEdit} className="space-y-4">
                  <FormField
                    label="Customer Name"
                    value={editForm.name}
                    onChange={(value) =>
                      setEditForm({ ...editForm, name: value })
                    }
                  />

                  <FormField
                    label="Email Address"
                    type="email"
                    value={editForm.email}
                    onChange={(value) =>
                      setEditForm({ ...editForm, email: value })
                    }
                  />

                  <FormField
                    label="Phone Number"
                    value={editForm.phone}
                    onChange={(value) =>
                      setEditForm({ ...editForm, phone: value })
                    }
                  />

                  <div className="flex justify-end gap-3 border-t border-[#EEE9E1] pt-4">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-lg border border-[#E8E1D7] px-5 py-2.5 text-sm font-semibold text-[#625B53] hover:bg-[#FAF7F0]"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#991B1B]"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              )}

              {modalType === "delete" && (
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F9EDEA] text-[#B91C1C]">
                    <Trash2 size={22} />
                  </div>

                  <p className="text-sm leading-6 text-[#6D655C]">
                    Are you sure you want to delete{" "}
                    <strong className="text-[#242424]">
                      {selectedCustomer.name}
                    </strong>
                    ? This action cannot be undone.
                  </p>

                  <div className="mt-6 flex justify-end gap-3 border-t border-[#EEE9E1] pt-4">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="rounded-lg border border-[#E8E1D7] px-5 py-2.5 text-sm font-semibold text-[#625B53] hover:bg-[#FAF7F0]"
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={deleteCustomer}
                      className="rounded-lg bg-[#B91C1C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#991B1B]"
                    >
                      Delete Customer
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* Summary Cards */
const SummaryCard = ({ title, value, subtitle, icon, theme }) => {
  const themes = {
    red: {
      background: "bg-[#B91C1C]",
      text: "text-white",
      subtext: "text-red-100",
      icon: "bg-white/15 text-white",
      decoration: "bg-white/10",
    },
    yellow: {
      background: "bg-[#F4C542]",
      text: "text-[#242424]",
      subtext: "text-[#5D4810]",
      icon: "bg-black/10 text-[#242424]",
      decoration: "bg-white/20",
    },
    dark: {
      background: "bg-[#292929]",
      text: "text-white",
      subtext: "text-[#D0CBC3]",
      icon: "bg-[#F4C542] text-[#242424]",
      decoration: "bg-white/5",
    },
  };

  const style = themes[theme];

  return (
    <div
      className={`relative overflow-hidden rounded-xl sm:rounded-2xl ${style.background} p-2.5 sm:p-5 shadow-[0_6px_18px_rgba(36,36,36,0.09)]`}
    >
      <div
        className={`absolute -right-7 -top-8 h-20 w-20 rounded-full sm:h-28 sm:w-28 ${style.decoration}`}
      />

      <div
        className={`absolute -bottom-12 right-16 h-16 w-16 rounded-full sm:h-24 sm:w-24 ${style.decoration}`}
      />

      <div className="relative z-10 flex items-start justify-between gap-1">
        <div className="min-w-0">
          <p
            className={`text-[9px] font-semibold leading-tight sm:text-sm ${style.subtext}`}
          >
            {title}
          </p>

          <p
            className={`mt-2 text-lg font-extrabold tracking-tight sm:mt-3 sm:text-3xl ${style.text}`}
          >
            {value.toString().padStart(2, "0")}
          </p>

          <p className={`mt-1 hidden text-xs sm:block ${style.subtext}`}>
            {subtitle}
          </p>
        </div>

        <div
          className={`shrink-0 rounded-lg p-1.5 sm:rounded-xl sm:p-3 [&_svg]:h-4 [&_svg]:w-4 sm:[&_svg]:h-[23px] sm:[&_svg]:w-[23px] ${style.icon}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

/* Three Dot Menu Items */
const ActionItem = ({ icon, label, onClick, danger = false }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
      danger
        ? "text-[#B91C1C] hover:bg-[#F9EDEA]"
        : "text-[#514A42] hover:bg-[#FFF5DC] hover:text-[#B91C1C]"
    }`}
  >
    {icon}
    {label}
  </button>
);

/* Customer Initials */
const customerInitials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/* Customer Details Row */
const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF2D0] text-[#B91C1C]">
      {icon}
    </div>

    <div>
      <p className="text-[11px] font-medium text-[#91877C]">
        {label}
      </p>

      <p className="mt-0.5 text-sm font-semibold text-[#242424]">
        {value}
      </p>
    </div>
  </div>
);

/* Edit Form Field */
const FormField = ({ label, value, onChange, type = "text" }) => (
  <div>
    <label className="mb-1.5 block text-xs font-bold text-[#514A42]">
      {label}
    </label>

    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      className="w-full rounded-lg border border-[#E8E1D7] bg-[#FFFEFC] px-4 py-3 text-sm text-[#242424] outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/10"
    />
  </div>
);

export default Customers;
