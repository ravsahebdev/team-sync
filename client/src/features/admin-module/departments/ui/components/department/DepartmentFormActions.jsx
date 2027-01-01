import { Plus, RotateCcw, Save } from "lucide-react";

const DepartmentFormActions = ({ resetForm, isPending, isEditMode }) => {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-(--border-color) pt-5 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={resetForm}
        disabled={isPending}
        className="flex items-center justify-center gap-2 rounded-lg border border-(--border-color) px-6 py-2.5 font-semibold text-(--text-secondary) transition hover:bg-(--bg-hover) disabled:opacity-50"
      >
        <RotateCcw size={16} />
        Reset
      </button>

      <button
        type="submit"
        disabled={isPending}
        className=" flex items-center justify-center gap-2.5 cursor-pointer rounded-lg px-4 py-2.5 bg-(--primary-button-bg) text-(--primary-button-text) font-semibold transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isEditMode ? <Save size={18} /> : <Plus size={18} />}

        {isPending
          ? isEditMode
            ? "Updating..."
            : "Creating..."
          : isEditMode
            ? "Update Department"
            : "Create Department"}
      </button>
    </div>
  );
};

export default DepartmentFormActions;
