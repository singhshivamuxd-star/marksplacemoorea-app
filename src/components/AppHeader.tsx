import { ChevronLeft, MapPin } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  transparent?: boolean;
}

export function AppHeader({
  title,
  showBack = false,
  transparent = false,
}: AppHeaderProps) {
  const navigate = useNavigate();

  return (
    <header
      className={`sticky top-0 z-40 pt-safe transition-colors ${
        transparent
          ? "bg-transparent text-[#F7F3E9]"
          : "bg-[#F7F3E9]/95 backdrop-blur-md border-b border-[#E9DFC9] text-[#173F35]"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {showBack ? (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center active:scale-95 transition-transform hover:bg-[#173F35]/10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        ) : (
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-lg font-semibold leading-none tracking-tight">
              Mark&apos;s Place
            </span>
            <span
              className={`text-[10px] flex items-center gap-1 mt-0.5 font-medium ${
                transparent ? "text-[#F7F3E9]/85" : "text-[#78A99A]"
              }`}
            >
              <MapPin className="w-2.5 h-2.5" />
              Moorea, French Polynesia
            </span>
          </Link>
        )}

        {title && (
          <h1 className="font-serif text-base font-semibold truncate text-center flex-1">
            {title}
          </h1>
        )}

        <Link
          to="/booking"
          className="px-3.5 py-2 rounded-full bg-[#D89B78] text-[#173F35] text-xs font-semibold tracking-wide shadow-sm active:scale-95 transition-transform shrink-0"
        >
          Book Stay
        </Link>
      </div>
    </header>
  );
}
