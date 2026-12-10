import { memo } from "react";
import { AlertTriangle, WifiOff, ShieldAlert, RefreshCw } from "lucide-react";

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

const ErrorState = ({ error, onRetry }) => {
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
        icon: AlertTriangle,
      };

  const Icon = config.icon;

  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-10">
      <div className="flex max-w-md flex-col items-center text-center">
        {/* Error Icon */}
        <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-(--bg-hover) text-(--text-secondary)">
          <Icon size={38} strokeWidth={1.7} />
        </div>

        {/* Error Information */}
        <h2 className="text-2xl font-bold text-(--text-primary)">
          {config.title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
          {config.message}
        </p>

        {/* Status Code */}
        {statusCode && (
          <p className="mt-3 text-xs text-(--text-muted)">
            Error Code: {statusCode}
          </p>
        )}

        {/* Retry Button */}
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-6 flex items-center gap-2 rounded-lg bg-(--primary-button-bg) px-5 py-3 font-semibold text-white transition hover:brightness-110 active:scale-95"
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default memo(ErrorState);
