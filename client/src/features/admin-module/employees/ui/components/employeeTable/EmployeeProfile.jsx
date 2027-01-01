import getInitials from "../../../../../../shared/utils/getInitials";

const EmployeeProfile = ({
  employee,
  avatarColor,
  asCell = true,
  compact = false,
}) => {
  const avatarSize = compact ? "w-10 h-10" : "w-12 h-12";

  const content = (
    <div className="flex gap-3 items-center min-w-0">
      {employee.avatar ? (
        <img
          src={employee.avatar}
          alt={employee.name ? "" : "User"}
          className={`${avatarSize} shrink-0 rounded-full object-cover`}
        />
      ) : (
        <div
          className={`${avatarSize} shrink-0 rounded-full flex items-center justify-center text-gray-900 font-semibold ${avatarColor}`}
        >
          {getInitials(employee.name, { fallback: "U" })}
        </div>
      )}

      <div className="flex flex-col min-w-0 flex-1">
        <p className="font-semibold truncate" title={employee.name}>
          {employee.name}
        </p>

        <p
          className="text-sm text-(--text-gray) truncate"
          title={employee.email}
        >
          {employee.email}
        </p>
      </div>
    </div>
  );

  if (!asCell) {
    return <div className="min-w-0 flex-1">{content}</div>;
  }

  return (
    <td className="border-b border-(--row-border) py-5 pl-6 pr-3">
      {content}
    </td>
  );
};

export default EmployeeProfile;
