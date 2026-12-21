import { memo } from "react";
import ActionButton from "./buttons/ActionButton";
 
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
    <div className={`h-20 flex justify-between items-center sm:px-[clamp(4px,1vw,8px)] ${className}`}>
      <div>
        <h1 className="text-[clamp(1rem,7.5vmin,2.1rem)] font-semibold text-(--text-primary)">
          {heading}
        </h1>

        <p className="text-sm w-[60vw] sm:text-base text-(--text-secondary)">
          {subtitle}
        </p>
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
