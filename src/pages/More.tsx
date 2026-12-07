import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  X,
  ShieldCheck,
  Globe,
  Check,
  Info,
  Map,
  HelpCircle,
  Phone,
  FileText,
  ChevronRight,
} from "lucide-react";
import { PROPERTY_INFO } from "../data/accommodation";

const MENU_LINKS = [
  { to: "/trip", icon: FileText, title: "Trip & Reservation Details" },
  { to: "/about", icon: Info, title: "About Mark's Place" },
  { to: "/island-guide", icon: Map, title: "Island Guide" },
  { to: "/faq", icon: HelpCircle, title: "FAQ" },
  { to: "/contact", icon: Phone, title: "Contact" },
];

export function More() {
  const navigate = useNavigate();
  const [showConditions, setShowConditions] = useState(false);

  return (
    <div className="bg-white min-h-full px-4 pt-3 pb-8 space-y-6">
      {/* Top Close Button */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close profile"
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#141824] hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Elevated Host Profile Card */}
      <div className="bg-white rounded-3xl p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center justify-between gap-4">
        <div className="flex flex-col items-center text-center flex-1">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-[#173F35] text-white flex items-center justify-center font-serif text-3xl font-semibold">
              M
            </div>
            <div className="w-7 h-7 rounded-full bg-[#173F35] border-2 border-white flex items-center justify-center absolute -bottom-1 -right-1">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <h1 className="text-xl font-bold text-[#141824] mt-3">Mark</h1>
          <p className="text-xs text-gray-500 font-medium">
            Host · Mark&apos;s Place
          </p>
        </div>

        <div className="w-28 divide-y divide-gray-200 text-left">
          <div className="pb-2">
            <p className="text-base font-bold text-[#141824]">7</p>
            <p className="text-[10px] text-gray-500">Bungalows</p>
          </div>
          <div className="py-2">
            <p className="text-base font-bold text-[#141824]">Haapiti</p>
            <p className="text-[10px] text-gray-500">Moorea</p>
          </div>
          <div className="pt-2">
            <p className="text-base font-bold text-[#141824]">PK 23.5</p>
            <p className="text-[10px] text-gray-500">South-West</p>
          </div>
        </div>
      </div>

      {/* Location Row */}
      <div className="flex items-center gap-3 text-sm text-[#141824] px-1">
        <Globe className="w-5 h-5 text-[#173F35] shrink-0" />
        <span>Lives in Haapiti, Moorea, French Polynesia</span>
      </div>

      <hr className="border-gray-100" />

      {/* Confirmed Information */}
      <div className="space-y-3 px-1">
        <h2 className="text-base font-semibold text-[#141824]">
          Mark&apos;s confirmed information
        </h2>
        <div className="space-y-2.5 text-sm text-[#141824]">
          {[
            "Identity",
            `Email: ${PROPERTY_INFO.email}`,
            `Phone: ${PROPERTY_INFO.phoneMobile}`,
            "WhatsApp",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <Check className="w-4 h-4 text-[#173F35] shrink-0" />
              <span className="text-xs sm:text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Guest Resources */}
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-[#141824] px-1 mb-2">
          Guest resources
        </h2>
        <div className="rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
          {MENU_LINKS.map(({ to, icon: Icon, title }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between p-3.5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-[#173F35]" />
                <span className="text-xs font-medium text-[#141824]">
                  {title}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setShowConditions(true)}
            className="w-full flex items-center justify-between p-3.5 hover:bg-gray-50 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-[#173F35]" />
              <span className="text-xs font-medium text-[#141824]">
                Booking Conditions
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {showConditions && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-black/50 flex items-end justify-center"
          onClick={() => setShowConditions(false)}
        >
          <div
            className="bg-white w-full rounded-t-3xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#141824]">
                Booking Conditions
              </h3>
              <button
                type="button"
                onClick={() => setShowConditions(false)}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-[#141824]" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-gray-600 leading-relaxed">
              <div>
                <p className="font-semibold text-[#173F35] uppercase tracking-wider mb-1">
                  Deposit
                </p>
                <p>{PROPERTY_INFO.bookingConditions.deposit}</p>
              </div>
              <div>
                <p className="font-semibold text-[#173F35] uppercase tracking-wider mb-1">
                  Cancellation Policy
                </p>
                <p>{PROPERTY_INFO.bookingConditions.cancellation}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
