import { useState } from "react";
import { toast } from "react-toastify";

import { getAllEmployees } from "../api/getAllEmployees";
import { exportEmployeesCSV } from "../utils/exportEmployeesCSV";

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

      const response = await getAllEmployees({
        params: {
          page: 1,
          limit: total,
          search,
          role,
          department,
          status,
        },
      });

      if (!response.employees?.length) {
        toast.info("No employees available to export.");
        return;
      }

      exportEmployeesCSV(response.employees);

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
