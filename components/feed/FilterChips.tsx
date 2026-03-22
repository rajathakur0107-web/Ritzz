"use client";
import { useState } from "react";
import { categories } from "@/lib/tokens";

export default function FilterChips() {
  const [active, setActive] = useState("all");

  return (
    <div
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #F3F4F6",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "10px 20px",
          overflowX: "auto",
          maxWidth: "1280px",
          margin: "0 auto",
          scrollbarWidth: "none",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            style={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "7px 16px",
              borderRadius: "22px",
              fontSize: "12px",
              fontWeight: 600,
              border:
                active === cat.id
                  ? "1.5px solid #2B4C6D"
                  : "1.5px solid transparent",
              background: active === cat.id ? "#2B4C6D" : "#F3F4F6",
              color: active === cat.id ? "#ffffff" : "#7A8FA3",
              cursor: "pointer",
              whiteSpace: "nowrap",
              fontFamily: "DM Sans, sans-serif",
              transition: "all 0.15s",
            }}
          >
            {cat.emoji && <span style={{ fontSize: "14px" }}>{cat.emoji}</span>}
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
