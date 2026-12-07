import { useState } from "react";
import { MapPin, X } from "lucide-react";
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  type Activity,
} from "../data/activities";

export function Explore() {
  const [category, setCategory] = useState<string>("All");
  const [selected, setSelected] = useState<Activity | null>(null);

  const filtered =
    category === "All"
      ? ACTIVITIES
      : ACTIVITIES.filter((a) => a.category === category);

  return (
    <div className="bg-[#F8F9FB] min-h-full px-4 pt-4 pb-8">
      <div className="mb-4">
        <h1 className="font-serif text-xl font-semibold text-[#173F35]">
          Explore Moorea
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Water adventures, volcanic peaks, culture &amp; on-site rentals.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
        {ACTIVITY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors ${
              category === cat
                ? "bg-[#173F35] text-white"
                : "bg-white border border-gray-200 text-[#141824]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Activity Cards */}
      <div className="space-y-4">
        {filtered.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => setSelected(act)}
            className="w-full text-left bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs active:scale-[0.99] transition-transform block"
          >
            <div className="relative aspect-[16/10] bg-gray-100">
              <img
                src={act.image}
                alt={act.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#173F35]/90 text-white text-[10px] font-medium">
                {act.category}
              </span>
            </div>
            <div className="p-3.5">
              <h2 className="text-sm font-semibold text-[#141824]">
                {act.title}
              </h2>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                {act.description}
              </p>
              {act.locationNote && (
                <p className="mt-2.5 text-[11px] text-[#173F35] font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {act.locationNote}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Activity Detail Bottom Sheet */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-black/50 flex items-end justify-center"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white w-full rounded-t-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#141824] flex items-center justify-center shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2.5">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#173F35]">
                {selected.category}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#141824]">
                {selected.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {selected.description}
              </p>
              {selected.priceNote && (
                <p className="text-xs font-semibold text-[#173F35] bg-[#173F35]/10 px-3 py-2 rounded-xl">
                  Rental Rate: {selected.priceNote}
                </p>
              )}
              {selected.locationNote && (
                <p className="text-xs text-gray-500 font-medium flex items-center gap-1.5 pt-1">
                  <MapPin className="w-4 h-4 text-[#173F35] shrink-0" />
                  {selected.locationNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
