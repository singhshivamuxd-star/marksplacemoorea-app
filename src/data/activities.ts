export interface Activity {
  id: string;
  title: string;
  category:
    | "Water Adventures"
    | "Nature & Exploration"
    | "Local Experiences"
    | "Equipment Rentals";
  description: string;
  image: string;
  locationNote?: string;
  priceNote?: string;
}

export const ACTIVITY_CATEGORIES = [
  "All",
  "Water Adventures",
  "Nature & Exploration",
  "Local Experiences",
  "Equipment Rentals",
] as const;

export const ACTIVITIES: Activity[] = [
  {
    id: "haapiti-surf",
    title: "Haapiti Surf Pass",
    category: "Water Adventures",
    description:
      "Powerful waves at Haapiti — a renowned left-hand reef break right in front of Mark’s Place. Can handle 10’+ with great barrels on the right swell. Use one of Mark’s kayaks to paddle out to the pass.",
    image: "https://marksplacemoorea.com/images/sup_wave_haapiti.jpg",
    locationNote: "Directly in front of Mark’s Place (PK 23.5)",
  },
  {
    id: "lagoon-snorkelling",
    title: "Lagoonarium & Ray Feeding",
    category: "Water Adventures",
    description:
      "Swim with stingrays, turtles, and exotic fish in the crystal-clear Moorea lagoon, or take a glass-bottom boat tour to feed the rays and picnic on a private motu.",
    image: "https://marksplacemoorea.com/images/fish.jpg",
    locationNote: "Moorea Lagoon",
  },
  {
    id: "diving-sharks",
    title: "Scuba Diving & Shark Tours",
    category: "Water Adventures",
    description:
      "Explore Moorea’s vibrant coral reefs and underwater passes with local dive operators such as Moorea Fun Dive and Bathys Diving.",
    image: "https://marksplacemoorea.com/images/activity_boat_tour.jpg",
    locationNote: "Moorea Coral Reefs",
  },
  {
    id: "whale-watching",
    title: "Whale Watching & Boat Tours",
    category: "Water Adventures",
    description:
      "Seasonal humpback whale watching and catamaran lagoon excursions departing around the island.",
    image: "https://marksplacemoorea.com/images/catamaran.jpg",
    locationNote: "Moorea Coastal Waters",
  },
  {
    id: "mountain-hiking",
    title: "Mountain Hiking & Waterfalls",
    category: "Nature & Exploration",
    description:
      "Discover Moorea’s dramatic volcanic peaks, lush valleys, waterfalls, and scenic viewpoints with guided tours from AS Te Moorea Club or La Maison de la Nature.",
    image: "https://marksplacemoorea.com/images/mountains.jpg",
    locationNote: "Interior Valleys & Belvedere",
  },
  {
    id: "island-exploration",
    title: "Beaches & Coastal Exploration",
    category: "Nature & Exploration",
    description:
      "Explore quiet South-West coast beaches, Opunohu Bay, Cook’s Bay, and Temae Beach at your own pace.",
    image: "https://marksplacemoorea.com/images/beach.jpg",
    locationNote: "Around Moorea",
  },
  {
    id: "tiki-village",
    title: "Tiki Village Cultural Evening",
    category: "Local Experiences",
    description:
      "Experience authentic Polynesian music, traditional dance, fire shows, and local island cuisine at Tiki Village in Haapiti.",
    image: "https://marksplacemoorea.com/images/motu_sea.jpg",
    locationNote: "Haapiti, Moorea",
  },
  {
    id: "bikes-kayaks",
    title: "Bikes & Kayaks Rental",
    category: "Equipment Rentals",
    description:
      "Explore the coastal road by bicycle or paddle out to the inner lagoon and reef by kayak directly from the end of our driveway. Local cash only for rentals.",
    image: "https://marksplacemoorea.com/images/activity_kayak.jpg",
    locationNote: "Available on-site at Mark’s Place",
    priceNote: "2,000 CFP half-day · 3,500 CFP full-day",
  },
  {
    id: "surfboard-rental",
    title: "Surfboard Rental",
    category: "Equipment Rentals",
    description:
      "An assortment of surfboards available to rent on-site for paddling out to the Haapiti pass. Local cash only for rentals.",
    image: "https://marksplacemoorea.com/images/sup_wave_haapiti.jpg",
    locationNote: "Available on-site at Mark’s Place",
    priceNote: "5,000 CFP per day",
  },
  {
    id: "snorkel-rental",
    title: "Masks & Snorkels Rental",
    category: "Equipment Rentals",
    description:
      "Mask and snorkel sets available to rent for exploring the inner lagoon and coral gardens. Local cash only for rentals.",
    image: "https://marksplacemoorea.com/images/fish.jpg",
    locationNote: "Available on-site at Mark’s Place",
    priceNote: "1,500 CFP per day",
  },
];
