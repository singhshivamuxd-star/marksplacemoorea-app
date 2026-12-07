import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ChevronLeft, Share2, MapPin, ArrowLeft, Star, Search, ChevronDown, X, Award } from "lucide-react";
import { BUNGALOWS } from "../data/accommodation";
import { ImageLightbox } from "../components/ImageLightbox";

export function BungalowDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const bungalow = BUNGALOWS.find((b) => b.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reviewQuery, setReviewQuery] = useState("");
  const [sortBy, setSortBy] = useState<"Most recent" | "Highest rated" | "Lowest rated">("Most recent");
  const [sortOpen, setSortOpen] = useState(false);

  const REVIEWS = [
    {
      id: "r1",
      name: "Simon & Claire",
      location: "France",
      date: "2 weeks ago",
      rating: 5,
      quote: "Peaceful tropical garden setting, super clean bungalow, and paddling Mark's kayaks out to the Haapiti lagoon was unforgettable.",
    },
    {
      id: "r2",
      name: "Elena M.",
      location: "New Zealand",
      date: "1 month ago",
      rating: 5,
      quote: "Quiet South-West coast location with a bakery right next door. Mark's hospitality made our Moorea stay effortless.",
    },
    {
      id: "r3",
      name: "Lucas & Friends",
      location: "Australia",
      date: "2 months ago",
      rating: 5,
      quote: "Spacious deck for tropical evenings and everything we needed in the kitchen. Great value in Moorea.",
    },
  ];

  const filteredReviews = REVIEWS.filter(
    (r) =>
      r.name.toLowerCase().includes(reviewQuery.toLowerCase()) ||
      r.quote.toLowerCase().includes(reviewQuery.toLowerCase())
  ).sort((a, b) => {
    if (sortBy === "Highest rated") return b.rating - a.rating;
    if (sortBy === "Lowest rated") return a.rating - b.rating;
    return 0;
  });

  if (!bungalow) {
    return (
      <div className="px-4 py-16 text-center max-w-md mx-auto">
        <h1 className="text-xl font-semibold text-[#141824]">
          Bungalow Not Found
        </h1>
        <Link
          to="/stay"
          className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#141824] underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Stays
        </Link>
      </div>
    );
  }

  const allImages = [
    { src: bungalow.coverImage, alt: `${bungalow.name} cover view` },
    ...bungalow.gallery.map((src, i) => ({
      src,
      alt: `${bungalow.name} photo ${i + 1}`,
    })),
  ];

  const previewThumbs = allImages.slice(0, 4);
  const remainingCount = Math.max(0, allImages.length - 4);

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Top Full-Bleed Image */}
      <div className="relative bg-[#141824]">
        <Swiper spaceBetween={0} slidesPerView={1} className="aspect-[4/3] w-full">
          {allImages.map((img, idx) => (
            <SwiperSlide key={img.src}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full h-full block cursor-zoom-in"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Floating Top Actions */}
        <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#141824] shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: bungalow.name,
                  url: window.location.href,
                });
              }
            }}
            aria-label="Share"
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#141824] shadow-sm"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Overlapping White Sheet */}
      <div className="-mt-5 relative z-10 bg-white rounded-t-3xl px-4 pt-5 pb-4 flex-1 space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-[#141824]">
            {bungalow.name}
          </h1>
          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5 text-[#141824]" />
            Haapiti, Moorea · French Polynesia
          </p>
        </div>

        {/* 4-Thumbnail Photo Strip */}
        <div className="grid grid-cols-4 gap-2">
          {previewThumbs.map((img, idx) => {
            const isLast = idx === 3 && remainingCount > 0;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-square rounded-xl overflow-hidden bg-gray-100"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
                {isLast && (
                  <div className="absolute inset-0 bg-black/55 flex items-center justify-center text-white text-xs font-semibold">
                    +{remainingCount} more
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Property Details */}
        <div>
          <h2 className="text-xs font-semibold text-[#141824] mb-2">
            Property details
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 rounded-full bg-[#F8F9FB] border border-gray-100 text-[11px] font-medium text-[#141824]">
              {bungalow.capacity}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#F8F9FB] border border-gray-100 text-[11px] font-medium text-[#141824]">
              {bungalow.bedrooms}
            </span>
            {bungalow.facilities.slice(0, 4).map((fac) => (
              <span
                key={fac}
                className="px-3 py-1.5 rounded-full bg-[#F8F9FB] border border-gray-100 text-[11px] font-medium text-[#141824]"
              >
                {fac}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-xs text-gray-600 leading-relaxed">
            {bungalow.description}
          </p>
        </div>

        {/* Guest Favourite & Reviews */}
        <div className="pt-4 border-t border-gray-100 space-y-4">
          <div className="text-center py-2">
            <div className="inline-flex items-center gap-2 text-[#173F35]">
              <Award className="w-6 h-6" />
              <span className="text-4xl font-bold tracking-tight text-[#141824]">
                5.0
              </span>
              <Award className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-[#141824] mt-1">
              Guest favourite
            </p>
            <p className="text-[11px] text-gray-500 max-w-[240px] mx-auto mt-0.5">
              One of the most loved bungalows at Mark&apos;s Place based on
              ratings and reviews
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-gray-100 text-center py-2 border-y border-gray-100">
            <div className="px-2">
              <p className="text-[10px] font-medium text-gray-500">
                Overall rating
              </p>
              <p className="text-xs font-bold text-[#141824] mt-1">5.0 ★</p>
            </div>
            <div className="px-2">
              <p className="text-[10px] font-medium text-gray-500">
                Cleanliness
              </p>
              <p className="text-xs font-bold text-[#141824] mt-1">5.0</p>
            </div>
            <div className="px-2">
              <p className="text-[10px] font-medium text-gray-500">Accuracy</p>
              <p className="text-xs font-bold text-[#141824] mt-1">5.0</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#141824]">
              {filteredReviews.length} reviews
            </h2>
            <button
              type="button"
              onClick={() => setSortOpen(true)}
              className="px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-[#141824] flex items-center gap-1"
            >
              <span>{sortBy}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={reviewQuery}
              onChange={(e) => setReviewQuery(e.target.value)}
              placeholder="Search reviews"
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#F8F9FB] border border-gray-200 text-xs text-[#141824] focus:outline-none focus:border-[#173F35]"
            />
          </div>

          <div className="space-y-4 pt-1">
            {filteredReviews.map((rev) => (
              <div key={rev.id} className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#173F35] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                    {rev.name[0]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#141824]">
                      {rev.name}
                    </p>
                    <p className="text-[10px] text-gray-400">{rev.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                  <span className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-2.5 h-2.5 fill-[#173F35] text-[#173F35]"
                      />
                    ))}
                  </span>
                  <span>· {rev.date}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {rev.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Book Now Bar */}
      <div className="sticky bottom-0 z-30 bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#141824]">
            {bungalow.capacity}
          </p>
          <p className="text-[11px] text-gray-400">{bungalow.idealFor}</p>
        </div>
        <Link
          to={`/booking?bungalow=${encodeURIComponent(bungalow.name)}`}
          className="px-7 py-3 rounded-full bg-[#173F35] text-white text-xs font-semibold shadow-sm active:scale-95 transition-transform"
        >
          Book now
        </Link>
      </div>

      <ImageLightbox
        images={allImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      {/* Sort By Modal */}
      {sortOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSortOpen(false)}
        >
          <div
            className="bg-white w-full max-w-xs rounded-3xl p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSortOpen(false)}
                aria-label="Close"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#141824]"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-sm font-semibold text-[#141824]">Sort by</h3>
              <div className="w-7" />
            </div>

            <div className="space-y-2">
              {(["Most recent", "Highest rated", "Lowest rated"] as const).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSortBy(opt)}
                    className="w-full flex items-center justify-between py-2 text-xs font-medium text-[#141824]"
                  >
                    <span>{opt}</span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        sortBy === opt
                          ? "border-[#173F35] bg-[#173F35]"
                          : "border-gray-300"
                      }`}
                    >
                      {sortBy === opt && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </span>
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              onClick={() => setSortOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#173F35] text-white text-xs font-semibold"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
