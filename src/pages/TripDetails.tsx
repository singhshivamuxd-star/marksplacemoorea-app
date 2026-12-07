import { Link, useNavigate } from "react-router-dom";
import {
  X,
  MessageSquare,
  Home,
  Clock,
  Users,
  CigaretteOff,
  Trees,
  HelpCircle,
  Phone,
  ChevronRight,
  Receipt,
} from "lucide-react";
import { BUNGALOWS, PROPERTY_INFO } from "../data/accommodation";

export function TripDetails() {
  const navigate = useNavigate();
  const bungalow = BUNGALOWS[0];

  return (
    <div className="bg-white min-h-full pb-8">
      {/* Top Close Button */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Close"
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#141824] hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Header + Bungalow Photo */}
      <div className="px-4 space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-[#173F35]">
          Your stay at Mark&apos;s Place
        </h1>

        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100">
          <img
            src={bungalow.coverImage}
            alt={bungalow.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Check-in / Checkout */}
        <div className="grid grid-cols-2 gap-4 py-3 border-b border-gray-100">
          <div>
            <p className="text-xs font-semibold text-[#141824]">Check-in</p>
            <p className="text-xs text-gray-500 mt-0.5">Flexible / 14:00</p>
          </div>
          <div className="border-l border-gray-100 pl-4">
            <p className="text-xs font-semibold text-[#141824]">Checkout</p>
            <p className="text-xs text-gray-500 mt-0.5">Before 11:00</p>
          </div>
        </div>

        {/* Host & Place Rows */}
        <div className="space-y-3 pb-4 border-b border-gray-100">
          <Link
            to="/contact"
            className="flex items-center gap-3 text-left"
          >
            <MessageSquare className="w-5 h-5 text-[#173F35] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#141824]">
                Message your Host
              </p>
              <p className="text-[11px] text-gray-500">Mark · Haapiti, Moorea</p>
            </div>
          </Link>

          <Link
            to={`/stay/${bungalow.slug}`}
            className="flex items-center gap-3 text-left"
          >
            <Home className="w-5 h-5 text-[#173F35] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#141824]">Your place</p>
              <p className="text-[11px] text-gray-500">
                {bungalow.name} · {bungalow.bedrooms}
              </p>
            </div>
          </Link>
        </div>

        {/* Reservation Details */}
        <div className="space-y-3 pb-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-[#141824]">
            Reservation details
          </h2>
          <div>
            <p className="text-xs font-semibold text-[#141824]">Who&apos;s coming</p>
            <p className="text-xs text-gray-500 mt-0.5">2 guests</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#141824]">
              Confirmation code (Demo)
            </p>
            <p className="text-xs text-gray-500 mt-0.5 font-mono">
              MPM-MOOREA-DEMO
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#141824]">
              Cancellation policy
            </p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              {PROPERTY_INFO.bookingConditions.cancellation}
            </p>
          </div>
        </div>

        {/* Payment Info */}
        <div className="space-y-3 pb-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-[#141824]">
            Payment info
          </h2>
          <div>
            <p className="text-xs font-semibold text-[#141824]">Deposit</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              {PROPERTY_INFO.bookingConditions.deposit}
            </p>
          </div>
          <Link
            to="/booking"
            className="flex items-center justify-between py-2 text-xs font-medium text-[#141824]"
          >
            <span className="flex items-center gap-2.5">
              <Receipt className="w-4 h-4 text-[#173F35]" />
              Proceed to Checkout (Demo)
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>
        </div>

        {/* House Rules */}
        <div className="space-y-3 pb-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-[#141824]">House rules</h2>
          <p className="text-xs text-gray-500">
            You&apos;ll be staying in a peaceful tropical garden property, so
            please treat it with care and respect.
          </p>
          <div className="space-y-2.5 pt-1 text-xs text-[#141824]">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#173F35] shrink-0" />
              <span>Check-in after 14:00 · Checkout before 11:00</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-[#173F35] shrink-0" />
              <span>Respect bungalow guest capacity</span>
            </div>
            <div className="flex items-center gap-3">
              <Trees className="w-4 h-4 text-[#173F35] shrink-0" />
              <span>Enjoy the lush gardens &amp; outdoor showers</span>
            </div>
            <div className="flex items-center gap-3">
              <CigaretteOff className="w-4 h-4 text-[#173F35] shrink-0" />
              <span>No smoking inside bungalows</span>
            </div>
          </div>
        </div>

        {/* Get Support Anytime */}
        <div className="space-y-2.5">
          <h2 className="text-base font-semibold text-[#141824]">
            Get support anytime
          </h2>
          <Link
            to="/contact"
            className="flex items-center justify-between py-2 text-xs font-medium text-[#141824]"
          >
            <span className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#173F35]" />
              Contact Mark
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>
          <Link
            to="/faq"
            className="flex items-center justify-between py-2 text-xs font-medium text-[#141824]"
          >
            <span className="flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 text-[#173F35]" />
              Visit the FAQ
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </Link>
        </div>
      </div>
    </div>
  );
}
