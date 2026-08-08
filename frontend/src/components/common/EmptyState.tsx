import type { ReactNode } from "react";
import { FaInbox } from "react-icons/fa";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

const EmptyState = ({
  title = "Nothing Here",
  description = "There is no data available.",
  icon,
  action,
}: EmptyStateProps) => {
  return (
    <div
      className="
        flex flex-col items-center justify-center
        rounded-xl
        border border-dashed border-gray-300 dark:border-gray-700
        bg-white dark:bg-slate-900
        px-6 py-12
        text-center
        shadow-sm
        animate-fade-in
      "
    >
      {/* Icon */}
      <div
        className="
          mb-6
          flex h-20 w-20 items-center justify-center
          rounded-full
          bg-blue-100 dark:bg-blue-900/30
          text-blue-600 dark:text-blue-400
          text-4xl
        "
        aria-hidden="true"
      >
        {icon ?? <FaInbox />}
      </div>

      {/* Title */}
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>

      {/* Description */}
      <p className="mt-3 max-w-md text-gray-500 dark:text-gray-400">
        {description}
      </p>

      {/* Optional Action */}
      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;