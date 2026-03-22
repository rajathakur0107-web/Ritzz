"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice, timeAgo } from "@/lib/utils";

interface PinCardProps {
  title: string;
  price: number;
  category: string;
  emoji: string;
  bg: string;
  sellerName: string;
  sellerEmoji: string;
  sellerBg: string;
  purchaseDate: string;
  listedAt: string;
  isFresh: boolean;
}

export default function PinCard({
  title,
  price,
  category,
  emoji,
  bg,
  sellerName,
  sellerEmoji,
  sellerBg,
  listedAt,
  isFresh,
}: PinCardProps) {
  const [saved, setSaved] = useState(false);
  const [hov, setHov] = useState(false);
  const router = useRouter();

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => router.push("/item/1")}
      style={{
        background: "#ffffff",
        borderRadius: "18px",
        overflow: "hidden",
        border: "0.5px solid rgba(43,76,109,0.07)",
        boxShadow: hov
          ? "0 12px 32px rgba(43,76,109,0.15)"
          : "0 2px 8px rgba(43,76,109,0.06)",
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", background: bg }}>
        <div
          style={{
            width: "100%",
            minHeight: "150px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "28px 16px",
          }}
        >
          <span style={{ fontSize: "60px", lineHeight: 1 }}>{emoji}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSaved(!saved);
          }}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            border: "none",
            background: saved ? "#EB8861" : "rgba(27,46,63,0.65)",
            color: "#fff",
            fontSize: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            opacity: hov ? 1 : 0,
            transform: hov ? "scale(1)" : "scale(0.8)",
            transition: "all 0.18s",
          }}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: "12px 14px 14px" }}>
        <span
          style={{
            display: "inline-block",
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.9px",
            textTransform: "uppercase",
            color: "#4173B0",
            background: "rgba(65,115,176,0.09)",
            borderRadius: "6px",
            padding: "3px 8px",
            marginBottom: "7px",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {category}
        </span>

        <p
          style={{
            fontSize: "13.5px",
            fontWeight: 500,
            color: "#2B4C6D",
            lineHeight: 1.45,
            margin: "0 0 9px",
            fontFamily: "DM Sans, sans-serif",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            marginBottom: "7px",
          }}
        >
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              background: sellerBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              flexShrink: 0,
            }}
          >
            {sellerEmoji}
          </div>
          <span
            style={{
              fontSize: "11.5px",
              color: "#7A8FA3",
              fontFamily: "DM Sans, sans-serif",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {sellerName}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: "5px" }}>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "#2B4C6D",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            {formatPrice(price)}
          </span>
          <span
            style={{
              fontSize: "11px",
              color: "#9CA3AF",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            · {timeAgo(listedAt)}
          </span>
        </div>

        {isFresh && (
          <div style={{ marginTop: "8px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "3px",
                fontSize: "10px",
                fontWeight: 600,
                color: "#2B7A4B",
                background: "#ECFDF5",
                borderRadius: "6px",
                padding: "3px 8px",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              ✓ Under 5 months
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
