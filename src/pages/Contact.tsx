import { useState } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { PROPERTY_INFO } from "../data/accommodation";
import { SectionHeader } from "../components/SectionHeader";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <div className="px-4 py-6 pb-24 max-w-3xl mx-auto space-y-6">
      <SectionHeader
        eyebrow="Get In Touch"
        title="Contact Mark's Place"
        subtitle="Reach out directly by phone, WhatsApp, email, or send a message below."
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={`tel:${PROPERTY_INFO.phoneMobile.replace(/\s+/g, "")}`}
          className="bg-white/85 border border-[#E9DFC9] rounded-2xl p-4 flex items-center gap-3 active:scale-[0.99] transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-[#173F35]/10 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-[#173F35]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#78A99A] font-semibold">
              Call
            </p>
            <p className="text-sm font-semibold text-[#173F35]">
              {PROPERTY_INFO.phoneMobile}
            </p>
          </div>
        </a>

        <a
          href={`https://wa.me/${PROPERTY_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white/85 border border-[#E9DFC9] rounded-2xl p-4 flex items-center gap-3 active:scale-[0.99] transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-[#173F35]/10 flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5 text-[#173F35]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#78A99A] font-semibold">
              WhatsApp
            </p>
            <p className="text-sm font-semibold text-[#173F35]">
              Chat with Mark
            </p>
          </div>
        </a>

        <a
          href={`mailto:${PROPERTY_INFO.email}`}
          className="bg-white/85 border border-[#E9DFC9] rounded-2xl p-4 flex items-center gap-3 active:scale-[0.99] transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-[#173F35]/10 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-[#173F35]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-[#78A99A] font-semibold">
              Email
            </p>
            <p className="text-sm font-semibold text-[#173F35] truncate">
              {PROPERTY_INFO.email}
            </p>
          </div>
        </a>
      </div>

      {/* Contact Form */}
      {sent ? (
        <div className="bg-white/90 border border-[#E9DFC9] rounded-3xl p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#173F35] mx-auto" />
          <h3 className="font-serif text-xl font-medium text-[#173F35]">
            Message Prepared (Demo)
          </h3>
          <p className="text-xs text-[#242A26]/75">
            This is a frontend-only demonstration. No message was transmitted.
          </p>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setForm({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
              });
            }}
            className="px-5 py-2.5 rounded-full bg-[#173F35] text-[#F7F3E9] text-xs font-semibold"
          >
            Send Another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white/85 border border-[#E9DFC9] rounded-3xl p-5 space-y-3.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="text"
              placeholder="Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9DFC9] text-sm"
            />
            <input
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9DFC9] text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9DFC9] text-sm"
            />
            <input
              type="text"
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9DFC9] text-sm"
            />
          </div>
          <textarea
            rows={4}
            placeholder="Message *"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9DFC9] text-sm"
          />
          {error && (
            <p className="text-xs font-medium text-red-700 bg-red-50 px-3 py-2 rounded-xl">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#173F35] text-[#F7F3E9] text-sm font-semibold"
          >
            Send Message
          </button>
        </form>
      )}

      {/* Location */}
      <div className="bg-white/85 border border-[#E9DFC9] rounded-2xl p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-5 h-5 text-[#D89B78] shrink-0" />
          <div>
            <p className="text-xs font-semibold text-[#173F35]">
              {PROPERTY_INFO.location}
            </p>
            <p className="text-[11px] text-[#242A26]/70">
              Landline: {PROPERTY_INFO.phoneLandline}
            </p>
          </div>
        </div>
        <a
          href={PROPERTY_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-[#173F35] text-[#F7F3E9] text-xs font-semibold shrink-0"
        >
          Directions
        </a>
      </div>
    </div>
  );
}
