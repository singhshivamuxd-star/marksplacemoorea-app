import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Bell,
  Search,
  SlidersHorizontal,
  Heart,
  X,
  Minus,
  Plus,
  Star,
} from "lucide-react";
import { BUNGALOWS } from "../data/accommodation";
import { ACTIVITIES } from "../data/activities";

const FILTER_CHIPS = ["All", "Couples", "Families", "Groups"] as const;

export function Home() {
  const navigate = useNavigate();
  const [chip, setChip] = useState<(typeof FILTER_CHIPS)[number]>("All");
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [searchOpen, setSearchOpen] = useState(false);

  const [checkIn, setCheckIn] = useState("2026-12-15");
  const [checkOut, setCheckOut] = useState("2026-12-18");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [typeFilter, setTypeFilter] = useState("All types");

  const filteredBungalows = BUNGALOWS.filter((b) => {
    if (chip === "All") return true;
    const ideal = b.idealFor.toLowerCase();
    if (chip === "Couples") return ideal.includes("couple");
    if (chip === "Families") return ideal.includes("famil");
    if (chip === "Groups") return ideal.includes("group");
    return true;
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    const params = new URLSearchParams();
    params.set("checkIn", checkIn);
    params.set("checkOut", checkOut);
    params.set("adults", String(adults));
    params.set("children", String(children));
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <div className="bg-[#F8F9FB] min-h-full pb-6">
      {/* Greeting Header */}
      <div className="px-4 pt-3 pb-1.5 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-lg font-semibold text-[#173F35] tracking-tight leading-tight">
            Mark&apos;s Place Moorea
          </h1>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Haapiti · Seven private tropical bungalows
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/trip"
            className="px-3 py-1.5 rounded-full bg-[#173F35]/10 text-[#173F35] text-[11px] font-semibold"
          >
            My Stay
          </Link>
          <Link
            to="/faq"
            aria-label="Guest FAQ"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#173F35] shadow-xs shrink-0"
          >
            <Bell className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Airbnb-style Pill Search Bar */}
      <div className="px-4 mt-2">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full bg-white border border-gray-200 shadow-sm text-left"
        >
          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 text-[#141824] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#141824] leading-tight">
                Where to?
              </p>
              <p className="text-[10px] text-gray-500 leading-tight mt-0.5">
                Haapiti, Moorea · Any week · {adults + children} guests
              </p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#141824]" />
          </div>
        </button>
      </div>

      {/* Airbnb-style Underline Category Tabs */}
      <div className="flex gap-5 overflow-x-auto no-scrollbar px-5 mt-3 border-b border-gray-200">
        {FILTER_CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setChip(c)}
            className={`pb-2.5 text-xs font-medium shrink-0 border-b-2 transition-colors ${chip === c
              ? "border-[#141824] text-[#141824] font-semibold"
              : "border-transparent text-gray-400"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Island Highlights (2-up cards) */}
      <section className="mt-5 px-4">
        <h2 className="font-serif text-base font-semibold text-[#173F35] mb-3">
          Explore Moorea
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {ACTIVITIES.slice(0, 2).map((act) => (
            <Link
              key={act.id}
              to="/explore"
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group"
            >
              <img
                src={act.image}
                alt={act.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-medium text-[#141824]">
                Haapiti
              </span>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <p className="text-xs font-semibold truncate">{act.title}</p>
                <p className="text-[10px] text-white/80 truncate">
                  {act.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Bungalows */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between mb-3">
          <h2 className="font-serif text-base font-semibold text-[#173F35]">
            Popular Bungalows
          </h2>
          <Link
            to="/stay"
            className="text-xs font-semibold text-[#173F35] underline underline-offset-2"
          >
            See all
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 snap-x snap-mandatory">
          {filteredBungalows.map((b) => (
            <div
              key={b.id}
              className="w-[210px] shrink-0 snap-start bg-white rounded-2xl p-2 shadow-xs border border-gray-100"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Link to={`/stay/${b.slug}`}>
                  <img
                    src={b.coverImage}
                    alt={b.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    setLiked((prev) => ({ ...prev, [b.id]: !prev[b.id] }))
                  }
                  aria-label={`Save ${b.name}`}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${liked[b.id]
                      ? "fill-rose-500 text-rose-500"
                      : "text-[#141824]"
                      }`}
                  />
                </button>
              </div>
              <Link to={`/stay/${b.slug}`} className="block pt-2 px-1 pb-1">
                <h3 className="text-xs font-semibold text-[#141824] truncate">
                  {b.name}
                </h3>
                <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 shrink-0" />
                  Haapiti, Moorea
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#F8F9FB] text-[10px] font-medium text-[#141824]">
                    {b.capacity}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#F8F9FB] text-[10px] font-medium text-[#141824]">
                    Free WiFi
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="mt-5">
        <div className="px-4 flex items-center justify-between mb-2.5">
          <h2 className="font-serif text-base font-semibold text-[#173F35]">
            Guest Reviews
          </h2>
          <span className="text-[11px] font-semibold text-[#173F35] flex items-center gap-1">
            <Star className="w-3 h-3 fill-[#173F35] text-[#173F35]" />
            4.9 · Verified
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-4 snap-x snap-mandatory">
          {[
            {
              name: "Simon & Claire",
              date: "2 weeks ago",
              bungalow: "Fare Fetia",
              quote:
                "Peaceful tropical garden setting, super clean bungalow, and paddling Mark's kayaks out to the Haapiti lagoon was unforgettable.",
            },
            {
              name: "Elena M.",
              date: "1 month ago",
              bungalow: "Fare Opuhi",
              quote:
                "Quiet South-West coast location with a bakery right next door. Mark's hospitality made our Moorea stay effortless.",
            },
            {
              name: "Lucas & Friends",
              date: "2 months ago",
              bungalow: "Fare Mahana",
              quote:
                "Spacious deck for tropical evenings and everything we needed in the kitchen. Great value for groups in Moorea.",
            },
          ].map((rev) => (
            <div
              key={rev.name}
              className="w-[220px] shrink-0 snap-start bg-white rounded-2xl p-3 shadow-xs border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-0.5 mb-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-2.5 h-2.5 fill-[#173F35] text-[#173F35]"
                    />
                  ))}
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed line-clamp-3">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#173F35]/10 text-[#173F35] flex items-center justify-center text-[10px] font-bold shrink-0">
                  {rev.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#141824] truncate">
                    {rev.name}
                  </p>
                  <p className="text-[10px] text-gray-400 truncate">
                    {rev.bungalow} · {rev.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Search Places Bottom Sheet Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-black/50 flex items-end justify-center"
          onClick={() => setSearchOpen(false)}
        >
          <form
            onSubmit={handleSearchSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-h-[82%] overflow-y-auto no-scrollbar rounded-t-3xl p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="w-6" />
              <h2 className="text-sm font-semibold text-[#141824]">
                Search places
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#141824]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-base font-semibold text-[#141824]">
                Your stay is just a tap away
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Set your travel preferences to see tailored bungalows
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#141824] mb-1">
                Location
              </label>
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-full border border-gray-200 text-xs text-[#141824]">
                <span>Haapiti (PK 23.5), Moorea</span>
                <Search className="w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#141824] mb-1">
                Dates
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="px-3 py-2 rounded-full border border-gray-200 text-xs"
                />
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="px-3 py-2 rounded-full border border-gray-200 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#141824] mb-1">
                  Adults
                </label>
                <div className="flex items-center justify-between px-3 py-2 rounded-full border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.max(1, a - 1))}
                    className="p-0.5"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-semibold">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.min(10, a + 1))}
                    className="p-0.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#141824] mb-1">
                  Children
                </label>
                <div className="flex items-center justify-between px-3 py-2 rounded-full border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.max(0, c - 1))}
                    className="p-0.5"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-semibold">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.min(6, c + 1))}
                    className="p-0.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All types", "Couples", "Families", "Groups"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${typeFilter === t
                    ? "bg-[#173F35] text-white border-[#173F35]"
                    : "bg-[#F8F9FB] text-[#141824] border-gray-200"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setAdults(2);
                  setChildren(0);
                  setTypeFilter("All types");
                }}
                className="py-3 rounded-full border border-gray-200 text-xs font-semibold text-[#141824]"
              >
                Reset
              </button>
              <button
                type="submit"
                className="py-3 rounded-full bg-[#173F35] text-white text-xs font-semibold"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
