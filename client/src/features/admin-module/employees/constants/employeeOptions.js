export const EMPLOYEE_ROLE = {
  ADMIN: "admin",
  EMPLOYEE: "employee",
};

export const EMPLOYEE_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const ROLE_LABELS = {
  [EMPLOYEE_ROLE.ADMIN]: "Admin",
  [EMPLOYEE_ROLE.EMPLOYEE]: "Employee",
};

export const STATUS_LABELS = {
  [EMPLOYEE_STATUS.ACTIVE]: "Active",
  [EMPLOYEE_STATUS.INACTIVE]: "Inactive",
};

export const isActiveStatus = (status) =>
  String(status ?? "").toLowerCase() === EMPLOYEE_STATUS.ACTIVE;
