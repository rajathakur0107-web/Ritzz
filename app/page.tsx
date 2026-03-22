import Navbar from "@/components/layout/Navbar";
import FilterChips from "@/components/feed/FilterChips";
import StoreStrip from "@/components/feed/StoreStrip";
import GiftBanner from "@/components/feed/GiftBanner";
import MasonryGrid from "@/components/feed/MasonryGrid";

export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh", background: "#F9FAFB" }}>
      <Navbar />
      <FilterChips />
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <StoreStrip />
        <GiftBanner />
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            padding: "8px 20px 12px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "26px",
              color: "#2B4C6D",
            }}
          >
            Trending right now
          </h2>
          <a
            href="#"
            style={{
              fontSize: "13px",
              color: "#4173B0",
              textDecoration: "underline",
            }}
          >
            See all →
          </a>
        </div>
        <MasonryGrid />
      </div>
    </main>
  );
}
