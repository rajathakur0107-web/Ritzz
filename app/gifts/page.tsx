"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useRouter } from "next/navigation";

const GIFT_RESULTS = [
  {
    id: 1,
    title: "Botanical print A4 framed",
    price: 640,
    emoji: "🎨",
    bg: "#FEF0E8",
    reason: "Perfect for art lovers who appreciate handmade pieces",
  },
  {
    id: 2,
    title: "Leather journal + wax seal kit",
    price: 560,
    emoji: "📚",
    bg: "#F5F0E8",
    reason: "Great for dark academia enthusiasts and journaling fans",
  },
  {
    id: 3,
    title: "Pressed flower pillar candle",
    price: 480,
    emoji: "🕯️",
    bg: "#FFF4EE",
    reason: "A warm, aesthetic gift for any occasion",
  },
  {
    id: 4,
    title: "Sanrio sticker collection",
    price: 160,
    emoji: "🍡",
    bg: "#FEF8E0",
    reason: "Fun kawaii gift that any teen will love",
  },
];

const occasions = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Festival",
  "New Born",
  "Valentine's Day",
  "Housewarming",
  "Other",
];
const ageGroups = ["Under 13", "Teen (13–18)", "20s", "30s", "40s+"];
const interests = [
  "Art/Crafts",
  "Travel",
  "Home Decor",
  "Reading & Books",
  "Fashion",
  "DIY Projects",
  "Anime",
  "K-pop",
  "Tech & Gadgets",
  "Pottery & Ceramics",
  "Beauty & Skincare",
  "Writing & Journaling",
  "Cocktails & Wine",
  "Fitness & Sport",
  "Kawaii Haul",
];
const budgets = ["Under ₹500", "₹500–₹1000", "₹1000–₹2000", "₹2000+"];

export default function GiftsPage() {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [interest, setInterest] = useState("");
  const [budget, setBudget] = useState("");
  const [results, setResults] = useState(false);

  function findGifts() {
    setResults(true);
    setStep(5);
  }

  const chipStyle = (selected: boolean) => ({
    padding: "9px 18px",
    borderRadius: "22px",
    border: "none",
    background: selected ? "#2B4C6D" : "#F3F4F6",
    color: selected ? "#fff" : "#7A8FA3",
    fontSize: "13px",
    fontWeight: 500,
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
        {/* Back button */}
        {step > 1 && !results ? (
          <button
            onClick={() => setStep(step - 1)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "#F3F4F6",
              border: "none",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={18} color="#2B4C6D" />
          </button>
        ) : (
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
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={18} color="#2B4C6D" />
          </Link>
        )}

        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
          }}
        >
          Gift finder ✦
        </span>

        {!results && (
          <span
            style={{
              marginLeft: "auto",
              fontSize: "12px",
              color: "#7A8FA3",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            {step} / 4
          </span>
        )}
      </div>

      <div
        style={{ maxWidth: "560px", margin: "0 auto", padding: "28px 20px" }}
      >
        {!results ? (
          <>
            {/* Progress */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "28px" }}>
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  style={{
                    flex: 1,
                    height: "4px",
                    borderRadius: "2px",
                    background: step >= n ? "#4173B0" : "#E5E7EB",
                    transition: "background 0.3s",
                  }}
                />
              ))}
            </div>

            {step === 1 && (
              <div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "26px",
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  What's the occasion?
                </h2>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#7A8FA3",
                    marginBottom: "20px",
                  }}
                >
                  We'll curate the best gifts for the moment.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {occasions.map((o) => (
                    <button
                      key={o}
                      onClick={() => setOccasion(o)}
                      style={chipStyle(occasion === o)}
                    >
                      {o}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => occasion && setStep(2)}
                  style={{
                    marginTop: "28px",
                    width: "100%",
                    background: occasion ? "#4173B0" : "#E5E7EB",
                    color: occasion ? "#fff" : "#9CA3AF",
                    border: "none",
                    borderRadius: "14px",
                    padding: "14px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: occasion ? "pointer" : "not-allowed",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  Next
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "26px",
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  How old are they?
                </h2>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#7A8FA3",
                    marginBottom: "20px",
                  }}
                >
                  Age helps us personalise the picks.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {ageGroups.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAgeGroup(a)}
                      style={chipStyle(ageGroup === a)}
                    >
                      {a}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => ageGroup && setStep(3)}
                  style={{
                    marginTop: "28px",
                    width: "100%",
                    background: ageGroup ? "#4173B0" : "#E5E7EB",
                    color: ageGroup ? "#fff" : "#9CA3AF",
                    border: "none",
                    borderRadius: "14px",
                    padding: "14px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: ageGroup ? "pointer" : "not-allowed",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  Next
                </button>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "26px",
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  What are their interests?
                </h2>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#7A8FA3",
                    marginBottom: "20px",
                  }}
                >
                  Pick as many as you like.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {interests.map((i) => (
                    <button
                      key={i}
                      onClick={() => setInterest(i)}
                      style={chipStyle(interest === i)}
                    >
                      {i}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => interest && setStep(4)}
                  style={{
                    marginTop: "28px",
                    width: "100%",
                    background: interest ? "#4173B0" : "#E5E7EB",
                    color: interest ? "#fff" : "#9CA3AF",
                    border: "none",
                    borderRadius: "14px",
                    padding: "14px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: interest ? "pointer" : "not-allowed",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  Next
                </button>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: "26px",
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  What's your budget?
                </h2>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#7A8FA3",
                    marginBottom: "20px",
                  }}
                >
                  We'll find the best within your range.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {budgets.map((b) => (
                    <button
                      key={b}
                      onClick={() => setBudget(b)}
                      style={chipStyle(budget === b)}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => budget && findGifts()}
                  style={{
                    marginTop: "28px",
                    width: "100%",
                    background: budget ? "#EB8861" : "#E5E7EB",
                    color: budget ? "#fff" : "#9CA3AF",
                    border: "none",
                    borderRadius: "14px",
                    padding: "14px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: budget ? "pointer" : "not-allowed",
                    fontFamily: "DM Sans, sans-serif",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <Sparkles size={16} /> Find gifts for them
                </button>
              </div>
            )}
          </>
        ) : (
          <div>
            <div
              style={{
                background: "#2B4C6D",
                borderRadius: "16px",
                padding: "16px 20px",
                marginBottom: "24px",
              }}
            >
              <p
                style={{
                  color: "#C3D7EA",
                  fontSize: "12px",
                  marginBottom: "4px",
                }}
              >
                Curated for: {occasion} · {ageGroup} · {interest}
              </p>
              <p
                style={{ color: "#EDCE7A", fontSize: "13px", fontWeight: 600 }}
              >
                4 perfect gifts found within {budget}
              </p>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {GIFT_RESULTS.map((g) => (
                <div
                  key={g.id}
                  style={{
                    background: "#fff",
                    borderRadius: "16px",
                    border: "0.5px solid rgba(43,76,109,0.07)",
                    padding: "14px",
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "12px",
                      background: g.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "32px",
                      flexShrink: 0,
                    }}
                  >
                    {g.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "#2B4C6D",
                        marginBottom: "4px",
                      }}
                    >
                      {g.title}
                    </p>
                    <p
                      style={{
                        fontSize: "11px",
                        color: "#7A8FA3",
                        marginBottom: "6px",
                        lineHeight: 1.4,
                      }}
                    >
                      {g.reason}
                    </p>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#4173B0",
                      }}
                    >
                      {formatPrice(g.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setResults(false);
                setStep(1);
                setOccasion("");
                setAgeGroup("");
                setInterest("");
                setBudget("");
              }}
              style={{
                marginTop: "20px",
                width: "100%",
                background: "transparent",
                color: "#4173B0",
                border: "1.5px solid #4173B0",
                borderRadius: "14px",
                padding: "12px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Search again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
