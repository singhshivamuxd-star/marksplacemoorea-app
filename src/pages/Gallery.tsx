import { useState } from "react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "../data/gallery";
import { ImageLightbox } from "../components/ImageLightbox";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <div className="bg-[#F8F9FB] min-h-full px-4 pt-4 pb-8">
      <div className="mb-4">
        <h1 className="font-serif text-xl font-semibold text-[#173F35]">
          Property &amp; Island Gallery
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Authentic views of our bungalows, gardens, and Moorea.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
        {GALLERY_CATEGORIES.map((cat) => (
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

      {/* Masonry-style Grid */}
      <div className="columns-2 gap-2.5 space-y-2.5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="w-full block rounded-2xl overflow-hidden bg-gray-100 break-inside-avoid active:scale-[0.98] transition-transform shadow-xs"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </button>
        ))}
      </div>

      <ImageLightbox
        images={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
