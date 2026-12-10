import { Plus } from "lucide-react";

const DepartmentFormHeader = () => {
  return (
    <div className="flex items-center gap-4 border-b border-(--border-color) p-5 sm:p-6">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
        <Plus size={24} />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-(--text-primary)">
          Create a Department
        </h2>
        <p className="mt-1 text-sm text-(--text-muted)">
          Add a new department, assign a manager, and select team members.
        </p>
      </div>
    </div>
  );
};

export default DepartmentFormHeader;
