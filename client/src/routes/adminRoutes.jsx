import Department from "../features/admin-module/departments/ui/pages/Department";
import Document from "../features/admin-module/documents/ui/pages/Document";
import Employee from "../features/admin-module/employees/ui/pages/Employee";
import Tasks from "../features/admin-module/tasks/ui/pages/Tasks";
import EmployeeForm from "../features/admin-module/employees/ui/pages/EmployeeForm";
import AllDepartments from "../features/admin-module/departments/ui/pages/AllDepartments";

export const adminRoutes = [
  { path: "employee", element: <Employee /> },
  { path: "add-employee", element: <EmployeeForm /> },
  { path: "edit-employee/:empId", element: <EmployeeForm /> },
  { path: "tasks", element: <Tasks /> },
  { path: "department", element: <Department /> },
  { path: "all-departments", element: <AllDepartments /> },
  { path: "document", element: <Document /> },
];
