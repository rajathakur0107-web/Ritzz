"use client";
import { useState } from "react";
import Link from "next/link";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");

  const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    borderRadius: "12px",
    border: "1.5px solid #E5E7EB",
    fontSize: "14px",
    color: "#1A2E3F",
    fontFamily: "DM Sans, sans-serif",
    outline: "none",
    background: "#fff",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "#4173B0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 12px",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
              <path
                d="M4 30 Q10 6 18 12 Q26 18 34 4"
                stroke="#fff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="4" cy="30" r="4" fill="#EDCE7A" />
              <circle cx="18" cy="12" r="4" fill="#EABCB5" />
              <circle cx="34" cy="4" r="4" fill="#fff" />
            </svg>
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "32px",
              color: "#2B4C6D",
            }}
          >
            Rit<span style={{ color: "#4173B0" }}>zz</span>
          </h1>
          <p style={{ fontSize: "13px", color: "#7A8FA3", marginTop: "4px" }}>
            India's aesthetic marketplace
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "28px",
            border: "0.5px solid #E5E7EB",
            boxShadow: "0 4px 20px rgba(43,76,109,0.08)",
          }}
        >
          {/* Toggle */}
          <div
            style={{
              display: "flex",
              background: "#F3F4F6",
              borderRadius: "12px",
              padding: "4px",
              marginBottom: "24px",
            }}
          >
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  flex: 1,
                  padding: "9px",
                  borderRadius: "9px",
                  border: "none",
                  background: mode === m ? "#fff" : "transparent",
                  color: mode === m ? "#2B4C6D" : "#7A8FA3",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                  boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.15s",
                }}
              >
                {m === "login" ? "Log in" : "Sign up"}
              </button>
            ))}
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {mode === "signup" && (
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  Full name
                </label>
                <input type="text" placeholder="Your name" style={inputStyle} />
              </div>
            )}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  marginBottom: "6px",
                }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="you@email.com"
                style={inputStyle}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  marginBottom: "6px",
                }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                style={inputStyle}
              />
            </div>
            {mode === "signup" && (
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  Instagram handle (optional)
                </label>
                <input
                  type="text"
                  placeholder="@yourhandle"
                  style={inputStyle}
                />
              </div>
            )}

            <button
              style={{
                width: "100%",
                background: "#4173B0",
                color: "#fff",
                border: "none",
                borderRadius: "14px",
                padding: "14px",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
                marginTop: "4px",
              }}
            >
              {mode === "login" ? "Log in to Ritzz" : "Create account"}
            </button>

            <div
              style={{
                textAlign: "center",
                fontSize: "12px",
                color: "#7A8FA3",
              }}
            >
              or
            </div>

            <button
              style={{
                width: "100%",
                background: "#fff",
                color: "#1A2E3F",
                border: "1.5px solid #E5E7EB",
                borderRadius: "14px",
                padding: "13px",
                fontSize: "14px",
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "16px",
            fontSize: "12px",
            color: "#7A8FA3",
          }}
        >
          By continuing you agree to our{" "}
          <a href="#" style={{ color: "#4173B0" }}>
            Terms
          </a>{" "}
          &amp;{" "}
          <a href="#" style={{ color: "#4173B0" }}>
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
}
