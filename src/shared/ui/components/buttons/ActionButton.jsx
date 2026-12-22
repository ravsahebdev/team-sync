import { memo } from "react";
import { useNavigate } from "react-router";

const ActionButton = ({
  label,
  icon: Icon,
  iconPosition = "left",
  goTo,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (disabled) return;

    if (onClick) {
      onClick();
      return;
    }

    if (goTo) {
      navigate(goTo);
    }
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className={`flex items-center gap-[clamp(4px,0.6vw,8px)] px-[clamp(12px,1vw,16px)] py-[clamp(8px,1vw,10px)] rounded-lg bg-(--primary-button-bg) text-white font-semibold cursor-pointer hover:brightness-110 active:scale-95 transition-all disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 disabled:hover:brightness-100 ${className}`}
    >
      {Icon && iconPosition === "left" && <Icon size={20} />}

      {label}

      {Icon && iconPosition === "right" && <Icon size={20} />}
    </button>
  );
};

export default memo(ActionButton);
