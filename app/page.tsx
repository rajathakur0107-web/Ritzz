"use client";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import GiftBanner from "@/components/feed/GiftBanner";
import MasonryGrid from "@/components/feed/MasonryGrid";

export default function HomePage() {
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <main style={{ minHeight: "100vh", background: "#F9FAFB" }}>
      <Navbar />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <GiftBanner />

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

        <MasonryGrid />
      </div>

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
            {/* Handle */}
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

            {/* Aesthetic */}
            <FilterSection label="Aesthetic">
              {[
                "🌸 Kawaii",
                "🎀 Coquette",
                "📚 Academia",
                "🕯️ Cottagecore",
                "🇰🇷 Korean",
                "🇯🇵 Japanese",
                "🎨 Art",
                "🌊 Coastal",
                "🫧 Y2K",
              ].map((c) => (
                <Chip key={c} label={c} />
              ))}
            </FilterSection>

            {/* Price */}
            <FilterSection label="Price range (₹)">
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <input
                  placeholder="Min"
                  type="number"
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
                  placeholder="Max"
                  type="number"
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
            </FilterSection>

            {/* Freshness */}
            <FilterSection label="Freshness">
              {["Under 5 months", "Any age"].map((c) => (
                <Chip key={c} label={c} defaultOn={c === "Under 5 months"} />
              ))}
            </FilterSection>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px", marginTop: "22px" }}>
              <button
                onClick={() => setFilterOpen(false)}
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
