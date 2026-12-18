import {
  AlertTriangle,
  WifiOff,
  ShieldAlert,
  RefreshCw,
  AlertCircle,
  X,
} from "lucide-react";

const errorConfig = {
  400: {
    title: "Bad Request",
    message: "The request could not be processed. Please check your input.",
    icon: AlertTriangle,
  },
  401: {
    title: "Unauthorized",
    message: "Your session may have expired. Please log in again.",
    icon: ShieldAlert,
  },
  403: {
    title: "Access Forbidden",
    message: "You don't have permission to access this resource.",
    icon: ShieldAlert,
  },
  404: {
    title: "Not Found",
    message: "The requested resource could not be found.",
    icon: AlertTriangle,
  },
  409: {
    title: "Conflict",
    message: "This request conflicts with the current state of the resource.",
    icon: AlertTriangle,
  },
  422: {
    title: "Validation Error",
    message: "Some information is invalid. Please check and try again.",
    icon: AlertTriangle,
  },
  429: {
    title: "Too Many Requests",
    message: "Too many requests were made. Please try again later.",
    icon: AlertTriangle,
  },
  500: {
    title: "Internal Server Error",
    message: "Something went wrong on the server. Please try again.",
    icon: AlertTriangle,
  },
  502: {
    title: "Bad Gateway",
    message: "The server received an invalid response. Please try again.",
    icon: AlertTriangle,
  },
  503: {
    title: "Service Unavailable",
    message: "The service is temporarily unavailable. Please try again later.",
    icon: AlertTriangle,
  },
};

const ErrorState = ({ error, onRetry, isRetrying }) => {
  const statusCode =
    error?.response?.status ??
    error?.response?.data?.statusCode ??
    error?.statusCode ??
    error?.status;

  const isNetworkError =
    !statusCode &&
    (!error?.response ||
      error?.code === "ERR_NETWORK" ||
      error?.code === "ECONNABORTED");

  const config = isNetworkError
    ? {
        title: "Connection Failed",
        message:
          "Unable to connect to the server. Check your internet connection and try again.",
        icon: WifiOff,
      }
    : errorConfig[statusCode] || {
        title: "Something Went Wrong",
        message: "An unexpected error occurred. Please try again.",
        icon: AlertCircle,
      };

  const Icon = config.icon;

  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-10">
      <div className="relative flex flex-col items-center w-full max-w-md overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-7 text-center shadow-xl sm:p-9">
        {/* Top Accent */}
        <div className="absolute left-0 top-0 h-1 w-full bg-(--tertiary)" />

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-(--tertiary)/5 blur-3xl" />

        {/* Close / Status Icon */}
        <div className="relative mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl border border-(--tertiary)/20 bg-(--tertiary)/10">
          <Icon size={38} strokeWidth={1.6} className="text-(--tertiary)" />
        </div>

        {/* Error Label */}
        <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-(--tertiary)">
          ERROR OCCURRED
        </p>

        {/* Error Information */}
        <h2 className="text-2xl font-bold tracking-tight text-(--text-primary)">
          {config.title}
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-(--text-secondary)">
          {config.message}
        </p>

        {/* Error Code */}
        {statusCode && (
          <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-hover) px-3 py-2">
            <span className="size-1.5 rounded-full bg-(--tertiary)" />
            <span className="text-xs text-(--text-muted)">Error Code</span>
            <span className="text-xs font-semibold tabular-nums text-(--text-primary)">
              {statusCode}
            </span>
          </div>
        )}

        {/* Retry Button */}
        {onRetry && (
          <button
            type="button"
            onClick={() => onRetry()}
            disabled={isRetrying}
            aria-busy={isRetrying}
            className="mt-7 inline-flex w-[50%] items-center justify-center gap-2 rounded-xl bg-(--primary-button-bg) px-5 py-3 text-sm font-semibold text-(--primary-button-text) shadow-sm transition-all hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-(--tertiary) focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <RefreshCw size={16} className={isRetrying ? "animate-spin" : ""} />
            {isRetrying ? "Retrying..." : "Try Again"}
          </button>
        )}

        {/* Footer */}
        <div className="mt-7 w-95 border-t border-(--border-color) pt-5">
          <p className="text-xs text-(--text-muted)">
            TeamSync · We're here to help
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorState;
