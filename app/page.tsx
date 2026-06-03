"use client";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import MasonryGrid from "@/components/feed/MasonryGrid";

export default function HomePage() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [activeVibes, setActiveVibes] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [conditionFilter, setConditionFilter] = useState("");

  return (
    <main style={{ minHeight: "100vh", background: "#F9FAFB" }}>
      <Navbar />

      {/* Search bar */}
      <div style={{ padding: "12px 16px 4px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#fff",
            borderRadius: "24px",
            padding: "0 16px",
            height: "44px",
            border: "1.5px solid rgba(43,76,109,0.12)",
            boxShadow: "0 1px 4px rgba(43,76,109,0.06)",
          }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7A8FA3"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items, stores, aesthetics…"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: "14px",
              color: "#1A2E3F",
              width: "100%",
              fontFamily: "DM Sans, sans-serif",
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#7A8FA3",
                fontSize: "18px",
                padding: "0",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Section header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 20px 10px",
        }}
      >
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
            margin: 0,
          }}
        >
          Trending right now
        </h2>

        {/* Filter button */}
        <button
          onClick={() => setFilterOpen(true)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 16px",
            borderRadius: "22px",
            border: "1.5px solid rgba(43,76,109,0.15)",
            background: "#fff",
            color: "#2B4C6D",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
            fontFamily: "DM Sans, sans-serif",
            boxShadow: "0 1px 4px rgba(43,76,109,0.07)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2B4C6D"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M3 6h18M7 12h10M11 18h2" />
          </svg>
          Filter
        </button>
      </div>
      <MasonryGrid
        searchQuery={searchQuery}
        filterCategory={activeCategory}
        filterVibes={activeVibes}
        filterPriceMin={priceMin ? Number(priceMin) : undefined}
        filterPriceMax={priceMax ? Number(priceMax) : undefined}
        filterCondition={conditionFilter}
      />

      {/* Filter Panel */}
      {filterOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 400,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Backdrop */}
          <div
            onClick={() => setFilterOpen(false)}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(28,45,62,0.45)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* Sheet */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "#fff",
              borderRadius: "24px 24px 0 0",
              padding: "20px 20px 40px",
              maxHeight: "80vh",
              overflowY: "auto",
              animation: "slideUp 0.28s ease",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "4px",
                borderRadius: "2px",
                background: "rgba(43,76,109,0.15)",
                margin: "0 auto 20px",
              }}
            />

            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "22px",
                color: "#2B4C6D",
                marginBottom: "18px",
              }}
            >
              Filter items
            </h3>

            {/* Category */}
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Category
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {[
                  { id: "fashion", label: "👗 Fashion" },
                  { id: "accessories", label: "👜 Accessories" },
                  { id: "skincare", label: "🌸 Skincare" },
                  { id: "home", label: "🏠 Home & Decor" },
                  { id: "stationery", label: "📚 Stationery" },
                  { id: "kfashion", label: "🇰🇷 K-Fashion" },
                  { id: "trending", label: "✨ Trending" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() =>
                      setActiveCategory((prev) =>
                        prev === cat.id ? "" : cat.id,
                      )
                    }
                    style={{
                      padding: "7px 14px",
                      borderRadius: "22px",
                      fontSize: "12px",
                      fontWeight: 500,
                      border: "1.5px solid",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                      borderColor:
                        activeCategory === cat.id
                          ? "#2B4C6D"
                          : "rgba(43,76,109,0.15)",
                      background:
                        activeCategory === cat.id ? "#2B4C6D" : "#F9FAFB",
                      color: activeCategory === cat.id ? "#fff" : "#2B4C6D",
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Vibe */}
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Aesthetic / Vibe
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {[
                  "🌸 Kawaii",
                  "🎀 Coquette",
                  "📚 Academia",
                  "🕯️ Cottagecore",
                  "🇰🇷 Korean",
                  "🎨 Art",
                  "🌊 Coastal",
                  "🫧 Y2K",
                ].map((v) => (
                  <button
                    key={v}
                    onClick={() =>
                      setActiveVibes((prev) =>
                        prev.includes(v)
                          ? prev.filter((x) => x !== v)
                          : [...prev, v],
                      )
                    }
                    style={{
                      padding: "7px 14px",
                      borderRadius: "22px",
                      fontSize: "12px",
                      fontWeight: 500,
                      border: "1.5px solid",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                      borderColor: activeVibes.includes(v)
                        ? "#2B4C6D"
                        : "rgba(43,76,109,0.15)",
                      background: activeVibes.includes(v)
                        ? "#2B4C6D"
                        : "#F9FAFB",
                      color: activeVibes.includes(v) ? "#fff" : "#2B4C6D",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Price range (₹)
              </p>
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <input
                  id="priceMin"
                  name="priceMin"
                  placeholder="Min"
                  type="number"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    borderRadius: "8px",
                    border: "1.5px solid rgba(43,76,109,0.15)",
                    fontSize: "13px",
                    fontFamily: "DM Sans, sans-serif",
                    outline: "none",
                  }}
                />
                <span style={{ color: "#7A8FA3" }}>—</span>
                <input
                  id="priceMax"
                  name="priceMax"
                  placeholder="Max"
                  type="number"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    borderRadius: "8px",
                    border: "1.5px solid rgba(43,76,109,0.15)",
                    fontSize: "13px",
                    fontFamily: "DM Sans, sans-serif",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            {/* Condition */}
            <div style={{ marginBottom: "20px" }}>
              <p
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Condition
              </p>
              <div style={{ display: "flex", gap: "7px" }}>
                {[
                  { id: "individual", label: "✓ Pre-owned" },
                  { id: "business", label: "✨ New" },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() =>
                      setConditionFilter((prev) => (prev === c.id ? "" : c.id))
                    }
                    style={{
                      padding: "7px 14px",
                      borderRadius: "22px",
                      fontSize: "12px",
                      fontWeight: 500,
                      border: "1.5px solid",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                      borderColor:
                        conditionFilter === c.id
                          ? "#2B4C6D"
                          : "rgba(43,76,109,0.15)",
                      background:
                        conditionFilter === c.id ? "#2B4C6D" : "#F9FAFB",
                      color: conditionFilter === c.id ? "#fff" : "#2B4C6D",
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px", marginTop: "22px" }}>
              <button
                onClick={() => {
                  setActiveCategory("");
                  setActiveVibes([]);
                  setPriceMin("");
                  setPriceMax("");
                  setConditionFilter("");
                  setFilterOpen(false);
                }}
                style={{
                  padding: "12px 20px",
                  borderRadius: "8px",
                  border: "1.5px solid rgba(43,76,109,0.15)",
                  fontSize: "13px",
                  fontWeight: 500,
                  color: "#2B4C6D",
                  background: "#fff",
                  cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Clear all
              </button>
              <button
                onClick={() => setFilterOpen(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "8px",
                  background: "#4173B0",
                  color: "#fff",
                  fontSize: "14px",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Show results →
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}

function FilterSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p
        style={{
          fontSize: "11px",
          fontWeight: 600,
          color: "#7A8FA3",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          marginBottom: "10px",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        {label}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
        {children}
      </div>
    </div>
  );
}

function Chip({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      style={{
        padding: "7px 14px",
        borderRadius: "22px",
        fontSize: "12px",
        fontWeight: 500,
        border: "1.5px solid",
        borderColor: on ? "#2B4C6D" : "rgba(43,76,109,0.15)",
        background: on ? "#2B4C6D" : "#F9FAFB",
        color: on ? "#fff" : "#2B4C6D",
        cursor: "pointer",
        fontFamily: "DM Sans, sans-serif",
        transition: "all 0.15s",
      }}
    >
      {label}
    </button>
  );
}
