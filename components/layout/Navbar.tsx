"use client";
import Link from "next/link";
import { Search, Bell, MessageCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "#ffffff",
        borderBottom: "1px solid #F3F4F6",
        boxShadow: "0 1px 3px rgba(43,76,109,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 20px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "11px",
              background: "#4173B0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
              <path
                d="M4 30 Q10 6 18 12 Q26 18 34 4"
                stroke="#fff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M4 35 Q10 13 18 19 Q26 25 34 12"
                stroke="#C3D7EA"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.5"
              />
              <circle cx="4" cy="30" r="4" fill="#EDCE7A" />
              <circle cx="18" cy="12" r="4" fill="#EABCB5" />
              <circle cx="34" cy="4" r="4" fill="#fff" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "28px",
              color: "#2B4C6D",
              lineHeight: 1,
              letterSpacing: "-0.5px",
            }}
          >
            Rit<span style={{ color: "#4173B0" }}>zz</span>
          </span>
        </Link>

        {/* Search bar */}
        <div style={{ flex: 1, maxWidth: "520px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "#F3F4F6",
              borderRadius: "24px",
              padding: "0 16px",
              height: "42px",
              border: "1.5px solid transparent",
              transition: "border-color 0.2s",
            }}
          >
            <Search size={15} color="#7A8FA3" style={{ flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search kawaii, art, k-pop, cottagecore…"
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: "13px",
                color: "#1A2E3F",
                width: "100%",
                fontFamily: "DM Sans, sans-serif",
              }}
            />
          </div>
        </div>

        {/* Right actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginLeft: "auto",
          }}
        >
          <button
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Bell size={20} color="#2B4C6D" />
          </button>
          <button
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageCircle size={20} color="#2B4C6D" />
          </button>
          <Link
            href="/explore"
            style={{
              fontSize: "13px",
              color: "#2B4C6D",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "10px",
            }}
          >
            Explore
          </Link>
          <Link
            href="/gifts"
            style={{
              fontSize: "13px",
              color: "#2B4C6D",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "10px",
            }}
          >
            Gifts
          </Link>
          <Link
            href="/auth"
            style={{
              fontSize: "13px",
              color: "#2B4C6D",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 12px",
              borderRadius: "10px",
            }}
          >
            Log in
          </Link>
          <Link
            href="/sell"
            style={{
              marginLeft: "6px",
              background: "#EB8861",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              padding: "9px 18px",
              borderRadius: "22px",
              textDecoration: "none",
              whiteSpace: "nowrap",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            List item
          </Link>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "#4173B0",
              color: "#fff",
              fontSize: "13px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "6px",
              cursor: "pointer",
              border: "2px solid #C3D7EA",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            A
          </div>
        </div>
      </div>
    </nav>
  );
}
