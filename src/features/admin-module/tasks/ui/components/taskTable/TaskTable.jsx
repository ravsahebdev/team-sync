import { useState, useRef, useEffect } from "react";
import TaskRow from "./TaskRow";
import TaskTableHeader from "./TaskTableHeader";

const TaskTable = ({ tasks, isPending }) => {
  const [openStatusTaskId, setOpenStatusTaskId] = useState(null);
  const statusDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        statusDropdownRef.current &&
        !statusDropdownRef.current.contains(event.target)
      ) {
        setOpenStatusTaskId(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div>
      <table className="w-full table-fixed bg-(--bg-surface) border-separate border-spacing-0">
        <colgroup>
          <col className="w-[22%]" />
          <col className="w-[20%]" />
          <col className="w-[15%]" />
          <col className="w-[16%]" />
          <col className="w-[17%]" />
          <col className="w-[10%]" />
        </colgroup>

        <TaskTableHeader />

        <tbody>
          {isPending ? (
            <tr>
              <td
                colSpan={6}
                className="py-20 text-center text-(--text-secondary)"
              >
                Loading tasks...
              </td>
            </tr>
          ) : tasks?.length > 0 ? (
            tasks.map((task) => (
              <TaskRow
                key={task._id}
                task={task}
                isStatusOpen={openStatusTaskId === task._id}
                onStatusToggle={() =>
                  setOpenStatusTaskId((prev) =>
                    prev === task._id ? null : task._id,
                  )
                }
                onStatusClose={() => setOpenStatusTaskId(null)}
                statusDropdownRef={statusDropdownRef}
              />
            ))
          ) : (
            <tr>
              <td colSpan="6" className="py-20 text-center">
                <h3 className="text-lg font-semibold text-(--text-primary)">
                  No tasks found
                </h3>
                <p className="mt-2 text-sm text-(--text-secondary)">
                  Try changing your search or filters.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
