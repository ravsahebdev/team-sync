import { useState, useRef, useEffect } from "react";
import TaskRow from "./TaskRow";
import TaskTableHeader from "./TaskTableHeader";

const TaskTable = ({ tasks }) => {
  const [openStatusTaskId, setOpenStatusTaskId] = useState(null);
  const statusDropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (event.target.closest("[data-status-dropdown]")) return;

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
      {/* responsive Card List (below md) */}
      <div className="flex flex-col gap-3 px-[clamp(6px,1.9vw,14px)] pb-4 md:hidden">
        {tasks?.length > 0 ? (
          tasks.map((task) => (
            <TaskRow
              key={task._id}
              task={task}
              variant="responsive"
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
          <div className="py-20 text-center">
            <h3 className="text-lg font-semibold text-(--text-primary)">
              No tasks found
            </h3>
            <p className="mt-2 text-sm text-(--text-secondary)">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Desktop Table (md and above — unchanged) */}
      <div className="hidden md:block">
        <table className="w-full table-fixed bg-(--bg-surface) border-separate border-spacing-0">
          <colgroup>
            <col className="w-[22%]" />
            <col className="w-[24%]" />
            <col className="w-[12%]" />
            <col className="w-[18%]" />
            <col className="w-[14%]" />
            <col className="w-[10%]" />
          </colgroup>

          <TaskTableHeader />

          <tbody>
            {tasks?.length > 0 ? (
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
    </div>
  );
};

export default TaskTable;
