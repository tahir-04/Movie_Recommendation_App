import { Link } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-10 text-center shadow-2xl">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-500/20">
          <FaExclamationTriangle className="text-5xl text-red-500" />
        </div>

        {/* 404 Heading */}
        <h1 className="mb-2 text-7xl font-extrabold text-blue-500">
          404
        </h1>

        {/* Title */}
        <h2 className="mb-4 text-3xl font-bold">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mb-8 leading-7 text-slate-400">
          Sorry, the page you are looking for doesn't exist or has been moved.
          Please return to the homepage and continue exploring movies.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 active:scale-95"
        >
          <FaHome />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;