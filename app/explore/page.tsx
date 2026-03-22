import Link from "next/link";
import { ArrowLeft, TrendingUp } from "lucide-react";

const TRENDING_SEARCHES = [
  "Kawaii plushies",
  "Dark academia",
  "Korean skincare",
  "Cottagecore candles",
  "Anime merch",
  "Coquette bows",
  "Japanese stationery",
  "Pressed flowers",
  "Y2K accessories",
];

const CATEGORIES = [
  { id: "art", label: "Art & Prints", emoji: "🎨", bg: "#FEF0E8", count: 48 },
  { id: "kawaii", label: "Kawaii", emoji: "🌸", bg: "#FDF0ED", count: 124 },
  { id: "korean", label: "Korean", emoji: "🇰🇷", bg: "#EEF4FB", count: 86 },
  { id: "japanese", label: "Japanese", emoji: "🇯🇵", bg: "#FEF8F0", count: 73 },
  { id: "coquette", label: "Coquette", emoji: "🎀", bg: "#FBE8F2", count: 59 },
  {
    id: "academia",
    label: "Dark Academia",
    emoji: "📚",
    bg: "#F5F0E8",
    count: 42,
  },
  {
    id: "cottage",
    label: "Cottagecore",
    emoji: "🕯️",
    bg: "#FFF4EE",
    count: 91,
  },
  { id: "coastal", label: "Coastal", emoji: "🌊", bg: "#E8F4FB", count: 37 },
];

export default function ExplorePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #F3F4F6",
          padding: "0 20px",
          height: "56px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "#F3F4F6",
            color: "#2B4C6D",
            textDecoration: "none",
          }}
        >
          <ArrowLeft size={18} />
        </Link>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
          }}
        >
          Explore
        </span>
      </div>

      <div
        style={{ maxWidth: "960px", margin: "0 auto", padding: "24px 20px" }}
      >
        {/* Trending searches */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              marginBottom: "14px",
            }}
          >
            <TrendingUp size={16} color="#EB8861" />
            <h2 style={{ fontSize: "15px", fontWeight: 600, color: "#2B4C6D" }}>
              Trending searches
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {TRENDING_SEARCHES.map((s) => (
              <button
                key={s}
                style={{
                  padding: "8px 16px",
                  borderRadius: "22px",
                  border: "1px solid #E5E7EB",
                  background: "#fff",
                  color: "#2B4C6D",
                  fontSize: "13px",
                  cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h2
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#2B4C6D",
              marginBottom: "14px",
            }}
          >
            Browse by category
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "12px",
            }}
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/?category=${cat.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: cat.bg,
                    borderRadius: "16px",
                    padding: "20px 16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    cursor: "pointer",
                    border: "0.5px solid rgba(43,76,109,0.06)",
                    transition: "transform 0.2s",
                  }}
                >
                  <span style={{ fontSize: "32px" }}>{cat.emoji}</span>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#2B4C6D",
                    }}
                  >
                    {cat.label}
                  </div>
                  <div style={{ fontSize: "11px", color: "#7A8FA3" }}>
                    {cat.count} items
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
