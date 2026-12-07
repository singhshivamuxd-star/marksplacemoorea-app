export type GalleryCategory =
  | "All"
  | "Bungalows"
  | "Interiors"
  | "Gardens & Grounds"
  | "Moorea"
  | "Activities";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Bungalows",
  "Interiors",
  "Gardens & Grounds",
  "Moorea",
  "Activities",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    src: "https://marksplacemoorea.com/images/marks_place_drone_1.jpg",
    alt: "Aerial drone view of Mark's Place Moorea tropical grounds",
    category: "Gardens & Grounds",
  },
  {
    id: "g-2",
    src: "https://marksplacemoorea.com/images/fetia_newer_cover.png",
    alt: "Fare Fetia bungalow exterior in lush greenery",
    category: "Bungalows",
  },
  {
    id: "g-3",
    src: "https://marksplacemoorea.com/images/opuhi_new.jpg",
    alt: "Fare Opuhi 2-bedroom garden bungalow",
    category: "Bungalows",
  },
  {
    id: "g-4",
    src: "https://marksplacemoorea.com/images/tiare_new_cover.png",
    alt: "Fare Tiare studio bungalow",
    category: "Bungalows",
  },
  {
    id: "g-5",
    src: "https://marksplacemoorea.com/images/mahana_newer_cover.jpg",
    alt: "Fare Mahana group bungalow with garden deck",
    category: "Bungalows",
  },
  {
    id: "g-6",
    src: "https://marksplacemoorea.com/images/manu_new_cover.jpg",
    alt: "Fare Manu tropical bungalow",
    category: "Bungalows",
  },
  {
    id: "g-7",
    src: "https://marksplacemoorea.com/images/fare_taina_cover.png",
    alt: "Fare Taina peaceful garden bungalow",
    category: "Bungalows",
  },
  {
    id: "g-8",
    src: "https://marksplacemoorea.com/images/miti_new_cover.jpg",
    alt: "Fare Miti intimate garden bungalow",
    category: "Bungalows",
  },
  {
    id: "g-9",
    src: "https://marksplacemoorea.com/image_gallery/fare_fetia/image2.jpg",
    alt: "Fare Fetia comfortable bedroom interior",
    category: "Interiors",
  },
  {
    id: "g-10",
    src: "https://marksplacemoorea.com/image_gallery/fare_opuhi/image2.jpg",
    alt: "Fare Opuhi living area and kitchen",
    category: "Interiors",
  },
  {
    id: "g-11",
    src: "https://marksplacemoorea.com/image_gallery/fare_tiare/image2.jpg",
    alt: "Fare Tiare bright interior space",
    category: "Interiors",
  },
  {
    id: "g-12",
    src: "https://marksplacemoorea.com/image_gallery/fare_mahana/image2.jpg",
    alt: "Fare Mahana spacious interior",
    category: "Interiors",
  },
  {
    id: "g-13",
    src: "https://marksplacemoorea.com/images/front_gate.jpg",
    alt: "Entrance gate to Mark's Place Moorea",
    category: "Gardens & Grounds",
  },
  {
    id: "g-14",
    src: "https://marksplacemoorea.com/images/front_page2.jpg",
    alt: "Tropical garden pathway at Mark's Place Moorea",
    category: "Gardens & Grounds",
  },
  {
    id: "g-15",
    src: "https://marksplacemoorea.com/images/home_image5.jpg",
    alt: "Bungalow exterior surrounded by lush greenery",
    category: "Gardens & Grounds",
  },
  {
    id: "g-16",
    src: "https://marksplacemoorea.com/images/home_image6.jpg",
    alt: "Tropical flowers and garden setting in Haapiti",
    category: "Gardens & Grounds",
  },
  {
    id: "g-17",
    src: "https://marksplacemoorea.com/images/home_image7.jpg",
    alt: "Moorea lagoon and coastal view",
    category: "Moorea",
  },
  {
    id: "g-18",
    src: "https://marksplacemoorea.com/images/home_image8.jpg",
    alt: "Sunset over the South-West coast of Moorea",
    category: "Moorea",
  },
  {
    id: "g-19",
    src: "https://marksplacemoorea.com/images/mountains.jpg",
    alt: "Moorea dramatic volcanic peaks",
    category: "Moorea",
  },
  {
    id: "g-20",
    src: "https://marksplacemoorea.com/images/beach.jpg",
    alt: "Moorea white sand beach and turquoise water",
    category: "Moorea",
  },
  {
    id: "g-21",
    src: "https://marksplacemoorea.com/images/sup_wave_haapiti.jpg",
    alt: "Surfing and paddleboarding at Haapiti pass",
    category: "Activities",
  },
  {
    id: "g-22",
    src: "https://marksplacemoorea.com/images/activity_kayak.jpg",
    alt: "Kayaking in the Moorea lagoon",
    category: "Activities",
  },
  {
    id: "g-23",
    src: "https://marksplacemoorea.com/images/fish.jpg",
    alt: "Snorkelling with tropical fish in Moorea lagoon",
    category: "Activities",
  },
  {
    id: "g-24",
    src: "https://marksplacemoorea.com/images/catamaran.jpg",
    alt: "Catamaran excursion on Moorea lagoon",
    category: "Activities",
  },
];
