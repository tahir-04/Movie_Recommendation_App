import {
  FaExclamationTriangle,
  FaRedo,
} from "react-icons/fa";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the requested data. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">

      {/* Error Icon */}
      <div className="mb-6 rounded-full bg-red-600/20 p-6">

        <FaExclamationTriangle
          className="text-5xl text-red-500"
        />

      </div>

      {/* Error Title */}
      <h2 className="mb-3 text-3xl font-bold text-white">
        {title}
      </h2>

      {/* Error Message */}
      <p className="mb-8 max-w-md text-slate-400">
        {message}
      </p>

      {/* Retry Button */}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-red-700 active:scale-95"
        >
          <FaRedo />
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorState;