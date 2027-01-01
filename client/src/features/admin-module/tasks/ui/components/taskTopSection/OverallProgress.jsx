  const OverallProgress = ({ completed = 0, inProgress = 0, todo = 0 }) => {
    const total = completed + inProgress + todo;

    const getPercentage = (count) => (total > 0 ? (count / total) * 100 : 0);

    const completedWidth = getPercentage(completed);
    const inProgressWidth = getPercentage(inProgress);
    const todoWidth = getPercentage(todo);

    return (
      <div className="p-5 rounded-xl border border-(--border-color) bg-(--bg-surface)">
        {/* Header */}
        <div className="flex justify-between items-center gap-3">
          <h3 className="font-semibold text-(--text-primary)">
            Overall progress
          </h3>

          <p className="text-(--text-secondary) text-[clamp(10px,3.5vw,14px)]">
            {completed} of {total} tasks completed
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex w-full h-2 mt-4 overflow-hidden rounded-full bg-(--bg-hover)">
          {completed > 0 && (
            <div
              className="bg-green-500 transition-all duration-300"
              style={{ width: `${completedWidth}%` }}
            />
          )}

          {inProgress > 0 && (
            <div
              className="bg-yellow-500 transition-all duration-300"
              style={{ width: `${inProgressWidth}%` }}
            />
          )}

          {todo > 0 && (
            <div
              className="bg-(--text-muted) transition-all duration-300"
              style={{ width: `${todoWidth}%` }}
            />
          )}
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-6 mt-5 text-sm text-(--text-secondary)">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            Completed {completed}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            In Progress {inProgress}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-(--text-muted)" />
            To Do {todo}
          </div>
        </div>
      </div>
    );
  };

  export default OverallProgress;
