type SearchBarProps = {
  search: string;
  setSearch: (value: string) => void;
};

const SearchBar = ({ search, setSearch }: SearchBarProps) => {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
        🔍
      </span>

      <input
        type="text"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2.5 text-sm outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
};

export default SearchBar;