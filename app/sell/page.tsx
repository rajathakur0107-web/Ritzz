"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, AlertCircle, CheckCircle } from "lucide-react";
import { categories } from "@/lib/tokens";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/uploadImage";

const BRANDS = [
  "Sanrio",
  "Miniso",
  "Daiso",
  "Muji",
  "Uniqlo",
  "H&M",
  "Zara",
  "Fabindia",
  "Nykaa Fashion",
  "The Souled Store",
  "Bewakoof",
  "Other / Handmade",
];

type Mode = "individual" | "business" | "influencer";

export default function SellPage() {
  const router = useRouter();

  // ── capability flags ──────────────────────────
  const [isBusiness, setIsBusiness] = useState(false);
  const [isInfluencer, setIsInfluencer] = useState(false);
  const [capsLoaded, setCapsLoaded] = useState(false);

  // ── mode ──────────────────────────────────────
  const [mode, setMode] = useState<Mode>("individual");

  // ── shared fields ─────────────────────────────
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("art");
  const [brand, setBrand] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  // ── individual only ───────────────────────────
  const [purchaseDate, setPurchaseDate] = useState("");
  const [freshStatus, setFreshStatus] = useState<"valid" | "invalid" | null>(
    null,
  );

  // ── business only ─────────────────────────────
  const [storeName, setStoreName] = useState("");
  const [sheetLink, setSheetLink] = useState("");

  // ── influencer only ───────────────────────────
  const [postType, setPostType] = useState<"ootd" | "pins">("ootd");
  const [caption, setCaption] = useState("");
  const [tagStore, setTagStore] = useState("");
  const [productLinks, setProductLinks] = useState<string[]>([""]);

  // ── status ────────────────────────────────────
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ── load capability flags on mount ────────────
  useEffect(() => {
    async function loadCaps() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      const { data, error } = await supabase
        .from("profiles")
        .select("is_business, is_influencer")
        .eq("id", user.id)
        .single();
      if (error) {
        console.error("loadCaps error:", error.message);
        setCapsLoaded(true);
        return;
      }
      if (data) {
        setIsBusiness(data.is_business === true);
        setIsInfluencer(data.is_influencer === true);
      }
      setCapsLoaded(true);
    }
    loadCaps();
  }, [router]);

  function checkDate(val: string) {
    setPurchaseDate(val);
    if (!val) {
      setFreshStatus(null);
      return;
    }
    const months =
      (Date.now() - new Date(val).getTime()) / (1000 * 60 * 60 * 24 * 30.44);
    setFreshStatus(months <= 5 ? "valid" : "invalid");
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = await Promise.all(files.map(uploadImage));
      setImages((prev) => [...prev, ...urls]);
    } catch {
      setError("Image upload failed. Please try again.");
    }
    setUploading(false);
  }

  async function handleSubmit() {
    setError("");
    setSuccess("");
    if (!title.trim()) {
      setError("Please enter item title");
      return;
    }
    if (!price || Number(price) <= 0) {
      setError("Please enter a valid price");
      return;
    }
    if (mode === "individual" && freshStatus !== "valid") {
      setError("Please enter a valid purchase date within 5 months");
      return;
    }
    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      const { error: err } = await supabase.from("items").insert({
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price),
        category,
        purchase_date: new Date().toISOString().split("T")[0],
        is_fresh: mode === "individual" && freshStatus === "valid",
        listing_mode: mode,
        location: location.trim(),
        seller_id: user.id,
        images,
      });
      if (err) throw err;
      setSuccess("Item listed! Redirecting…");
      setTimeout(() => router.push("/profile"), 1500);
    } catch (e: any) {
      setError(e.message || "Failed to list item.");
    }
    setLoading(false);
  }

  async function handleInfluencerSubmit() {
    setError("");
    setSuccess("");
    if (!images.length) {
      setError("Please upload at least one photo");
      return;
    }
    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      const { error: err } = await supabase.from("posts").insert({
        seller_id: user.id,
        type: "ootd",
        caption: caption.trim(),
        images,
        tag_store: tagStore.trim() || null,
        product_links: productLinks.filter((l) => l.trim()),
        is_approved: true,
      });
      if (err) throw err;
      setSuccess(
        `Post uploaded! Appearing in ${postType === "pins" ? "Pins grid" : "OOTD feed"}.`,
      );
      setTimeout(() => router.push("/profile"), 2000);
    } catch (e: any) {
      setError(e.message || "Upload failed.");
    }
    setLoading(false);
  }

  // ── styles ────────────────────────────────────
  const inp: React.CSSProperties = {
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
  const lbl: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#2B4C6D",
    marginBottom: "6px",
  };

  // ── shared photo uploader ─────────────────────
  function PhotoUploader() {
    return (
      <div>
        <label style={lbl}>Photos</label>
        <label
          style={{
            border: "2px dashed #C3D7EA",
            borderRadius: "16px",
            padding: "32px",
            display: "flex",
            flexDirection: "column" as const,
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
            background: "#F9FAFB",
          }}
        >
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
          <Upload size={28} color="#4173B0" />
          <div style={{ fontSize: "14px", fontWeight: 500, color: "#2B4C6D" }}>
            {uploading ? "Uploading…" : "Tap to add photos"}
          </div>
          <div style={{ fontSize: "12px", color: "#7A8FA3" }}>
            PNG, JPG up to 10MB
          </div>
        </label>
        {images.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginTop: "10px",
              flexWrap: "wrap" as const,
            }}
          >
            {images.map((url, i) => (
              <div key={i} style={{ position: "relative" as const }}>
                <img
                  src={url}
                  alt=""
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "10px",
                    objectFit: "cover" as const,
                  }}
                />
                <button
                  onClick={() =>
                    setImages((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  style={{
                    position: "absolute" as const,
                    top: "-6px",
                    right: "-6px",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    background: "#DC2626",
                    color: "#fff",
                    border: "none",
                    fontSize: "10px",
                    cursor: "pointer",
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  function ErrorSuccess() {
    return (
      <>
        {error && (
          <div
            style={{
              background: "#FEF2F2",
              border: "1px solid #FECACA",
              borderRadius: "10px",
              padding: "10px 14px",
              fontSize: "13px",
              color: "#DC2626",
            }}
          >
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div
            style={{
              background: "#ECFDF5",
              border: "1px solid #A7F3D0",
              borderRadius: "10px",
              padding: "10px 14px",
              fontSize: "13px",
              color: "#059669",
            }}
          >
            ✓ {success}
          </div>
        )}
      </>
    );
  }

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
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px 20px 80px",
        }}
      >
        {/* ── MODE SELECTOR ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "10px",
            marginBottom: "16px",
          }}
        >
          {/* Individual — always unlocked */}
          <div
            onClick={() => {
              setMode("individual");
              setError("");
            }}
            style={{
              borderRadius: "14px",
              padding: "16px",
              textAlign: "center",
              border:
                mode === "individual"
                  ? "2px solid #4173B0"
                  : "1.5px solid #E5E7EB",
              background: mode === "individual" ? "#EEF4FB" : "#fff",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            <div style={{ fontSize: "26px", marginBottom: "6px" }}>👤</div>
            <div
              style={{ fontSize: "12px", fontWeight: 700, color: "#2B4C6D" }}
            >
              Individual
            </div>
            <div
              style={{ fontSize: "10px", color: "#7A8FA3", marginTop: "3px" }}
            >
              Personal items
            </div>
          </div>

          {/* Business — locked until enabled */}
          <div
            onClick={() => {
              if (isBusiness) {
                setMode("business");
                setError("");
              }
            }}
            style={{
              borderRadius: "14px",
              padding: "16px",
              textAlign: "center",
              border:
                mode === "business"
                  ? "2px solid #4173B0"
                  : "1.5px solid #E5E7EB",
              background:
                mode === "business"
                  ? "#EEF4FB"
                  : isBusiness
                    ? "#fff"
                    : "#FAFAFA",
              cursor: isBusiness ? "pointer" : "not-allowed",
              opacity: isBusiness ? 1 : 0.65,
              transition: "all 0.15s",
            }}
          >
            <div style={{ fontSize: "26px", marginBottom: "6px" }}>🏪</div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: isBusiness ? "#2B4C6D" : "#9CA3AF",
              }}
            >
              Business
            </div>
            <div
              style={{
                fontSize: "10px",
                color: isBusiness ? "#7A8FA3" : "#9CA3AF",
                marginTop: "3px",
              }}
            >
              {isBusiness ? "Add to store" : "🔒 locked"}
            </div>
          </div>

          {/* Influencer — locked until enabled */}
          <div
            onClick={() => {
              if (isInfluencer) {
                setMode("influencer");
                setError("");
              }
            }}
            style={{
              borderRadius: "14px",
              padding: "16px",
              textAlign: "center",
              border:
                mode === "influencer"
                  ? "2px solid #4173B0"
                  : "1.5px solid #E5E7EB",
              background:
                mode === "influencer"
                  ? "#EEF4FB"
                  : isInfluencer
                    ? "#fff"
                    : "#FAFAFA",
              cursor: isInfluencer ? "pointer" : "not-allowed",
              opacity: isInfluencer ? 1 : 0.65,
              transition: "all 0.15s",
            }}
          >
            <div style={{ fontSize: "26px", marginBottom: "6px" }}>⭐</div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: isInfluencer ? "#2B4C6D" : "#9CA3AF",
              }}
            >
              Influencer
            </div>
            <div
              style={{
                fontSize: "10px",
                color: isInfluencer ? "#7A8FA3" : "#9CA3AF",
                marginTop: "3px",
              }}
            >
              {isInfluencer ? "Post OOTD/Pins" : "🔒 locked"}
            </div>
          </div>
        </div>

        {/* Unlock hint */}
        {(!isBusiness || !isInfluencer) && capsLoaded && (
          <div
            style={{
              background: "#EEF4FB",
              borderRadius: "12px",
              padding: "12px 16px",
              marginBottom: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              border: "0.5px solid rgba(65,115,176,0.2)",
            }}
          >
            <div
              style={{ fontSize: "12px", color: "#4173B0", fontWeight: 500 }}
            >
              Unlock Business or Influencer in Settings
            </div>
            <Link
              href="/settings"
              style={{
                background: "#fff",
                color: "#2B4C6D",
                border: "1.5px solid rgba(43,76,109,0.15)",
                borderRadius: "10px",
                padding: "7px 14px",
                fontSize: "12px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Go to Settings →
            </Link>
          </div>
        )}

        {/* ════════════════════════════════════
            INDIVIDUAL FORM
        ════════════════════════════════════ */}
        {mode === "individual" && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Freshness rule banner */}
            <div
              style={{
                background: "#EEF4FB",
                borderRadius: "14px",
                padding: "14px 18px",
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
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  5-month freshness rule
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#7A8FA3",
                    marginTop: "3px",
                    lineHeight: 1.6,
                  }}
                >
                  Your item must have been purchased within the last 5 months.
                </div>
              </div>
            </div>

            <PhotoUploader />

            <div>
              <label style={lbl}>Item title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="e.g. Pressed flower pillar candle"
                style={inp}
              />
            </div>

            <div>
              <label style={lbl}>Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ ...inp, cursor: "pointer" }}
              >
                {categories
                  .filter((c) => c.id !== "all")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.label}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label style={lbl}>Brand name</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                style={{ ...inp, cursor: "pointer" }}
              >
                <option value="">Select brand…</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={lbl}>Price (₹) *</label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                min="1"
                placeholder="Enter price"
                style={inp}
              />
            </div>

            <div>
              <label style={lbl}>Date of purchase *</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => checkDate(e.target.value)}
                max={new Date().toISOString().split("T")[0]}
                style={{
                  ...inp,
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
                    Great! This item qualifies to be listed.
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
                    This item is over 5 months old and cannot be listed.
                  </span>
                </div>
              )}
            </div>

            <div>
              <label style={lbl}>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Condition, material, size, why you bought it…"
                rows={4}
                style={{ ...inp, resize: "vertical" as any }}
              />
            </div>

            <div>
              <label style={lbl}>Your city</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                type="text"
                placeholder="e.g. Mumbai"
                style={inp}
              />
            </div>

            <ErrorSuccess />

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "#E5E7EB" : "#4173B0",
                color: loading ? "#9CA3AF" : "#fff",
                border: "none",
                borderRadius: "16px",
                padding: "16px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {loading ? "Listing…" : "List item on Ritzz →"}
            </button>
          </div>
        )}

        {/* ════════════════════════════════════
            BUSINESS FORM
        ════════════════════════════════════ */}
        {mode === "business" && isBusiness && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <PhotoUploader />

            <div>
              <label style={lbl}>Store name *</label>
              <input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                type="text"
                placeholder="e.g. Bloom Aesthetic Store"
                style={inp}
              />
            </div>

            <div>
              <label style={lbl}>Item title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="e.g. Pressed flower pillar candle"
                style={inp}
              />
            </div>

            <div>
              <label style={lbl}>Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ ...inp, cursor: "pointer" }}
              >
                {categories
                  .filter((c) => c.id !== "all")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.label}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label style={lbl}>Price (₹) *</label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                min="1"
                placeholder="Enter price"
                style={inp}
              />
            </div>

            <div>
              <label style={lbl}>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the item…"
                rows={4}
                style={{ ...inp, resize: "vertical" as any }}
              />
            </div>

            <div>
              <label style={lbl}>Your city</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                type="text"
                placeholder="e.g. Mumbai"
                style={inp}
              />
            </div>

            {/* Bulk upload divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{ flex: 1, height: "0.5px", background: "#E5E7EB" }}
              />
              <span
                style={{ fontSize: "12px", color: "#7A8FA3", fontWeight: 500 }}
              >
                or bulk upload
              </span>
              <div
                style={{ flex: 1, height: "0.5px", background: "#E5E7EB" }}
              />
            </div>

            <div
              style={{
                background: "#E8F5EE",
                borderRadius: "14px",
                padding: "16px",
                border: "0.5px solid rgba(43,122,75,0.2)",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#2B7A4B",
                  marginBottom: "10px",
                }}
              >
                📋 Bulk upload via Google Sheets
              </div>
              <input
                value={sheetLink}
                onChange={(e) => setSheetLink(e.target.value)}
                placeholder="Paste your Google Sheet link…"
                style={{ ...inp, marginBottom: "8px" }}
              />
              <div
                style={{
                  fontSize: "11px",
                  color: "#2B7A4B",
                  marginBottom: "12px",
                  lineHeight: 1.5,
                }}
              >
                Make sure your sheet is set to public access. Column format:
                title, price, category, description, city
              </div>
              <button
                style={{
                  width: "100%",
                  background: "#2B7A4B",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "13px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                Upload from Google Sheet →
              </button>
            </div>

            <ErrorSuccess />

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "#E5E7EB" : "#4173B0",
                color: loading ? "#9CA3AF" : "#fff",
                border: "none",
                borderRadius: "16px",
                padding: "16px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {loading ? "Listing…" : "List item →"}
            </button>
          </div>
        )}

        {/* ════════════════════════════════════
            INFLUENCER FORM
        ════════════════════════════════════ */}
        {mode === "influencer" && isInfluencer && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {/* Info banner */}
            <div
              style={{
                background: "#EEF4FB",
                borderRadius: "14px",
                padding: "14px 18px",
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
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  You'll get a unique link for your Instagram bio
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#7A8FA3",
                    marginTop: "3px",
                    lineHeight: 1.6,
                  }}
                >
                  Photos → OOTD feed or Pins grid · Earn affiliate on every sale
                </div>
              </div>
            </div>

            <PhotoUploader />

            {/* Post type */}
            <div>
              <label style={lbl}>Post type *</label>
              <div style={{ display: "flex", gap: "10px" }}>
                {(["ootd", "pins"] as const).map((pt) => (
                  <div
                    key={pt}
                    onClick={() => setPostType(pt)}
                    style={{
                      flex: 1,
                      padding: "14px 10px",
                      borderRadius: "14px",
                      textAlign: "center",
                      cursor: "pointer",
                      border: `2px solid ${postType === pt ? "#4173B0" : "#E5E7EB"}`,
                      background: postType === pt ? "#EEF4FB" : "#fff",
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ fontSize: "22px", marginBottom: "5px" }}>
                      {pt === "ootd" ? "👗" : "📌"}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#2B4C6D",
                      }}
                    >
                      {pt === "ootd" ? "OOTD" : "Pins"}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#7A8FA3",
                        marginTop: "2px",
                      }}
                    >
                      {pt === "ootd" ? "Outfit of the day" : "Influencer picks"}
                    </div>
                  </div>
                ))}
              </div>
              <p
                style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "5px" }}
              >
                {postType === "ootd"
                  ? "Will appear in OOTD feed"
                  : "Will appear in Pins grid"}
              </p>
            </div>

            <div>
              <label style={lbl}>Caption</label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Describe your look…"
                rows={3}
                style={{ ...inp, resize: "vertical" as any }}
              />
            </div>

            <div>
              <label style={lbl}>
                Tag store{" "}
                <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                  (optional)
                </span>
              </label>
              <input
                value={tagStore}
                onChange={(e) => setTagStore(e.target.value)}
                type="text"
                placeholder="@yourstorehandle"
                style={inp}
              />
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <label style={{ ...lbl, marginBottom: 0 }}>
                  Product links{" "}
                  <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                    (optional · max 5)
                  </span>
                </label>
                {productLinks.length < 5 && (
                  <button
                    type="button"
                    onClick={() => setProductLinks((prev) => [...prev, ""])}
                    style={{
                      background: "#EEF4FB",
                      color: "#4173B0",
                      border: "none",
                      borderRadius: "8px",
                      padding: "5px 12px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    + Add link
                  </button>
                )}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {productLinks.map((link, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "center",
                    }}
                  >
                    <input
                      value={link}
                      onChange={(e) => {
                        const updated = [...productLinks];
                        updated[i] = e.target.value;
                        setProductLinks(updated);
                      }}
                      type="url"
                      placeholder={`Product link ${i + 1}`}
                      style={{ ...inp, flex: 1 }}
                    />
                    {productLinks.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setProductLinks((prev) =>
                            prev.filter((_, idx) => idx !== i),
                          )
                        }
                        style={{
                          background: "#FEF2F2",
                          color: "#DC2626",
                          border: "none",
                          borderRadius: "8px",
                          padding: "10px 12px",
                          fontSize: "13px",
                          cursor: "pointer",
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <ErrorSuccess />

            <button
              onClick={handleInfluencerSubmit}
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "#E5E7EB" : "#4173B0",
                color: loading ? "#9CA3AF" : "#fff",
                border: "none",
                borderRadius: "16px",
                padding: "16px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {loading ? "Uploading…" : "Upload post →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
