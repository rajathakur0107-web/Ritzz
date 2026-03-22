"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Share2, ShieldCheck } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function ItemPage() {
  const [saved, setSaved] = useState(false);

  const item = {
    title: "Pressed flower pillar candle",
    price: 480,
    category: "Cottagecore",
    emoji: "🕯️",
    bg: "#FFF4EE",
    description:
      "A beautiful hand-pressed flower candle made with real dried botanicals. Burns for approximately 40 hours. Each candle is unique — no two are exactly alike.",
    seller: {
      name: "bloom.co",
      emoji: "🌸",
      bg: "#fdf0ed",
      handle: "bloom.co",
    },
    purchaseDate: "2025-11-01",
    listedAt: "2026-01-15",
    isFresh: true,
    location: "Mumbai, India",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
      }}
    >
      {/* Top bar */}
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
            fontSize: "20px",
            color: "#2B4C6D",
          }}
        >
          Rit<span style={{ color: "#4173B0" }}>zz</span>
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button
            onClick={() => setSaved(!saved)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "none",
              background: saved ? "#EB8861" : "#F3F4F6",
              color: saved ? "#fff" : "#2B4C6D",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Heart size={18} fill={saved ? "white" : "none"} />
          </button>
          <button
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "none",
              background: "#F3F4F6",
              color: "#2B4C6D",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>

      <div
        style={{ maxWidth: "960px", margin: "0 auto", padding: "24px 20px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "32px",
          }}
        >
          {/* Left — image */}
          <div>
            <div
              style={{
                background: item.bg,
                borderRadius: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                aspectRatio: "1/1",
                fontSize: "120px",
              }}
            >
              {item.emoji}
            </div>
          </div>

          {/* Right — details */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "#4173B0",
                background: "rgba(65,115,176,0.09)",
                borderRadius: "6px",
                padding: "3px 10px",
              }}
            >
              {item.category}
            </span>

            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: "32px",
                color: "#2B4C6D",
                lineHeight: 1.2,
              }}
            >
              {item.title}
            </h1>

            <div
              style={{ fontSize: "28px", fontWeight: 700, color: "#2B4C6D" }}
            >
              {formatPrice(item.price)}
            </div>

            {item.isFresh && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#ECFDF5",
                  borderRadius: "10px",
                  padding: "10px 14px",
                }}
              >
                <ShieldCheck size={16} color="#2B7A4B" />
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#2B7A4B",
                  }}
                >
                  Item is under 5 months old — guaranteed fresh
                </span>
              </div>
            )}

            <p style={{ fontSize: "14px", color: "#4B5563", lineHeight: 1.7 }}>
              {item.description}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px",
                background: "#F9FAFB",
                borderRadius: "12px",
                border: "0.5px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: item.seller.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  flexShrink: 0,
                }}
              >
                {item.seller.emoji}
              </div>
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  {item.seller.name}
                </div>
                <div style={{ fontSize: "11px", color: "#7A8FA3" }}>
                  Insta seller · View store →
                </div>
              </div>
            </div>

            <div style={{ fontSize: "12px", color: "#7A8FA3" }}>
              📍 {item.location}
            </div>

            <button
              style={{
                width: "100%",
                background: "#4173B0",
                color: "#fff",
                border: "none",
                borderRadius: "16px",
                padding: "16px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Buy now — {formatPrice(item.price)}
            </button>
            <button
              style={{
                width: "100%",
                background: "transparent",
                color: "#4173B0",
                border: "1.5px solid #4173B0",
                borderRadius: "16px",
                padding: "14px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Message seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
