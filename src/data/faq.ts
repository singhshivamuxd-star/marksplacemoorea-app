export type FAQCategory =
  | "All"
  | "Getting Here"
  | "Accommodation"
  | "Facilities"
  | "Location"
  | "Activities & Rentals"
  | "Payments & Booking";

export interface FAQItem {
  id: string;
  category: Exclude<FAQCategory, "All">;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  "All",
  "Getting Here",
  "Accommodation",
  "Facilities",
  "Location",
  "Activities & Rentals",
  "Payments & Booking",
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "getting-here-ferry",
    category: "Getting Here",
    question: "How do I get to Mark's Place Moorea from Tahiti Airport?",
    answer:
      "On arrival at Tahiti’s International Airport, take a taxi (best option with luggage) or bus to the Moorea ferry port in Papeete. Fast catamarans take about 30 minutes and ferries take about 1 hour to reach Vaiare, Moorea’s ferry port.",
  },
  {
    id: "getting-here-pickup",
    category: "Getting Here",
    question: "Does Mark offer pickup from the Moorea ferry port or airport?",
    answer:
      "Yes, Mark offers pickup and delivery to and from either the Moorea ferry port or airport when arranged and agreed at the time of booking. Transportation costs are 2,500 CFP (up to 4 people) from the ferry port, and 3,500 CFP (up to 4 people) from the airport.",
  },
  {
    id: "getting-here-bus-taxi",
    category: "Getting Here",
    question: "What are the taxi, bus, and car rental options in Moorea?",
    answer:
      "Taxis from Vaiare ferry port cost around 3,500 CFP (up to 4 people) and around 4,500 CFP from the airport. 'Le Truck' buses run from the ferry port toward Haapiti for 300 CFP per person. Rental cars and scooters are available at the port or airport by prior booking (use code MARK24 on avis-tahiti.com).",
  },
  {
    id: "accommodation-bungalows",
    category: "Accommodation",
    question: "How many bungalows are at Mark's Place Moorea?",
    answer:
      "Mark's Place Moorea features seven private tropical bungalows: Fare Fetia, Fare Opuhi, Fare Tiare, Fare Mahana, Fare Manu, Fare Taina, and Fare Miti — ranging from intimate couples bungalows to spacious group bungalows.",
  },
  {
    id: "accommodation-kitchen",
    category: "Accommodation",
    question: "Do the bungalows have kitchens?",
    answer:
      "Yes, every bungalow includes a full kitchen with cooking essentials, allowing you to prepare your own meals with fresh local produce and bakery items.",
  },
  {
    id: "facilities-wifi",
    category: "Facilities",
    question: "Is WiFi available at the property?",
    answer:
      "Yes, free high-speed WiFi is included in all seven bungalows.",
  },
  {
    id: "facilities-laundry",
    category: "Facilities",
    question: "Are there laundry facilities?",
    answer:
      "Fare Opuhi includes a private washing machine and clothes line, and guests across the property can inquire with Mark for laundry assistance.",
  },
  {
    id: "location-haapiti",
    category: "Location",
    question: "Where is Mark's Place located?",
    answer:
      "We are located in Haapiti (PK 23.5) on the quiet South-West coast of Moorea, set 200 metres back from the coastal road in lush tropical gardens.",
  },
  {
    id: "location-shops",
    category: "Location",
    question: "Are there grocery stores or restaurants nearby?",
    answer:
      "Yes, there is a grocery store and bakery right next door for fresh bread, pastries, and daily provisions, as well as local snacks and restaurants along the Haapiti coast.",
  },
  {
    id: "activities-rentals",
    category: "Activities & Rentals",
    question: "Can I rent kayaks, bikes, or surfboards on-site?",
    answer:
      "Yes! Bicycles and kayaks (2,000 CFP half-day / 3,500 CFP full-day), surfboards (5,000 CFP/day), and masks & snorkels (1,500 CFP/day) are available to rent on-site. Local cash only for rentals.",
  },
  {
    id: "payments-booking",
    category: "Payments & Booking",
    question: "What is the booking deposit and cancellation policy?",
    answer:
      "One night is paid upon booking by credit card (VISA or Mastercard) to guarantee your reservation, with the balance paid upon arrival. Cancellations or modifications up to 21 days before arrival incur 100% of the first night; late cancellations or no-shows are charged the full reservation.",
  },
];
