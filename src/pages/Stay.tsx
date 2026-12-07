import { useState } from "react";
import { Search, MapPin, Users, BedDouble } from "lucide-react";
import { Link } from "react-router-dom";
import { BUNGALOWS } from "../data/accommodation";

const FILTERS = ["All", "Couples", "Families", "Groups"] as const;

export function Stay() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = BUNGALOWS.filter((b) => {
    const matchesQuery =
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.description.toLowerCase().includes(query.toLowerCase());
    const ideal = b.idealFor.toLowerCase();
    const matchesFilter =
      filter === "All" ||
      (filter === "Couples" && ideal.includes("couple")) ||
      (filter === "Families" && ideal.includes("famil")) ||
      (filter === "Groups" && ideal.includes("group"));
    return matchesQuery && matchesFilter;
  });

  return (
    <div className="bg-[#F8F9FB] min-h-full px-4 pt-4 pb-8">
      <div className="mb-4">
        <h1 className="font-serif text-xl font-semibold text-[#173F35]">
          Find Your Perfect Stay
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Explore our collection of seven unique bungalows.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3">
        <Search className="w-4 h-4 text-[#173F35] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search bungalows..."
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-gray-200 text-xs text-[#141824] focus:outline-none focus:border-[#173F35]"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-5 overflow-x-auto no-scrollbar border-b border-gray-200 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`pb-2.5 text-xs font-medium shrink-0 border-b-2 transition-colors ${
              filter === f
                ? "border-[#173F35] text-[#173F35] font-semibold"
                : "border-transparent text-gray-400"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bungalow Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
          <p className="text-xs text-gray-500">
            No bungalows match your search.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((b) => (
            <Link
              key={b.id}
              to={`/stay/${b.slug}`}
              className="block bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs active:scale-[0.99] transition-transform"
            >
              <div className="relative aspect-[16/10] bg-gray-100">
                <img
                  src={b.coverImage}
                  alt={b.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#173F35]/90 text-white text-[10px] font-medium">
                  {b.idealFor}
                </span>
              </div>
              <div className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#141824]">
                    {b.name}
                  </h2>
                  <span className="text-[11px] font-medium text-[#173F35] flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Haapiti
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                  {b.description}
                </p>
                <div className="flex items-center gap-4 mt-2.5 pt-2.5 border-t border-gray-100 text-[11px] text-gray-600">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#173F35]" />
                    {b.capacity}
                  </span>
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-[#173F35]" />
                    {b.bedrooms}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
