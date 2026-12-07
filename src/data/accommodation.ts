export interface Bungalow {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  idealFor: string;
  bedrooms: string;
  capacity: string;
  facilities: string[];
  coverImage: string;
  gallery: string[];
}

export const PROPERTY_INFO = {
  name: "Mark's Place Moorea",
  location: "Haapiti (PK 23.5), Moorea, French Polynesia",
  shortLocation: "Moorea, French Polynesia",
  email: "mark@marksplacemoorea.com",
  phoneLandline: "+689 40 56 43 02",
  phoneMobile: "+689 87 78 93 65",
  whatsappNumber: "68987789365",
  coordinates: { lat: -17.5714, lng: -149.8636 },
  mapsUrl: "https://maps.google.com/?q=Mark's+Place+Moorea+Haapiti",
  bookingConditions: {
    deposit:
      "Payment by credit card to guarantee your reservation: pay one night upon booking, the balance will be paid upon your arrival. We accept VISA and Mastercard.",
    cancellation:
      "In case of cancellation or modification up to 21 days before the arrival date, 100% of the first night will be charged. In case of late cancellation or no-show, the total price of the reservation will be charged.",
  },
};

export const BUNGALOWS: Bungalow[] = [
  {
    id: "fare-fetia",
    slug: "fare-fetia",
    name: "Fare Fetia",
    tagline: "Private garden sanctuary for couples",
    description:
      "Secreted away in the lush bush, this bungalow offers privacy and is perfect accommodation for couples.",
    idealFor: "Couples",
    bedrooms: "1 Bedroom (1 Double Bed)",
    capacity: "2 Guests",
    facilities: [
      "Full Kitchen",
      "Dining Room",
      "Living Room",
      "Bedroom (1 Double)",
      "Bathroom (Hot Water)",
      "Stereo",
      "Satellite TV",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/fetia_newer_cover.png",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image1.jpeg",
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image4.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image5.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_fetia/image6.jpg",
    ],
  },
  {
    id: "fare-opuhi",
    slug: "fare-opuhi",
    name: "Fare Opuhi",
    tagline: "Spacious 2-bedroom garden bungalow",
    description:
      "Situated in the lush garden, this 2 bedroom bungalow offers privacy and is ideal for couples or small groups.",
    idealFor: "Couples & Small Groups",
    bedrooms: "2 Bedrooms (1 Double Bed each room)",
    capacity: "2–4+ Guests",
    facilities: [
      "Full Kitchen",
      "Living Room",
      "2 Bedrooms (1 Double each)",
      "Bathroom (Hot Water)",
      "Microwave",
      "Washing Machine",
      "Private Clothes Line",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/opuhi_new.jpg",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image4.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image5.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_opuhi/image6.jpg",
    ],
  },
  {
    id: "fare-tiare",
    slug: "fare-tiare",
    name: "Fare Tiare",
    tagline: "Light and airy studio-style bungalow",
    description:
      "This light and airy studio-style bungalow offers privacy for couples.",
    idealFor: "Couples & Small Families",
    bedrooms: "Studio Bedroom",
    capacity: "2–4 Guests",
    facilities: [
      "Full Kitchen",
      "Dining Room",
      "Living Room",
      "Bedroom",
      "Bathroom (Hot Water)",
      "Stereo",
      "Satellite TV",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/tiare_new_cover.png",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_tiare/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_tiare/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_tiare/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_tiare/image4.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_tiare/image5.jpg",
    ],
  },
  {
    id: "fare-mahana",
    slug: "fare-mahana",
    name: "Fare Mahana",
    tagline: "Group-friendly bungalow with garden deck",
    description:
      "This bungalow offers accommodation ideal for groups. Enjoy tropical evenings on the deck overlooking the garden.",
    idealFor: "Groups & Families",
    bedrooms: "6 Private Beds (4 Double, 2 Single)",
    capacity: "2–10 Guests",
    facilities: [
      "Full Kitchen",
      "Dining Room",
      "Living Room",
      "6 Private Beds (4 Double, 2 Single)",
      "Bathroom (Hot Water)",
      "Stereo",
      "Satellite TV",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/mahana_newer_cover.jpg",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_mahana/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_mahana/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_mahana/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_mahana/image4.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_mahana/image5.jpg",
    ],
  },
  {
    id: "fare-manu",
    slug: "fare-manu",
    name: "Fare Manu",
    tagline: "Spacious group bungalow with tropical deck",
    description:
      "This bungalow offers accommodation ideal for groups. Enjoy tropical evenings on the deck overlooking the garden.",
    idealFor: "Groups & Families",
    bedrooms: "6 Private Beds (4 Double, 2 Single)",
    capacity: "2–10 Guests",
    facilities: [
      "Full Kitchen",
      "Dining Room",
      "Living Room",
      "6 Private Beds (4 Double, 2 Single)",
      "Bathroom (Hot Water)",
      "Stereo",
      "Satellite TV",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/manu_new_cover.jpg",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_manu/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_manu/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_manu/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_manu/image4.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_manu/image5.jpg",
    ],
  },
  {
    id: "fare-taina",
    slug: "fare-taina",
    name: "Fare Taina",
    tagline: "Peaceful garden bungalow for couples or families",
    description:
      "Nestled in the tropical gardens of Mark’s Place, Fare Taina offers a comfortable, independent island stay with full kitchen and private living space.",
    idealFor: "Couples & Families",
    bedrooms: "Private Bedroom(s)",
    capacity: "2–4+ Guests",
    facilities: [
      "Full Kitchen",
      "Living & Dining Area",
      "Bathroom (Hot Water)",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/fare_taina_cover.png",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_taina/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_taina/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_taina/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_taina/image4.jpg",
    ],
  },
  {
    id: "fare-miti",
    slug: "fare-miti",
    name: "Fare Miti",
    tagline: "Intimate garden bungalow for couples",
    description:
      "Situated in the lush garden, this bungalow offers privacy and is ideal for couples.",
    idealFor: "Couples",
    bedrooms: "1 Bedroom (1 Double Bed)",
    capacity: "2 Guests",
    facilities: [
      "Full Kitchen",
      "Bedroom (1 Double)",
      "Bathroom (Hot Water)",
      "Stereo",
      "Satellite TV",
      "Free High-Speed WiFi",
    ],
    coverImage: "https://marksplacemoorea.com/images/miti_new_cover.jpg",
    gallery: [
      "https://marksplacemoorea.com/image_gallery/fare_miti/image1.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_miti/image2.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_miti/image3.jpg",
      "https://marksplacemoorea.com/image_gallery/fare_miti/image4.jpg",
    ],
  },
];
