type DeleteEmployeeModalProps = {
  isOpen: boolean;
  employeeName: string;
  onCancel: () => void;
  onConfirm: () => void;
};

const DeleteEmployeeModal = ({
  isOpen,
  employeeName,
  onCancel,
  onConfirm,
}: DeleteEmployeeModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center z-50 animate-fadeIn">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl p-6 animate-scaleIn">
        <div className="h-11 w-11 rounded-full bg-rose-50 flex items-center justify-center mb-3">
          <span className="text-rose-500 text-xl">!</span>
        </div>

        <h2 className="text-lg font-semibold text-slate-800">Delete Employee</h2>

        <p className="mt-2 text-sm text-slate-500">
          Are you sure you want to delete{" "}
          <span className="font-medium text-slate-700">{employeeName}</span>?
          This action can't be undone.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 active:scale-95 transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteEmployeeModal;