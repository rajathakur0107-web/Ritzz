import Link from "next/link";
export default function GiftBanner() {
  return (
    <div style={{ padding: "6px 20px 14px" }}>
      <div
        style={{
          background: "#2B4C6D",
          borderRadius: "20px",
          padding: "22px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            right: "-28px",
            top: "-28px",
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "80px",
            bottom: "-36px",
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "22px",
              color: "#ffffff",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Find the perfect gift ✦
          </h3>
          <p
            style={{
              color: "#C3D7EA",
              fontSize: "13px",
              margin: "6px 0 0",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            Tell us the occasion, age &amp; interest — we'll curate it for you
          </p>
        </div>
        <Link
          href="/gifts"
          style={{
            position: "relative",
            zIndex: 1,
            background: "#EDCE7A",
            color: "#2B4C6D",
            borderRadius: "14px",
            padding: "12px 22px",
            fontSize: "13px",
            fontWeight: 700,
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Try gift finder →
        </Link>
      </div>
    </div>
  );
}
