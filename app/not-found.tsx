import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div style={{ fontSize: "72px", marginBottom: "16px" }}>🌸</div>
      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "36px",
          color: "#2B4C6D",
          marginBottom: "8px",
        }}
      >
        Page not found
      </h1>
      <p style={{ fontSize: "14px", color: "#7A8FA3", marginBottom: "24px" }}>
        Looks like this item sold or the page moved.
      </p>
      <Link
        href="/"
        style={{
          background: "#4173B0",
          color: "#fff",
          borderRadius: "14px",
          padding: "12px 24px",
          fontSize: "14px",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        Back to feed →
      </Link>
    </div>
  );
}
