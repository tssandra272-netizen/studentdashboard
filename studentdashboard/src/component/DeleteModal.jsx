import { Trash2, X } from "lucide-react";

export default function DeleteModal({
  open,
  student,
  onClose,
  onConfirm,
  loading,
}) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">

        <div className="flex items-center justify-between">

          <div className="grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-600">
            <Trash2 size={23} />
          </div>

          <button onClick={onClose}>
            <X size={20} />
          </button>

        </div>

        <h2 className="mt-5 text-lg font-bold">
          Delete Student?
        </h2>

        <p className="mt-2 text-sm text-[#8b817a]">
          Are you sure you want to delete{" "}
          <b>
            {student?.firstName} {student?.lastName}
          </b>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex gap-3">

          <button
            onClick={onClose}
            className="btn-light flex-1"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>
  );
}
