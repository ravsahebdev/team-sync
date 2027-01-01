import { BriefcaseBusiness } from "lucide-react";
import FormSelect from "../../../../../../shared/ui/components/forms/FormSelect";
import { formatDepartmentLabel } from "../../../utils/formatDepartmentLabel";
import {
  EMPLOYEE_ROLE,
  ROLE_LABELS,
} from "../../../constants/employeeOptions";
import RadioStatus from "./RadioStatus";

const roleOptions = [
  {
    label: ROLE_LABELS[EMPLOYEE_ROLE.EMPLOYEE],
    value: EMPLOYEE_ROLE.EMPLOYEE,
  },
  {
    label: ROLE_LABELS[EMPLOYEE_ROLE.ADMIN],
    value: EMPLOYEE_ROLE.ADMIN,
  },
];

const EmploymentDetailsForm = ({
  register,
  errors,
  departments = [],
  departmentsLoading = false,
}) => {
  const departmentOptions = departments.map(({ name }) => ({
    label: formatDepartmentLabel(name),
    value: name,
  })); 

  return (
    <section className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-5 md:p-6">
      {/* Section Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-purple-500/10 p-2 text-purple-500">
          <BriefcaseBusiness size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-(--text-primary)">
            Employment Details
          </h2>

          <p className="mt-1 text-xs text-(--text-secondary)">
            Employee role and organizational details
          </p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <FormSelect
          label="Department"
          name="department"
          options={departmentOptions}
          placeholder={
            departmentsLoading ? "Loading departments..." : "Select department"
          }
          register={register}
          errors={errors}
          required
        />

        <FormSelect
          label="Employee Role"
          name="role"
          options={roleOptions}
          placeholder="Select role"
          register={register}
          errors={errors}
          required
        /> 

        <RadioStatus register={register} errors={errors} />
      </div>
    </section>
  );
};

export default EmploymentDetailsForm;
