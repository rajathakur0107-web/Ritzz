import Link from "next/link";
import { ArrowLeft, Copy, ExternalLink } from "lucide-react";
import { formatPrice, timeAgo } from "@/lib/utils";

const STORE_ITEMS = [
  {
    id: 1,
    title: "Pressed flower pillar candle",
    price: 480,
    category: "Cottagecore",
    emoji: "🕯️",
    bg: "#FFF4EE",
    listedAt: "2026-01-15",
    isFresh: true,
  },
  {
    id: 2,
    title: "Dried pampas grass bouquet",
    price: 430,
    category: "Cottagecore",
    emoji: "🌾",
    bg: "#FBF5EC",
    listedAt: "2026-01-20",
    isFresh: true,
  },
  {
    id: 3,
    title: "Pressed sunflower bookmarks",
    price: 140,
    category: "Cottagecore",
    emoji: "🌻",
    bg: "#FEF9E0",
    listedAt: "2026-02-20",
    isFresh: true,
  },
  {
    id: 4,
    title: "Shell wind chime",
    price: 560,
    category: "Coastal",
    emoji: "🌊",
    bg: "#E8F4FB",
    listedAt: "2026-02-08",
    isFresh: true,
  },
  {
    id: 5,
    title: "Sakura phone charm",
    price: 220,
    category: "Kawaii",
    emoji: "🌸",
    bg: "#FDF0ED",
    listedAt: "2026-02-01",
    isFresh: true,
  },
  {
    id: 6,
    title: "Botanical print A4 framed",
    price: 640,
    category: "Art",
    emoji: "🎨",
    bg: "#FEF0E8",
    listedAt: "2026-01-10",
    isFresh: true,
  },
];

export default function StorePage({ params }: { params: { handle: string } }) {
  const handle = params.handle;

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
          Rit<span style={{ color: "#4173B0" }}>zz</span>
        </span>
      </div>

      {/* Store header */}
      <div
        style={{
          background: "#2B4C6D",
          padding: "32px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-40px",
            top: "-40px",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "#fdf0ed",
            border: "3px solid #C3D7EA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            margin: "0 auto 12px",
          }}
        >
          🌸
        </div>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "28px",
            color: "#fff",
            margin: "0 0 4px",
          }}
        >
          @{handle}
        </h1>
        <p style={{ color: "#C3D7EA", fontSize: "13px", margin: "0 0 16px" }}>
          Curated aesthetic finds · 6 listings
        </p>

        {/* Store link */}
        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: "12px",
            padding: "10px 16px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            maxWidth: "320px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#C3D7EA", flex: 1 }}>
            ritzz.app/store/@{handle}
          </span>
          <button
            style={{
              background: "#EDCE7A",
              color: "#2B4C6D",
              border: "none",
              borderRadius: "8px",
              padding: "5px 12px",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Copy size={11} /> Copy
          </button>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "flex",
          background: "#fff",
          borderBottom: "1px solid #F3F4F6",
        }}
      >
        {[
          ["6", "Listings"],
          ["124", "Followers"],
          ["98%", "Fresh items"],
        ].map(([n, l]) => (
          <div
            key={l}
            style={{
              flex: 1,
              padding: "16px",
              textAlign: "center",
              borderRight: "1px solid #F3F4F6",
            }}
          >
            <div
              style={{ fontSize: "20px", fontWeight: 700, color: "#2B4C6D" }}
            >
              {n}
            </div>
            <div
              style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "2px" }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>

      {/* Items grid */}
      <div style={{ padding: "20px", maxWidth: "960px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "14px",
          }}
        >
          {STORE_ITEMS.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                borderRadius: "16px",
                overflow: "hidden",
                border: "0.5px solid rgba(43,76,109,0.07)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  background: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  aspectRatio: "1/1",
                  fontSize: "52px",
                }}
              >
                {item.emoji}
              </div>
              <div style={{ padding: "10px 12px 12px" }}>
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    letterSpacing: "0.8px",
                    textTransform: "uppercase",
                    color: "#4173B0",
                    background: "rgba(65,115,176,0.09)",
                    borderRadius: "5px",
                    padding: "2px 7px",
                    display: "inline-block",
                    marginBottom: "5px",
                  }}
                >
                  {item.category}
                </span>
                <p
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 500,
                    color: "#2B4C6D",
                    lineHeight: 1.4,
                    marginBottom: "6px",
                  }}
                >
                  {item.title}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#2B4C6D",
                    }}
                  >
                    {formatPrice(item.price)}
                  </span>
                  <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                    {timeAgo(item.listedAt)}
                  </span>
                </div>
                {item.isFresh && (
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "9px",
                      fontWeight: 600,
                      color: "#2B7A4B",
                      background: "#ECFDF5",
                      borderRadius: "5px",
                      padding: "2px 7px",
                      marginTop: "5px",
                    }}
                  >
                    ✓ Under 5 months
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
