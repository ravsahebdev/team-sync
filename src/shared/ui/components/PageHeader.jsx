import { memo } from "react";
import ActionButton from "./ActionButton";

const PageHeader = ({
  heading,
  subtitle,
  actionLabel,
  actionIcon,
  goTo,
  onAction,
  className = "",
}) => {
  return (
    <div className={`flex justify-between items-center gap-4 ${className}`}>
      <div>
        <h1 className="text-[2.1rem] font-semibold text-(--text-primary)">
          {heading}
        </h1>

        <p className="text-(--text-secondary)">{subtitle}</p>
      </div>

      {actionLabel && (
        <ActionButton
          label={actionLabel}
          icon={actionIcon}
          goTo={goTo}
          onClick={onAction}
        />
      )}
    </div>
  );
};

export default memo(PageHeader);
