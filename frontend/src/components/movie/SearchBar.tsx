import { FaSearch } from "react-icons/fa";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <section className="mb-10">

      {/* Heading */}
      <div className="mb-8 text-center">

        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Discover Your Next Favorite Movie
        </h1>

        <p className="mt-3 text-slate-400">
          Search from thousands of movies and build your personal watchlist.
        </p>

      </div>

      {/* Search Container */}
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 rounded-xl bg-slate-800 p-4 shadow-lg md:flex-row">

        {/* Search Input */}
        <div className="relative flex-1">

          <FaSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search movies..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 text-white outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {/* Search Button */}
        <button
          type="button"
          className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition duration-200 hover:bg-blue-700 active:scale-95"
        >
          Search
        </button>

      </div>

    </section>
  );
}

export default SearchBar;