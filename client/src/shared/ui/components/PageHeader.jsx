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
  vw = "[60vw]",
}) => {
  return (
    <div
      className={`flex justify-between items-center sm:px-[clamp(4px,1vw,8px)] sm:h-20  ${className}`}
    >
      <div className="h-22 sm:h-auto mt-1 sm:mt-0">
        <h1 className="text-[clamp(1rem,7.5vmin,2.1rem)] font-semibold text-(--text-primary)">
          {heading}
        </h1>

        <p className={`text-sm w-${vw} sm:text-base text-(--text-secondary)`}>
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
