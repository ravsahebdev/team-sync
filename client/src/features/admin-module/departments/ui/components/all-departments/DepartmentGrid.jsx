import DepartmentCard from "./DepartmentCard";

const DepartmentGrid = ({ departments = [], onView, onEdit, onDelete }) => {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
      {departments.map((department) => (
        <DepartmentCard
          key={department._id}
          department={department}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default DepartmentGrid;
