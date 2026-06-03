"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/uploadImage";

const CATEGORIES_LIST = [
  { id: "fashion", label: "👗 Fashion" },
  { id: "accessories", label: "👜 Accessories" },
  { id: "skincare", label: "🌸 Skincare & Beauty" },
  { id: "home", label: "🏠 Home & Decor" },
  { id: "stationery", label: "📚 Stationery" },
  { id: "kfashion", label: "🇰🇷 K-Fashion" },
  { id: "trending", label: "✨ Trending" },
];

const BRANDS_BY_CATEGORY: Record<string, string[]> = {
  fashion: [
    "Newme",
    "Savana",
    "Bershka",
    "H&M",
    "Zara",
    "Hayd",
    "Invogue",
    "Westside",
    "Nike",
    "Nishorama",
    "Shein",
    "Other",
  ],
  accessories: [
    "Accessorize",
    "Aldo",
    "Claire's",
    "H&M",
    "Zara",
    "Mango",
    "Forever 21",
    "Miniso",
    "Other",
  ],
  skincare: [
    "Minimalist",
    "Dot & Key",
    "Plum",
    "Mamaearth",
    "The Ordinary",
    "Innisfree",
    "Laneige",
    "Cetaphil",
    "Other",
  ],
  home: [
    "IKEA",
    "H&M Home",
    "Zara Home",
    "Miniso",
    "Daiso",
    "Handmade",
    "Other",
  ],
  stationery: [
    "Muji",
    "Stabilo",
    "Pilot",
    "Faber-Castell",
    "Classmate",
    "Other",
  ],
  kfashion: [
    "Chuu",
    "Stylenanda",
    "8seconds",
    "Mixxmix",
    "Ader Error",
    "Other",
  ],
  trending: ["Newme", "Savana", "H&M", "Zara", "Shein", "Other"],
};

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
  const [receiptUrl, setReceiptUrl] = useState("");
  const [uploadingReceipt, setUploadingReceipt] = useState(false);
  // ── business only ─────────────────────────────
  const [storeName, setStoreName] = useState("");
  const [sheetLink, setSheetLink] = useState("");
  const [sizeChartUrl, setSizeChartUrl] = useState("");
  const [uploadingChart, setUploadingChart] = useState(false);
  const [hasSizeChart, setHasSizeChart] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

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
  async function handleReceiptUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingReceipt(true);
    try {
      const url = await uploadImage(file);
      setReceiptUrl(url);
    } catch {
      setError("Receipt upload failed");
    }
    setUploadingReceipt(false);
  }
  async function handleSizeChartUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingChart(true);
    try {
      const url = await uploadImage(file);
      setSizeChartUrl(url);
    } catch {
      setError("Size chart upload failed");
    }
    setUploadingChart(false);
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
        is_fresh: false,
        receipt_url: mode === "individual" ? receiptUrl : null,
        receipt_status: receiptUrl ? "pending" : "unverified",
        brand: brand || null,
        listing_mode: mode,
        location: location.trim(),
        seller_id: user.id,
        images,
        size_chart_url:
          mode === "business" && hasSizeChart ? sizeChartUrl : null,
        selected_sizes:
          mode === "business" && selectedSizes.length > 0
            ? selectedSizes
            : null,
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
              Go to Settings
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
              <label style={lbl}>
                Available sizes{" "}
                <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                  (optional)
                </span>
              </label>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap" as const,
                }}
              >
                {["XS", "S", "M", "L", "XL", "XXL", "Free Size"].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSizes((prev) =>
                        prev.includes(size)
                          ? prev.filter((s) => s !== size)
                          : [...prev, size],
                      )
                    }
                    style={{
                      padding: "6px 14px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      border: `1.5px solid ${selectedSizes.includes(size) ? "#2B4C6D" : "#E5E7EB"}`,
                      background: selectedSizes.includes(size)
                        ? "#2B4C6D"
                        : "#fff",
                      color: selectedSizes.includes(size) ? "#fff" : "#2B4C6D",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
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
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap" as const,
                }}
              >
                {CATEGORIES_LIST.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategory(cat.id);
                      setBrand("");
                    }}
                    style={{
                      padding: "7px 14px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      border: `1.5px solid ${category === cat.id ? "#2B4C6D" : "#E5E7EB"}`,
                      background: category === cat.id ? "#2B4C6D" : "#fff",
                      color: category === cat.id ? "#fff" : "#2B4C6D",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand — auto-shows based on category */}
            {category && BRANDS_BY_CATEGORY[category] && (
              <div>
                <label style={lbl}>
                  Brand{" "}
                  <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                    (optional)
                  </span>
                </label>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap" as const,
                  }}
                >
                  {BRANDS_BY_CATEGORY[category].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBrand((prev) => (prev === b ? "" : b))}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "11px",
                        border: `1.5px solid ${brand === b ? "#EB8861" : "#E5E7EB"}`,
                        background: brand === b ? "#EB8861" : "#fff",
                        color: brand === b ? "#fff" : "#2B4C6D",
                        cursor: "pointer",
                        fontFamily: "DM Sans, sans-serif",
                        transition: "all 0.15s",
                      }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}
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
              <label style={lbl}>
                Proof of purchase
                <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                  {" "}
                  (optional — gets you a verified badge)
                </span>
              </label>
              <label
                style={{
                  display: "flex",
                  flexDirection: "column" as const,
                  alignItems: "center",
                  gap: "8px",
                  border: `2px dashed ${receiptUrl ? "#16a34a" : "#C3D7EA"}`,
                  borderRadius: "12px",
                  padding: "20px",
                  cursor: "pointer",
                  background: receiptUrl ? "#F0FDF4" : "#fff",
                  transition: "all 0.2s",
                }}
              >
                {receiptUrl ? (
                  <>
                    <img
                      src={receiptUrl}
                      alt="Receipt"
                      style={{
                        maxHeight: "120px",
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                    />
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#16a34a",
                        fontWeight: 600,
                      }}
                    >
                      ✓ Receipt uploaded · pending verification
                    </span>
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: "28px" }}>🧾</span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#4173B0",
                        fontWeight: 500,
                      }}
                    >
                      {uploadingReceipt
                        ? "Uploading…"
                        : "Upload bill, receipt or order screenshot"}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#7A8FA3",
                        textAlign: "center" as const,
                        lineHeight: 1.5,
                      }}
                    >
                      We'll verify it manually · JPG, PNG
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleReceiptUpload}
                  style={{ display: "none" }}
                />
              </label>
              {receiptUrl && (
                <button
                  type="button"
                  onClick={() => setReceiptUrl("")}
                  style={{
                    marginTop: "6px",
                    background: "none",
                    border: "none",
                    color: "#DC2626",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  Remove receipt
                </button>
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
              {loading ? "Listing…" : "List item on Ritzz"}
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
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap" as const,
                }}
              >
                {CATEGORIES_LIST.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    style={{
                      padding: "7px 14px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      border: `1.5px solid ${category === cat.id ? "#2B4C6D" : "#E5E7EB"}`,
                      background: category === cat.id ? "#2B4C6D" : "#fff",
                      color: category === cat.id ? "#fff" : "#2B4C6D",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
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
            {/* Size selector */}
            <div>
              <label style={lbl}>
                Available sizes{" "}
                <span style={{ color: "#7A8FA3", fontWeight: 400 }}>
                  (optional)
                </span>
              </label>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap" as const,
                  marginTop: "4px",
                }}
              >
                {["XS", "S", "M", "L", "XL", "XXL", "Free Size"].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSizes((prev) =>
                        prev.includes(size)
                          ? prev.filter((s) => s !== size)
                          : [...prev, size],
                      )
                    }
                    style={{
                      padding: "7px 16px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      border: `1.5px solid ${selectedSizes.includes(size) ? "#2B4C6D" : "#E5E7EB"}`,
                      background: selectedSizes.includes(size)
                        ? "#2B4C6D"
                        : "#fff",
                      color: selectedSizes.includes(size) ? "#fff" : "#2B4C6D",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            {/* Size chart toggle */}
            <div
              style={{
                background: "#F9FAFB",
                borderRadius: "14px",
                padding: "14px 16px",
                border: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: hasSizeChart ? "12px" : "0",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#2B4C6D",
                    }}
                  >
                    📏 Size chart
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#7A8FA3",
                      marginTop: "2px",
                    }}
                  >
                    Upload a size chart so buyers can order correctly
                  </div>
                </div>
                <div
                  onClick={() => setHasSizeChart(!hasSizeChart)}
                  style={{
                    width: "42px",
                    height: "24px",
                    borderRadius: "12px",
                    background: hasSizeChart
                      ? "#4173B0"
                      : "rgba(43,76,109,0.15)",
                    position: "relative",
                    cursor: "pointer",
                    transition: "background 0.2s",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "2px",
                      left: hasSizeChart ? "20px" : "2px",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "#fff",
                      transition: "left 0.2s",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                    }}
                  />
                </div>
              </div>

              {hasSizeChart && (
                <div>
                  <label
                    style={{
                      display: "flex",
                      flexDirection: "column" as const,
                      alignItems: "center",
                      gap: "8px",
                      border: "2px dashed #C3D7EA",
                      borderRadius: "12px",
                      padding: "20px",
                      cursor: "pointer",
                      background: "#fff",
                    }}
                  >
                    {sizeChartUrl ? (
                      <img
                        src={sizeChartUrl}
                        alt="Size chart"
                        style={{
                          width: "100%",
                          maxHeight: "200px",
                          objectFit: "contain",
                          borderRadius: "8px",
                        }}
                      />
                    ) : (
                      <>
                        <span style={{ fontSize: "28px" }}>📏</span>
                        <span
                          style={{
                            fontSize: "13px",
                            color: "#4173B0",
                            fontWeight: 500,
                          }}
                        >
                          {uploadingChart
                            ? "Uploading…"
                            : "Tap to upload size chart"}
                        </span>
                        <span style={{ fontSize: "11px", color: "#7A8FA3" }}>
                          JPG or PNG
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSizeChartUpload}
                      style={{ display: "none" }}
                    />
                  </label>
                  {sizeChartUrl && (
                    <button
                      onClick={() => setSizeChartUrl("")}
                      style={{
                        marginTop: "8px",
                        background: "none",
                        border: "none",
                        color: "#DC2626",
                        fontSize: "12px",
                        cursor: "pointer",
                        fontFamily: "DM Sans, sans-serif",
                      }}
                    >
                      Remove chart
                    </button>
                  )}
                </div>
              )}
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
                Upload from Google Sheet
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
              {loading ? "Listing…" : "List item "}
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
                    Add link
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
              {loading ? "Uploading…" : "Upload post"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
