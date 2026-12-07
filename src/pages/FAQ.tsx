import { useState } from "react";
import { Search } from "lucide-react";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FAQCategory,
} from "../data/faq";
import { FAQAccordion } from "../components/FAQAccordion";

export function FAQ() {
  const [category, setCategory] = useState<FAQCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const matchesQuery =
      item.question.toLowerCase().includes(query.toLowerCase()) ||
      item.answer.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-[#F8F9FB] min-h-full px-4 pt-4 pb-8">
      <div className="mb-4">
        <h1 className="font-serif text-xl font-semibold text-[#173F35]">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Answers about getting here, bungalows, facilities, and booking.
        </p>
      </div>

      <div className="space-y-3 mb-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#173F35] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-gray-200 text-xs text-[#141824] focus:outline-none focus:border-[#173F35]"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {FAQ_CATEGORIES.map((cat) => (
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
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
          <p className="text-xs text-gray-500">
            No questions match your search.
          </p>
        </div>
      ) : (
        <FAQAccordion items={filtered} />
      )}
    </div>
  );
}
