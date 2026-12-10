import { Building2, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router";

const DepartmentEmptyState = ({ isSearching = false }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) bg-(--bg-surface) px-5 py-16 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-(--bg-hover) text-(--tertiary)">
        {isSearching ? <Search size={28} /> : <Building2 size={28} />}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-(--text-primary)">
        {isSearching ? "No Departments Found" : "No Departments Yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-(--text-secondary)">
        {isSearching
          ? "We couldn't find any department matching your search. Try another keyword."
          : "You haven't created any departments yet. Start by creating your first department."}
      </p>

      {!isSearching && (
        <button
          type="button"
          onClick={() => navigate("/home/department")}
          className="mt-5 flex items-center gap-2 rounded-lg bg-(--primary-button-bg) px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={17} />
          Create Department
        </button>
      )}
    </div>
  );
};

export default DepartmentEmptyState;
2