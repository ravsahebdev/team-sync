import { useState } from "react";
import { toast } from "react-toastify";

import { getAllEmployees } from "../api/getAllEmployees";
import { exportEmployeesCSV } from "../utils/exportEmployeesCSV";

const EXPORT_PAGE_SIZE = 100;

const useEmployeeExport = () => {
  const [exportPending, setExportPending] = useState(false);

  const handleExport = async ({
    search = "",
    role = "",
    department = "",
    status = "",
    total = 0,
  } = {}) => {
    try {
      if (!total) {
        toast.info("No employees available to export.");
        return;
      }

      setExportPending(true);

      const first = await getAllEmployees({
        params: {
          page: 1,
          limit: EXPORT_PAGE_SIZE,
          search,
          role,
          department,
          status,
        },
      });

      const pagination = first.pagination ?? {};
      const pageLimit = pagination.limit ?? EXPORT_PAGE_SIZE;
      const totalPages = Number.isInteger(pagination.totalPages)
        ? pagination.totalPages
        : 1;

      const employeesMap = new Map();
      for (const employee of first.employees ?? []) {
        employeesMap.set(employee._id, employee);
      }

      for (let page = 2; page <= totalPages; page += 1) {
        const next = await getAllEmployees({
          params: {
            page,
            limit: pageLimit,
            search,
            role,
            department,
            status,
          },
        });

        for (const employee of next.employees ?? []) {
          employeesMap.set(employee._id, employee);
        }
      }

      const allEmployees = Array.from(employeesMap.values());

      if (!allEmployees.length) {
        toast.info("No employees available to export.");
        return;
      }

      exportEmployeesCSV(allEmployees);

      toast.success("Employees exported successfully.");
    } catch {
      toast.error("Failed to export employees. Please try again.");
    } finally {
      setExportPending(false);
    }
  };

  return {
    handleExport,
    exportPending,
  };
};

export default useEmployeeExport;
