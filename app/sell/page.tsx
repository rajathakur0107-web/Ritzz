"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, AlertCircle, CheckCircle } from "lucide-react";
import { categories } from "@/lib/tokens";

export default function SellPage() {
  const [purchaseDate, setPurchaseDate] = useState("");
  const [freshStatus, setFreshStatus] = useState<"valid" | "invalid" | null>(
    null,
  );

  function checkDate(val: string) {
    setPurchaseDate(val);
    if (!val) {
      setFreshStatus(null);
      return;
    }
    const purchase = new Date(val);
    const now = new Date();
    const diffMonths =
      (now.getTime() - purchase.getTime()) / (1000 * 60 * 60 * 24 * 30.44);
    setFreshStatus(diffMonths <= 5 ? "valid" : "invalid");
  }

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1.5px solid #E5E7EB",
    fontSize: "14px",
    color: "#1A2E3F",
    fontFamily: "DM Sans, sans-serif",
    outline: "none",
    background: "#fff",
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#2B4C6D",
    marginBottom: "6px",
    letterSpacing: "0.3px",
  };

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
          List an item
        </span>
      </div>

      <div
        style={{ maxWidth: "600px", margin: "0 auto", padding: "28px 20px" }}
      >
        {/* 5-month rule banner */}
        <div
          style={{
            background: "#EEF4FB",
            borderRadius: "14px",
            padding: "14px 18px",
            marginBottom: "24px",
            display: "flex",
            gap: "10px",
            alignItems: "flex-start",
            border: "0.5px solid rgba(65,115,176,0.2)",
          }}
        >
          <AlertCircle
            size={18}
            color="#4173B0"
            style={{ flexShrink: 0, marginTop: "1px" }}
          />
          <div>
            <div
              style={{ fontSize: "13px", fontWeight: 600, color: "#2B4C6D" }}
            >
              5-month freshness rule
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#7A8FA3",
                marginTop: "3px",
                lineHeight: 1.5,
              }}
            >
              Your item must have been purchased within the last 5 months. This
              keeps Ritzz fresh for all buyers.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Photo upload */}
          <div>
            <label style={labelStyle}>Photos</label>
            <div
              style={{
                border: "2px dashed #C3D7EA",
                borderRadius: "16px",
                padding: "36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                background: "#F9FAFB",
              }}
            >
              <Upload size={28} color="#4173B0" />
              <div
                style={{ fontSize: "14px", fontWeight: 500, color: "#2B4C6D" }}
              >
                Click to upload photos
              </div>
              <div style={{ fontSize: "12px", color: "#7A8FA3" }}>
                PNG, JPG up to 10MB each
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <label style={labelStyle}>Item title</label>
            <input
              type="text"
              placeholder="e.g. Pressed flower pillar candle"
              style={inputStyle}
            />
          </div>

          {/* Category */}
          <div>
            <label style={labelStyle}>Category</label>
            <select style={{ ...inputStyle, appearance: "none" }}>
              {categories
                .filter((c) => c.id !== "all")
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.label}
                  </option>
                ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label style={labelStyle}>Price (₹)</label>
            <input type="number" placeholder="0" style={inputStyle} />
          </div>

          {/* Purchase date — with validator */}
          <div>
            <label style={labelStyle}>Date of purchase</label>
            <input
              type="date"
              value={purchaseDate}
              onChange={(e) => checkDate(e.target.value)}
              style={{
                ...inputStyle,
                borderColor:
                  freshStatus === "valid"
                    ? "#2B7A4B"
                    : freshStatus === "invalid"
                      ? "#DC2626"
                      : "#E5E7EB",
              }}
            />
            {freshStatus === "valid" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "7px",
                }}
              >
                <CheckCircle size={14} color="#2B7A4B" />
                <span
                  style={{
                    fontSize: "12px",
                    color: "#2B7A4B",
                    fontWeight: 500,
                  }}
                >
                  Item is under 5 months old — you can list it!
                </span>
              </div>
            )}
            {freshStatus === "invalid" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "7px",
                }}
              >
                <AlertCircle size={14} color="#DC2626" />
                <span
                  style={{
                    fontSize: "12px",
                    color: "#DC2626",
                    fontWeight: 500,
                  }}
                >
                  This item is over 5 months old and cannot be listed on Ritzz.
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              placeholder="Describe your item — condition, material, size, vibe…"
              rows={4}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Location */}
          <div>
            <label style={labelStyle}>Your city</label>
            <input type="text" placeholder="e.g. Mumbai" style={inputStyle} />
          </div>

          {/* Submit */}
          <button
            disabled={freshStatus !== "valid"}
            style={{
              width: "100%",
              background: freshStatus === "valid" ? "#4173B0" : "#E5E7EB",
              color: freshStatus === "valid" ? "#fff" : "#9CA3AF",
              border: "none",
              borderRadius: "16px",
              padding: "16px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: freshStatus === "valid" ? "pointer" : "not-allowed",
              fontFamily: "DM Sans, sans-serif",
              transition: "all 0.2s",
            }}
          >
            {freshStatus === "valid"
              ? "List item on Ritzz →"
              : "Enter purchase date to continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
