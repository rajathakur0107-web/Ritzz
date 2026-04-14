import Link from "next/link";

export default function GiftBanner() {
  return (
    <div style={{ padding: "6px 20px 14px" }}>
      <div
        className="gift-banner-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
        }}
      >
        {/* Left — Gift finder */}
        <div
          style={{
            background: "#2B4C6D",
            borderRadius: "20px",
            padding: "20px 22px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative circles */}
          <div
            style={{
              position: "absolute",
              right: "-20px",
              top: "-20px",
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "40px",
              bottom: "-30px",
              width: "70px",
              height: "70px",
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
                fontSize: "18px",
                color: "#ffffff",
                lineHeight: 1.2,
                margin: "0 0 5px",
              }}
            >
              Find the perfect gift ✦
            </h3>
            <p
              style={{
                color: "#C3D7EA",
                fontSize: "12px",
                margin: "0 0 14px",
                fontFamily: "DM Sans, sans-serif",
                lineHeight: 1.4,
              }}
            >
              Occasion · age · interest
            </p>
            <Link
              href="/gifts"
              style={{
                display: "inline-block",
                background: "#EDCE7A",
                color: "#2B4C6D",
                borderRadius: "12px",
                padding: "9px 16px",
                fontSize: "12px",
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Try gift finder
            </Link>
          </div>
        </div>

        {/* Right — Slay with looks */}
        <Link href="/explore" style={{ textDecoration: "none" }}>
          <div
            style={{
              background: "#EABCB5",
              borderRadius: "20px",
              padding: "20px 22px",
              position: "relative",
              overflow: "hidden",
              height: "100%",
              cursor: "pointer",
            }}
          >
            {/* Decorative circles */}
            <div
              style={{
                position: "absolute",
                right: "-20px",
                top: "-20px",
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "-10px",
                bottom: "-30px",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: "18px",
                  color: "#2B4C6D",
                  lineHeight: 1.2,
                  margin: "0 0 5px",
                }}
              >
                Slay with looks ✦
              </h3>
              <p
                style={{
                  color: "#2B4C6D",
                  fontSize: "12px",
                  margin: "0 0 14px",
                  fontFamily: "DM Sans, sans-serif",
                  lineHeight: 1.4,
                  opacity: 0.75,
                }}
              >
                OOTD · GRWM · Shop the look
              </p>
              <div
                style={{
                  display: "inline-block",
                  background: "#2B4C6D",
                  color: "#fff",
                  borderRadius: "12px",
                  padding: "9px 16px",
                  fontSize: "12px",
                  fontWeight: 700,
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Explore looks
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
