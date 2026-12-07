import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageLightboxProps {
  images: { src: string; alt: string }[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        onChangeIndex((currentIndex + 1) % images.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, images.length, onClose, onChangeIndex]);

  if (currentIndex === null || !images[currentIndex]) return null;

  const current = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4 pt-safe pb-safe"
    >
      <div className="flex items-center justify-between text-[#F7F3E9]">
        <span className="text-xs font-medium tracking-wider bg-white/10 px-3 py-1.5 rounded-full">
          {currentIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <img
          src={current.src}
          alt={current.alt}
          className="max-h-full max-w-full object-contain rounded-lg select-none"
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            onChangeIndex((currentIndex - 1 + images.length) % images.length)
          }
          aria-label="Previous image"
          className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <p className="text-xs text-[#F7F3E9]/80 text-center line-clamp-2 flex-1">
          {current.alt}
        </p>

        <button
          type="button"
          onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
          aria-label="Next image"
          className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
