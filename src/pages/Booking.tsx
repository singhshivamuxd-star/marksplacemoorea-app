import { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  CreditCard,
  CheckCircle2,
  Info,
  Clock,
} from "lucide-react";
import { BUNGALOWS, PROPERTY_INFO } from "../data/accommodation";

export function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [editingDates, setEditingDates] = useState(false);
  const [editingGuests, setEditingGuests] = useState(false);
  const [editingPayment, setEditingPayment] = useState(false);

  const initialBungalow = searchParams.get("bungalow") || BUNGALOWS[0].name;
  const selectedBungalow =
    BUNGALOWS.find((b) => b.name === initialBungalow) || BUNGALOWS[0];

  const [form, setForm] = useState({
    bungalow: selectedBungalow.name,
    checkIn: searchParams.get("checkIn") || "2026-12-15",
    checkOut: searchParams.get("checkOut") || "2026-12-18",
    adults: searchParams.get("adults") || "2",
    children: searchParams.get("children") || "0",
    cardName: "",
    cardNumber: "•••• 4242",
    cardExpiry: "12/28",
    cardCvv: "",
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const update = (field: keyof typeof form, value: string) => {
    setError("");
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.checkIn || !form.checkOut || form.checkOut <= form.checkIn) {
      setError("Please select valid check-in and check-out dates.");
      return;
    }
    if (!form.fullName.trim() || !form.email.trim()) {
      setError("Please enter your full name and email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white min-h-full px-4 py-8">
        <div className="rounded-3xl p-6 text-center space-y-4 border border-gray-100 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#173F35]/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#173F35]" />
          </div>
          <h1 className="font-serif text-xl font-semibold text-[#173F35]">
            Request Sent (Demo)
          </h1>
          <p className="text-xs text-gray-600 leading-relaxed">
            Thank you, <strong>{form.fullName}</strong>. Your request for{" "}
            <strong>{form.bungalow}</strong> ({form.checkIn} → {form.checkOut})
            has been prepared.
          </p>
          <div className="bg-[#F8F9FB] rounded-2xl p-3.5 text-left text-[11px] text-gray-600 flex gap-2">
            <Info className="w-4 h-4 text-[#173F35] shrink-0 mt-0.5" />
            <p>
              <strong>Frontend Demonstration:</strong> No real payment was
              charged and no booking was sent to a server.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Link
              to="/trip"
              className="py-3 rounded-xl border border-gray-200 text-xs font-semibold text-[#141824]"
            >
              View Trip Details
            </Link>
            <Link
              to="/"
              className="py-3 rounded-xl bg-[#173F35] text-white text-xs font-semibold"
            >
              Done
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-full pb-8">
      {/* Top Bar */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#141824] hover:bg-gray-100"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-semibold text-[#141824]">
          Request to book
        </h1>
        <div className="w-8" />
      </div>

      <form onSubmit={handleSubmit} className="divide-y divide-gray-100">
        {/* Bungalow Summary */}
        <div className="p-4 flex gap-3 items-center">
          <img
            src={selectedBungalow.coverImage}
            alt={selectedBungalow.name}
            className="w-20 h-20 rounded-xl object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[11px] text-gray-400">Entire bungalow</p>
            <h2 className="text-sm font-semibold text-[#141824] truncate">
              {form.bungalow}
            </h2>
            <p className="text-[11px] text-gray-500 mt-0.5">
              {selectedBungalow.capacity} · Haapiti, Moorea
            </p>
          </div>
        </div>

        {/* Your Trip */}
        <div className="p-4 space-y-3.5">
          <h2 className="text-base font-semibold text-[#141824]">Your trip</h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#141824]">Dates</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {form.checkIn} → {form.checkOut}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingDates((v) => !v)}
              className="text-xs font-semibold text-[#173F35] underline"
            >
              {editingDates ? "Done" : "Edit"}
            </button>
          </div>

          {editingDates && (
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={form.checkIn}
                onChange={(e) => update("checkIn", e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              />
              <input
                type="date"
                value={form.checkOut}
                onChange={(e) => update("checkOut", e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#141824]">Guests</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {Number(form.adults) + Number(form.children)} guests (
                {form.adults} adults, {form.children} children)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingGuests((v) => !v)}
              className="text-xs font-semibold text-[#173F35] underline"
            >
              {editingGuests ? "Done" : "Edit"}
            </button>
          </div>

          {editingGuests && (
            <div className="grid grid-cols-2 gap-2">
              <select
                value={form.adults}
                onChange={(e) => update("adults", e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} Adults
                  </option>
                ))}
              </select>
              <select
                value={form.children}
                onChange={(e) => update("children", e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} Children
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Pay With */}
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#141824]">Pay with</h2>
            <button
              type="button"
              onClick={() => setEditingPayment((v) => !v)}
              className="text-xs font-semibold text-[#173F35] underline"
            >
              {editingPayment ? "Done" : "Edit"}
            </button>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-600">
            <CreditCard className="w-4 h-4 text-[#173F35]" />
            <span>Card (Demo) · {form.cardNumber}</span>
          </div>

          {editingPayment && (
            <div className="space-y-2 pt-1">
              <input
                type="text"
                placeholder="Cardholder Name"
                value={form.cardName}
                onChange={(e) => update("cardName", e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              />
              <input
                type="text"
                placeholder="Card Number"
                value={form.cardNumber}
                onChange={(e) => update("cardNumber", e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={form.cardExpiry}
                  onChange={(e) => update("cardExpiry", e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={form.cardCvv}
                  onChange={(e) => update("cardCvv", e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {/* Message the Host & Guest Info */}
        <div className="p-4 space-y-3">
          <h2 className="text-base font-semibold text-[#141824]">
            Message the host
          </h2>
          <p className="text-xs text-gray-500">
            Share why you&apos;re travelling, who&apos;s coming with you, and
            your contact details.
          </p>

          <div className="flex items-center gap-3 py-1">
            <div className="w-10 h-10 rounded-full bg-[#173F35] text-white flex items-center justify-center font-serif font-semibold">
              M
            </div>
            <div>
              <p className="text-xs font-semibold text-[#141824]">Mark</p>
              <p className="text-[11px] text-gray-400">
                Host · Mark&apos;s Place Moorea
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              placeholder="Your Full Name *"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
            />
            <input
              type="email"
              placeholder="Your Email *"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
            />
            <textarea
              rows={3}
              placeholder="Hi Mark! I'll be visiting Moorea..."
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8F9FB] border border-gray-200 text-xs"
            />
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="p-4 space-y-2.5">
          <h2 className="text-base font-semibold text-[#141824]">
            Cancellation policy
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            {PROPERTY_INFO.bookingConditions.cancellation}
          </p>
          <div className="flex items-start gap-2.5 pt-2 text-[11px] text-gray-500">
            <Clock className="w-4 h-4 text-[#173F35] shrink-0 mt-0.5" />
            <p>
              Frontend demonstration only: submitting will not transmit a real
              booking or charge your card.
            </p>
          </div>
        </div>

        {/* Submit */}
        <div className="p-4 space-y-3">
          {error && (
            <p className="text-xs font-medium text-red-700 bg-red-50 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#173F35] text-white text-sm font-semibold shadow-sm active:scale-[0.99] transition-transform"
          >
            Request to book
          </button>
        </div>
      </form>
    </div>
  );
}
