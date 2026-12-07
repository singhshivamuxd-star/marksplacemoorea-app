import { Users, BedDouble, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Bungalow } from "../data/accommodation";

interface AccommodationCardProps {
  bungalow: Bungalow;
  compact?: boolean;
}

export function AccommodationCard({
  bungalow,
  compact = false,
}: AccommodationCardProps) {
  return (
    <article className="bg-white/85 border border-[#E9DFC9] rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
      <Link
        to={`/stay/${bungalow.slug}`}
        className={`relative block overflow-hidden ${
          compact ? "aspect-[4/3]" : "aspect-[16/10]"
        }`}
      >
        <img
          src={bungalow.coverImage}
          alt={`${bungalow.name} at Mark's Place Moorea`}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-[#173F35]/90 backdrop-blur-sm text-[#F7F3E9] text-[11px] font-medium px-3 py-1 rounded-full">
          {bungalow.idealFor}
        </span>
      </Link>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <Link to={`/stay/${bungalow.slug}`}>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#173F35]">
            {bungalow.name}
          </h3>
        </Link>
        <p className="text-xs text-[#78A99A] font-medium mt-0.5 mb-2">
          {bungalow.tagline}
        </p>
        <p className="text-sm text-[#242A26]/80 leading-relaxed line-clamp-2 mb-3 flex-1">
          {bungalow.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#242A26]/70 pb-3 mb-3 border-b border-[#E9DFC9]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#78A99A]" />
            {bungalow.capacity}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-[#78A99A]" />
            {bungalow.bedrooms}
          </span>
        </div>

        <Link
          to={`/stay/${bungalow.slug}`}
          className="inline-flex items-center justify-between w-full py-2 px-3 rounded-xl bg-[#173F35]/5 text-sm font-semibold text-[#173F35] hover:bg-[#173F35]/10 active:scale-[0.99] transition-all"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 text-[#D89B78]" />
        </Link>
      </div>
    </article>
  );
}
