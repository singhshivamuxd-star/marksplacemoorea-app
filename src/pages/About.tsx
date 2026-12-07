import { Link } from "react-router-dom";
import { SectionHeader } from "../components/SectionHeader";

const GROUNDS_IMAGES = [
  {
    src: "https://marksplacemoorea.com/image_gallery/fare_ie/image1.jpg",
    alt: "Lush tropical grounds at Mark's Place Moorea",
  },
  {
    src: "https://marksplacemoorea.com/image_gallery/fare_ie/image2.jpg",
    alt: "Shaded garden trees and outdoor spaces",
  },
  {
    src: "https://marksplacemoorea.com/image_gallery/fare_ie/image3.jpg",
    alt: "Exotic outdoor shower in the tropical bush",
  },
  {
    src: "https://marksplacemoorea.com/images/front_gate.jpg",
    alt: "Entrance to Mark's Place Moorea",
  },
];

export function About() {
  return (
    <div className="pb-24">
      <section className="relative py-16 px-4 bg-[#173F35] text-[#F7F3E9] text-center overflow-hidden">
        <img
          src="https://marksplacemoorea.com/images/home_image6.jpg"
          alt="Tropical flowers at Mark's Place Moorea"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#D9E8E2] font-semibold">
            Our Story
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium mt-2">
            Welcome to Mark&apos;s Place.
          </h1>
          <p className="text-sm text-[#D9E8E2] mt-3">
            Long-standing Polynesian hospitality on the quiet South-West coast
            of Moorea.
          </p>
        </div>
      </section>

      <section className="px-4 py-8 max-w-3xl mx-auto space-y-4">
        <SectionHeader
          eyebrow="History & Philosophy"
          title="Comfortable Independent Bungalows"
        />
        <p className="text-sm sm:text-base text-[#242A26]/85 leading-relaxed">
          We have long-standing experience accommodating and attending to the
          needs of our guests. We continue to build and care for the property
          while keeping in mind the requirements of both travelling individuals
          and families seeking quality bungalow accommodation at competitive
          prices.
        </p>
        <p className="text-sm sm:text-base text-[#242A26]/85 leading-relaxed">
          Set on spacious tropical land 200 metres back from the coastal road in
          Haapiti, our grounds feature lush gardens, shaded trees, and exotic
          outdoor showers secreted away in the tropical bush.
        </p>
      </section>

      <section className="px-4 py-4 max-w-3xl mx-auto">
        <SectionHeader
          eyebrow="The Grounds"
          title="Lush Tropical Surroundings"
        />
        <div className="grid grid-cols-2 gap-3">
          {GROUNDS_IMAGES.map((img) => (
            <div
              key={img.src}
              className="aspect-square rounded-2xl overflow-hidden bg-[#E9DFC9]"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pt-8 max-w-3xl mx-auto">
        <div className="bg-[#173F35] rounded-3xl p-6 text-center text-[#F7F3E9]">
          <h2 className="font-serif text-2xl font-medium">
            Ready to Experience Moorea?
          </h2>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center mt-4 px-6 py-3 rounded-full bg-[#D89B78] text-[#173F35] text-sm font-semibold"
          >
            Book Your Stay
          </Link>
        </div>
      </section>
    </div>
  );
}
