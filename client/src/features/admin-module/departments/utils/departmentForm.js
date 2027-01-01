export const createEmptyDepartmentFormData = () => ({
  name: "",
  description: "",
  manager: "",
  employees: [],
});

export const mapDepartmentToFormData = (department) => {
  if (!department) {
    return createEmptyDepartmentFormData();
  }

  const managerId =
    typeof department.manager === "string"
      ? department.manager
      : department.manager?._id || "";

  const employeeIds = Array.isArray(department.employees)
    ? Array.from(
        new Set(
          department.employees
            .map((employee) =>
              typeof employee === "string" ? employee : employee?._id,
            )
            .filter(Boolean),
        ),
      )
    : [];

  return {
    name: department.name || "",
    description: department.description || "",
    manager: managerId,
    employees: employeeIds,
  };
};

export const buildDepartmentPayload = (formData) => ({
  name: typeof formData?.name === "string" ? formData.name.trim() : "",
  description:
    typeof formData?.description === "string"
      ? formData.description.trim()
      : "",
  manager: formData?.manager ?? "",
  employees: Array.isArray(formData?.employees) ? [...formData.employees] : [],
});
