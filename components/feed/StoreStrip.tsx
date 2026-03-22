import Link from "next/link";
const stores = [
  { name: "bloom.co", emoji: "🌸", bg: "#fdf0ed" },
  { name: "sagestudio", emoji: "🌿", bg: "#edf3ee" },
  { name: "pinkarchive", emoji: "🎀", bg: "#fbeaf0" },
  { name: "artbyneha", emoji: "🎨", bg: "#fef0e8" },
  { name: "kawaiishop", emoji: "🍡", bg: "#fef8e0" },
  { name: "bubblewitch", emoji: "🫧", bg: "#edf5fb" },
  { name: "dustybooks", emoji: "📚", bg: "#f5f0e8" },
  { name: "goldenthread", emoji: "✨", bg: "#fef6e0" },
  { name: "coralcove", emoji: "🌊", bg: "#e8f4fb" },
  { name: "terrarium.in", emoji: "🪴", bg: "#edf3ee" },
];

function StoreItem({
  name,
  emoji,
  bg,
}: {
  name: string;
  emoji: string;
  bg: string;
}) {
  return (
    <Link href={`/store/${name}`} style={{ textDecoration: "none" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "7px",
          flexShrink: 0,
          cursor: "pointer",
          width: "70px",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            padding: "2.5px",
            background:
              "conic-gradient(#EB8861, #EDCE7A, #4173B0, #EABCB5, #EB8861)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              border: "2.5px solid #F9FAFB",
              background: bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
            }}
          >
            {emoji}
          </div>
        </div>
        <span
          style={{
            fontSize: "10px",
            color: "#7A8FA3",
            textAlign: "center",
            width: "70px",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {name}
        </span>
      </div>
    </Link>
  );
}
export default function StoreStrip() {
  return (
    <div style={{ padding: "14px 20px 10px" }}>
      <p
        style={{
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#7A8FA3",
          marginBottom: "12px",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        Insta stores
      </p>
      <div
        style={{
          display: "flex",
          gap: "12px",
          overflowX: "auto",
          paddingBottom: "4px",
          scrollbarWidth: "none",
        }}
      >
        {/* Add your store */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "7px",
            flexShrink: 0,
            cursor: "pointer",
            width: "70px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              border: "2px dashed #4173B0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "#4173B0",
                fontSize: "26px",
                lineHeight: 1,
                fontWeight: 300,
              }}
            >
              +
            </span>
          </div>
          <span
            style={{
              fontSize: "10px",
              color: "#7A8FA3",
              textAlign: "center",
              width: "70px",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            Your store
          </span>
        </div>

        {stores.map((s) => (
          <StoreItem key={s.name} {...s} />
        ))}
      </div>
    </div>
  );
}
