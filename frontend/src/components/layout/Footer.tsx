import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-20 border-t border-slate-800 bg-slate-950 text-slate-300">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-10 text-center md:flex-row md:text-left">
                {/* Logo & Description */}
                <div>
                    <h2 className="text-2xl font-bold text-white">
                        🎬 Movie Recommendation App
                    </h2>

                    <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
                        Discover movies, explore ratings, manage your personal
                        watchlist, and get AI-powered recommendations with a
                        modern movie discovery experience.
                    </p>
                </div>

                {/* Navigation */}
                <nav className="flex gap-8 text-sm font-medium">
                    <Link
                        to="/"
                        className="transition-colors duration-200 hover:text-blue-400"
                    >
                        Home
                    </Link>

                    <Link
                        to="/watchlist"
                        className="transition-colors duration-200 hover:text-blue-400"
                    >
                        Watchlist
                    </Link>
                </nav>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-slate-800 py-5 text-center text-sm text-slate-500">
                <p className="flex flex-wrap items-center justify-center gap-2">
                    © {currentYear} Movie Recommendation App

                    <span className="text-slate-600">|</span>

                    <span className="flex items-center gap-1">
                        Built with
                        <FaHeart className="text-red-500" />
                        React + FastAPI
                    </span>
                </p>
            </div>
        </footer>
    );
}

export default Footer;