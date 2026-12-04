import { AlertTriangle, Trash2, X } from "lucide-react";
import Modal from "../../../ui/Modal";

const DeleteCustomerModal = ({
  isOpen,
  onClose,
  customer,
  onConfirm,
}) => {
  if (!isOpen || !customer) return null;

  const handleDelete = () => {
    onConfirm(customer.id);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertTriangle size={21} />
            </div>

            <h2 className="text-lg font-bold text-[#242424]">
              Delete Customer
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={19} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 py-6">
          <p className="text-sm leading-6 text-gray-600">
            Are you sure you want to delete{" "}
            <span className="font-bold text-[#242424]">
              {customer.name}
            </span>
            ? This action cannot be undone.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center gap-2 rounded-lg bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            <Trash2 size={16} />
            Delete Customer
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteCustomerModal;