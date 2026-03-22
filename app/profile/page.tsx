"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Package, Heart, Store, Settings } from "lucide-react";
import { formatPrice, timeAgo } from "@/lib/utils";

const MY_LISTINGS = [
  {
    id: 1,
    title: "Pressed flower candle",
    price: 480,
    emoji: "🕯️",
    bg: "#FFF4EE",
    status: "active",
    views: 24,
    listedAt: "2026-01-15",
  },
  {
    id: 2,
    title: "Sakura phone charm",
    price: 220,
    emoji: "🌸",
    bg: "#FDF0ED",
    status: "sold",
    views: 31,
    listedAt: "2026-02-01",
  },
  {
    id: 3,
    title: "Botanical print A4",
    price: 640,
    emoji: "🎨",
    bg: "#FEF0E8",
    status: "active",
    views: 18,
    listedAt: "2026-01-10",
  },
];

export default function ProfilePage() {
  const [tab, setTab] = useState("listings");

  const tabStyle = (t: string) => ({
    flex: 1,
    padding: "12px",
    border: "none",
    background: "transparent",
    borderBottom: tab === t ? "2px solid #4173B0" : "2px solid transparent",
    color: tab === t ? "#4173B0" : "#7A8FA3",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "DM Sans, sans-serif",
    transition: "all 0.15s",
  });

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
          My profile
        </span>
        <button
          style={{
            marginLeft: "auto",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "none",
            background: "#F3F4F6",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Settings size={18} color="#2B4C6D" />
        </button>
      </div>

      {/* Profile card */}
      <div
        style={{
          background: "#fff",
          padding: "24px 20px",
          borderBottom: "1px solid #F3F4F6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#4173B0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "24px",
              fontWeight: 700,
              border: "3px solid #C3D7EA",
              flexShrink: 0,
            }}
          >
            A
          </div>
          <div>
            <h2
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#2B4C6D",
                margin: 0,
              }}
            >
              Aesthetic User
            </h2>
            <p
              style={{ fontSize: "13px", color: "#7A8FA3", margin: "3px 0 0" }}
            >
              @aestheticuser · ritzz.app/store/@aestheticuser
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "24px", marginTop: "20px" }}>
          {[
            ["3", "Listings"],
            ["0", "Sold"],
            ["12", "Saved"],
          ].map(([n, l]) => (
            <div key={l}>
              <div
                style={{ fontSize: "20px", fontWeight: 700, color: "#2B4C6D" }}
              >
                {n}
              </div>
              <div style={{ fontSize: "11px", color: "#7A8FA3" }}>{l}</div>
            </div>
          ))}
        </div>

        <Link
          href="/sell"
          style={{
            display: "block",
            marginTop: "16px",
            background: "#EB8861",
            color: "#fff",
            borderRadius: "14px",
            padding: "12px",
            fontSize: "14px",
            fontWeight: 700,
            textAlign: "center",
            textDecoration: "none",
          }}
        >
          + List a new item
        </Link>
      </div>

      {/* Tabs */}
      <div
        style={{
          background: "#fff",
          display: "flex",
          borderBottom: "1px solid #F3F4F6",
        }}
      >
        <button style={tabStyle("listings")} onClick={() => setTab("listings")}>
          My listings
        </button>
        <button style={tabStyle("saved")} onClick={() => setTab("saved")}>
          Saved
        </button>
        <button style={tabStyle("store")} onClick={() => setTab("store")}>
          My store
        </button>
      </div>

      {/* Content */}
      <div
        style={{ padding: "16px 20px", maxWidth: "720px", margin: "0 auto" }}
      >
        {tab === "listings" && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {MY_LISTINGS.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: "14px",
                  border: "0.5px solid rgba(43,76,109,0.07)",
                  padding: "14px",
                  display: "flex",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "12px",
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    flexShrink: 0,
                  }}
                >
                  {item.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: "13.5px",
                      fontWeight: 600,
                      color: "#2B4C6D",
                      margin: "0 0 4px",
                    }}
                  >
                    {item.title}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#4173B0",
                      }}
                    >
                      {formatPrice(item.price)}
                    </span>
                    <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                      {item.views} views
                    </span>
                    <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                      {timeAgo(item.listedAt)}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "8px",
                    background:
                      item.status === "active" ? "#ECFDF5" : "#F3F4F6",
                    color: item.status === "active" ? "#2B7A4B" : "#7A8FA3",
                  }}
                >
                  {item.status === "active" ? "● Active" : "✓ Sold"}
                </span>
              </div>
            ))}
          </div>
        )}
        {tab === "saved" && (
          <div
            style={{ textAlign: "center", padding: "48px 0", color: "#7A8FA3" }}
          >
            <Heart
              size={32}
              color="#E5E7EB"
              style={{ margin: "0 auto 12px" }}
            />
            <p style={{ fontSize: "14px" }}>No saved items yet</p>
            <Link href="/" style={{ color: "#4173B0", fontSize: "13px" }}>
              Browse the feed →
            </Link>
          </div>
        )}
        {tab === "store" && (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <Store
              size={32}
              color="#4173B0"
              style={{ margin: "0 auto 12px" }}
            />
            <p
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#2B4C6D",
                marginBottom: "8px",
              }}
            >
              Your Insta store is ready
            </p>
            <p
              style={{
                fontSize: "13px",
                color: "#7A8FA3",
                marginBottom: "16px",
              }}
            >
              Share this link in your Instagram bio
            </p>
            <div
              style={{
                background: "#EEF4FB",
                borderRadius: "12px",
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                maxWidth: "320px",
                margin: "0 auto",
              }}
            >
              <span style={{ fontSize: "12px", color: "#4173B0", flex: 1 }}>
                ritzz.app/store/@aestheticuser
              </span>
              <button
                style={{
                  background: "#4173B0",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "6px 12px",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
