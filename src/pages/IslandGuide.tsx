import { useState } from "react";
import {
  Plane,
  Ship,
  Car,
  ShoppingBag,
  Waves,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { SectionHeader } from "../components/SectionHeader";
import { PROPERTY_INFO } from "../data/accommodation";

const GUIDE_SECTIONS = [
  {
    id: "airport",
    icon: Plane,
    title: "From Tahiti Airport",
    content:
      "On arrival at Tahiti’s International Airport, take a taxi (best option with luggage) or bus to the Moorea ferry port in Papeete.",
  },
  {
    id: "ferry",
    icon: Ship,
    title: "Ferries to Vaiare",
    content:
      "Fast catamarans take ~30 minutes and standard ferries take ~1 hour to reach Vaiare, Moorea’s ferry port.",
  },
  {
    id: "transfer",
    icon: Car,
    title: "Pickup, Taxi & Bus",
    content:
      "Arranged pickup with Mark: 2,500 CFP (port) / 3,500 CFP (airport) up to 4 people. Taxis ~3,500–4,500 CFP. 'Le Truck' bus to Haapiti: 300 CFP/person.",
  },
  {
    id: "rentals",
    icon: Car,
    title: "Car & Scooter Rentals",
    content:
      "Available at the port or airport by prior booking. Use code MARK24 on avis-tahiti.com for special offers.",
  },
  {
    id: "neighbourhood",
    icon: ShoppingBag,
    title: "Grocery Store & Bakery",
    content:
      "Located right next door to Mark's Place for fresh bread, pastries, and daily provisions, plus local snacks along the coast.",
  },
  {
    id: "lagoon",
    icon: Waves,
    title: "Nearby Beaches & Lagoon",
    content:
      "The inner lagoon is accessible by kayak at the end of our driveway, directly facing the famous Haapiti surf pass.",
  },
];

export function IslandGuide() {
  const [openId, setOpenId] = useState<string | null>("airport");

  return (
    <div className="px-4 py-6 pb-24 max-w-3xl mx-auto">
      <SectionHeader
        eyebrow="Travel Guide"
        title="Island Guide"
        subtitle="Everything you need to know about reaching Haapiti (PK 23.5) and getting around Moorea."
      />

      <div className="space-y-3">
        {GUIDE_SECTIONS.map(({ id, icon: Icon, title, content }) => {
          const isOpen = openId === id;
          return (
            <div
              key={id}
              className="bg-white/85 border border-[#E9DFC9] rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : id)}
                className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#173F35]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#173F35]" />
                  </div>
                  <span className="font-serif text-lg font-medium text-[#173F35]">
                    {title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#78A99A] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-sm text-[#242A26]/80 leading-relaxed border-t border-[#E9DFC9]/60">
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-white/85 border border-[#E9DFC9] rounded-2xl p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-5 h-5 text-[#D89B78] shrink-0" />
          <div>
            <p className="text-xs font-semibold text-[#173F35]">
              {PROPERTY_INFO.location}
            </p>
            <p className="text-[11px] text-[#242A26]/70">
              South-West Coast, Moorea
            </p>
          </div>
        </div>
        <a
          href={PROPERTY_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-[#173F35] text-[#F7F3E9] text-xs font-semibold shrink-0"
        >
          Directions
        </a>
      </div>
    </div>
  );
}
