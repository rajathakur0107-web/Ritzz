"use client";
import { useState } from "react";
import Link from "next/link";

interface PinCardProps {
  id?: string;
  title: string;
  price: number;
  category: string;
  emoji: string;
  bg: string;
  seller?: string;
  image?: string;
  isFreshItem?: boolean;
  isNewItem?: boolean;
  aspect?: "tall" | "sq" | "wide";
}

export default function PinCard(props: PinCardProps) {
  const {
    id,
    title,
    price,
    category,
    emoji,
    bg,
    seller,
    image,
    isFreshItem,
    isNewItem,
    aspect = "tall",
  } = props;
  const [hearted, setHearted] = useState(false);

  const imgPadding = "0";
  return (
    <Link
      href={id ? `/item/${id}` : "/item/demo"}
      style={{
        textDecoration: "none",
        display: "inline-block",
        width: "100%",
        marginBottom: "10px",
        breakInside: "avoid",
      }}
    >
      <div
        className="pin-card-wrap"
        style={{
          background: "#fff",
          borderRadius: "18px",
          overflow: "hidden",
          border: "1px solid rgba(43,76,109,0.06)",
          boxShadow: "0 1px 6px rgba(43,76,109,0.07)",
          cursor: "pointer",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(43,76,109,0.10)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 1px 6px rgba(43,76,109,0.07)";
        }}
      >
        {/* Image area */}
        <div
          style={{
            width: "100%",
            background: bg,
            position: "relative",
            overflow: "hidden",
            minHeight: "180px",
          }}
        >
          {image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "320px",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                height: "180px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "52px", lineHeight: 1 }}>{emoji}</span>
            </div>
          )}

          {/* Heart button */}
          <button
            onClick={async (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (!id || id === "demo") {
                setHearted(!hearted);
                return;
              }
              const {
                data: { user },
              } = await (
                await import("@/lib/supabase")
              ).supabase.auth.getUser();
              if (!user) {
                window.location.href = "/auth";
                return;
              }
              if (!hearted) {
                await (await import("@/lib/supabase")).supabase
                  .from("saved_items")
                  .upsert(
                    { user_id: user.id, item_id: id },
                    { onConflict: "user_id,item_id" },
                  );
              } else {
                await (await import("@/lib/supabase")).supabase
                  .from("saved_items")
                  .delete()
                  .eq("user_id", user.id)
                  .eq("item_id", id);
              }
              setHearted(!hearted);
            }}
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(8px)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              opacity: hearted ? 1 : 0,
              transition: "opacity 0.2s",
            }}
            className="pin-heart"
          >
            {hearted ? "❤️" : "♡"}
          </button>
        </div>

        {/* Card body */}
        <div style={{ padding: "10px 11px 12px" }}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "#1C2D3E",
              lineHeight: 1.4,
              marginBottom: "6px",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical" as const,
              overflow: "hidden",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{ fontSize: "13px", fontWeight: 600, color: "#4173B0" }}
            >
              ₹{price.toLocaleString("en-IN")}
            </div>
            {seller && (
              <div style={{ fontSize: "10px", color: "#7A8FA3" }}>{seller}</div>
            )}
          </div>
          {isFreshItem && (
            <div
              style={{
                display: "inline-block",
                fontSize: "9px",
                fontWeight: 600,
                color: "#16a34a",
                background: "#ECFDF5",
                borderRadius: "6px",
                padding: "2px 7px",
                marginTop: "5px",
              }}
            >
              ✓ Pre-owned · under 5 months
            </div>
          )}
          {isNewItem && (
            <div
              style={{
                display: "inline-block",
                fontSize: "9px",
                fontWeight: 600,
                color: "#1D4ED8",
                background: "#EFF6FF",
                borderRadius: "6px",
                padding: "2px 7px",
                marginTop: "5px",
              }}
            >
              ✨ New
            </div>
          )}
        </div>
      </div>

      {/* CSS to show heart on hover */}
      <style>{`
        .pin-card-wrap:hover .pin-heart { opacity: 1 !important; }
      `}</style>
    </Link>
  );
}
