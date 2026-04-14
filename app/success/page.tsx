"use client";
import Link from "next/link";

export default function SuccessPage() {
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
        padding: "40px 24px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "40px",
          marginBottom: "22px",
          boxShadow: "0 8px 30px rgba(22,163,74,0.2)",
        }}
      >
        ✓
      </div>

      <h1
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "32px",
          color: "#2B4C6D",
          marginBottom: "10px",
        }}
      >
        Order placed!
      </h1>

      <p
        style={{
          fontSize: "14px",
          color: "#7A8FA3",
          maxWidth: "300px",
          lineHeight: 1.6,
          marginBottom: "6px",
        }}
      >
        Your item is on its way 🌸
      </p>
      <p
        style={{
          fontSize: "14px",
          color: "#7A8FA3",
          maxWidth: "300px",
          lineHeight: 1.6,
        }}
      >
        You'll get a confirmation on WhatsApp.
      </p>

      <div
        style={{
          margin: "18px 0",
          padding: "11px 22px",
          borderRadius: "12px",
          background: "#fff",
          border: "1px solid rgba(43,76,109,0.08)",
          fontSize: "13px",
          color: "#7A8FA3",
        }}
      >
        Order ID:{" "}
        <strong style={{ color: "#2B4C6D" }}>
          #RTZ-{Math.floor(Math.random() * 9000 + 1000)}
        </strong>
      </div>

      <Link
        href="/"
        style={{
          display: "block",
          background: "#4173B0",
          color: "#fff",
          borderRadius: "18px",
          padding: "14px 36px",
          fontSize: "14px",
          fontWeight: 600,
          textDecoration: "none",
          marginBottom: "12px",
        }}
      >
        Continue shopping
      </Link>

      <Link
        href="/profile?tab=orders"
        style={{
          fontSize: "13px",
          color: "#4173B0",
          textDecoration: "none",
        }}
      >
        Track order →
      </Link>
    </div>
  );
}
