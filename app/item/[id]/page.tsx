"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { formatPrice, timeAgo } from "@/lib/utils";

function ItemGallery({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);
  const startX = useRef(0);

  function onTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 40 && current < images.length - 1) setCurrent((c) => c + 1);
    if (diff < -40 && current > 0) setCurrent((c) => c - 1);
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background: "#F9FAFB",
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        style={{
          display: "flex",
          transform: `translateX(-${current * 100}%)`,
          transition: "transform 0.3s ease",
        }}
      >
        {images.map((url, i) => (
          <img
            key={i}
            src={url}
            alt={`Photo ${i + 1}`}
            draggable={false}
            style={{
              width: "100%",
              flexShrink: 0,
              height: "auto",
              maxHeight: "600px",
              objectFit: "contain",
              objectPosition: "center center",
              display: "block",
              background: "#F9FAFB",
            }}
          />
        ))}
      </div>

      {current > 0 && (
        <button
          onClick={() => setCurrent((c) => c - 1)}
          style={{
            position: "absolute",
            left: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          }}
        >
          ‹
        </button>
      )}
      {current < images.length - 1 && (
        <button
          onClick={() => setCurrent((c) => c + 1)}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          }}
        >
          ›
        </button>
      )}
      {images.length > 1 && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: "rgba(0,0,0,0.45)",
            color: "#fff",
            borderRadius: "12px",
            padding: "4px 10px",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          {current + 1} / {images.length}
        </div>
      )}
      {images.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "5px",
          }}
        >
          {images.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? "20px" : "7px",
                height: "7px",
                borderRadius: "4px",
                background: i === current ? "#fff" : "rgba(255,255,255,0.55)",
                transition: "all 0.25s",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
export default function ItemPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [item, setItem] = useState<any>(null);
  const [seller, setSeller] = useState<any>(null);
  const [storeData, setStoreData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [hearted, setHearted] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    async function load() {
      if (!id || id === "demo") {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("items")
        .select(
          "*, profiles:seller_id(id, name, handle, avatar_url, is_business)",
        )
        .eq("id", id)
        .single();
      // selected_sizes and size_chart_url are included via * selector
      if (data && !error) {
        setItem(data);
        setSeller(data.profiles);

        // If THIS ITEM was listed as business mode, fetch store data
        if (data.listing_mode === "business") {
          const { data: store } = await supabase
            .from("stores")
            .select("name, bio, avatar_url, handle")
            .eq("seller_id", data.seller_id)
            .single();
          if (store) setStoreData(store);
        }
      }
      setLoading(false);
    }
    load();
  }, [id]);

  if (!item)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "DM Sans, sans-serif",
          gap: "10px",
          textAlign: "center",
          padding: "24px",
          background: "#F9FAFB",
        }}
      >
        <div style={{ fontSize: "48px" }}>📦</div>
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#2B4C6D" }}>
          Item not found
        </div>
        <p style={{ fontSize: "13px", color: "#7A8FA3" }}>
          This item may have been removed or sold.
        </p>
        <Link
          href="/"
          style={{
            color: "#4173B0",
            fontSize: "13px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          ← Browse more items
        </Link>
      </div>
    );
  const d = item;
  const sellerName = seller?.name || "Ritzz Seller";
  const sellerHandle = seller?.handle || "ritzz";
  const images = d.images?.length ? d.images : [];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "120px",
      }}
    >
      {/* Sticky navbar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: "60px",
          background: "rgba(249,250,251,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(43,76,109,0.06)",
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: "10px",
        }}
      >
        <button
          onClick={() => router.back()}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(43,76,109,0.05)",
            border: "1px solid rgba(43,76,109,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#2B4C6D",
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <div style={{ flex: 1 }} />
        <button
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "rgba(43,76,109,0.05)",
            border: "1px solid rgba(43,76,109,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Share2 size={17} color="#2B4C6D" />
        </button>
        <button
          onClick={async () => {
            const {
              data: { user },
            } = await supabase.auth.getUser();
            if (!user) {
              router.push("/auth");
              return;
            }
            if (!hearted) {
              const { error } = await supabase
                .from("saved_items")
                .insert({ user_id: user.id, item_id: d.id });
              if (error) console.error("Save error:", error.message);
            } else {
              await supabase
                .from("saved_items")
                .delete()
                .eq("user_id", user.id)
                .eq("item_id", d.id);
            }
            setHearted(!hearted);
          }}
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: hearted ? "#FEF2F2" : "rgba(43,76,109,0.05)",
            border: `1px solid ${hearted ? "#FECACA" : "rgba(43,76,109,0.10)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          {hearted ? "❤️" : "♡"}
        </button>
      </div>

      {/* Image gallery */}
      <div style={{ width: "100%", background: d.bg || "#F3F4F6" }}>
        {d.images && d.images.length > 0 ? (
          <ItemGallery images={d.images} />
        ) : (
          <div
            style={{
              width: "100%",
              flexShrink: 0,
              height: "auto",
              maxHeight: "680px",
              objectFit: "contain",
              objectPosition: "center center",
              display: "block",
              background: "#F9FAFB",
            }}
          >
            {d.emoji || "📦"}
          </div>
        )}
      </div>

      {/* Detail body */}
      <div
        style={{ padding: "18px 20px", maxWidth: "600px", margin: "0 auto" }}
      >
        {/* Title */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            fontSize: "26px",
            color: "#2B4C6D",
            lineHeight: 1.25,
            marginBottom: "6px",
          }}
        >
          {d.title}
        </h1>

        {/* Price */}
        <div
          style={{
            fontSize: "26px",
            fontWeight: 600,
            color: "#4173B0",
            marginBottom: "16px",
          }}
        >
          {formatPrice ? formatPrice(d.price) : `₹${d.price}`}
        </div>

        {/* Freshness badge — only individual listings with is_fresh true */}
        {d.is_fresh === true && d.listing_mode !== "business" && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              padding: "7px 13px",
              borderRadius: "8px",
              background: "#f0fdf4",
              border: "1px solid #bbf7d0",
              fontSize: "12px",
              color: "#16a34a",
              fontWeight: 500,
              marginBottom: "16px",
            }}
          >
            ✓ Purchased within 5 months — freshness guaranteed
          </div>
        )}

        {/* Seller tile — Individual vs Business */}
        {d.listing_mode === "business" && storeData ? (
          // ── BUSINESS: show store name + avatar, link to store ──
          <Link
            href={`/store/${sellerHandle}`}
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "13px 15px",
                background: "#F9FAFB",
                borderRadius: "12px",
                marginBottom: "16px",
                border: "1px solid rgba(43,76,109,0.10)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#EEF4FB")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#F9FAFB")
              }
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#4173B0",
                  overflow: "hidden",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {storeData.avatar_url ? (
                  <img
                    src={storeData.avatar_url}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  storeData.name?.[0]?.toUpperCase()
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  {storeData.name}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#7A8FA3",
                    marginTop: "1px",
                  }}
                >
                  Visit store
                </div>
              </div>
              <div style={{ color: "#7A8FA3", fontSize: "18px" }}>›</div>
            </div>
          </Link>
        ) : (
          // ── INDIVIDUAL: show name only, no handle, link to public profile ──
          <Link href={`/u/${sellerHandle}`} style={{ textDecoration: "none" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "13px 15px",
                background: "#F9FAFB",
                borderRadius: "12px",
                marginBottom: "16px",
                border: "1px solid rgba(43,76,109,0.10)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#EEF4FB")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#F9FAFB")
              }
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#4173B0",
                  overflow: "hidden",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                {seller?.avatar_url ? (
                  <img
                    src={seller.avatar_url}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  sellerName[0]?.toUpperCase()
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  {sellerName}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#7A8FA3",
                    marginTop: "1px",
                  }}
                >
                  View profile
                </div>
              </div>
              <div style={{ color: "#7A8FA3", fontSize: "18px" }}>›</div>
            </div>
          </Link>
        )}

        {/* Description */}
        <p
          style={{
            fontSize: "13px",
            color: "#7A8FA3",
            lineHeight: 1.7,
            marginBottom: "16px",
          }}
        >
          {d.description || "No description provided."}
        </p>

        {/* Size selector + quantity — only for business items with sizes */}
        {d.listing_mode === "business" && (
          <div style={{ marginBottom: "20px" }}>
            {/* Size selector */}
            {d.selected_sizes && d.selected_sizes.length > 0 && (
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#2B4C6D",
                      letterSpacing: "0.5px",
                    }}
                  >
                    SELECT SIZE
                  </div>
                  {d.size_chart_url && (
                    <button
                      onClick={() => setShowSizeChart(true)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "12px",
                        color: "#4173B0",
                        fontWeight: 600,
                        fontFamily: "DM Sans, sans-serif",
                        textDecoration: "underline",
                      }}
                    >
                      Size Chart
                    </button>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap" as const,
                  }}
                >
                  {d.selected_sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "22px",
                        border: `1.5px solid ${selectedSize === size ? "#2B4C6D" : "#E5E7EB"}`,
                        background: selectedSize === size ? "#2B4C6D" : "#fff",
                        color: selectedSize === size ? "#fff" : "#2B4C6D",
                        fontSize: "13px",
                        fontWeight: 500,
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
            )}

            {/* Quantity */}
            <div style={{ marginBottom: "8px" }}>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#2B4C6D",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                }}
              >
                QUANTITY
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px 0 0 8px",
                    border: "1.5px solid #E5E7EB",
                    borderRight: "none",
                    background: "#fff",
                    fontSize: "18px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#2B4C6D",
                    fontWeight: 500,
                  }}
                >
                  −
                </button>
                <div
                  style={{
                    width: "44px",
                    height: "36px",
                    border: "1.5px solid #E5E7EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "0 8px 8px 0",
                    border: "1.5px solid #E5E7EB",
                    borderLeft: "none",
                    background: "#fff",
                    fontSize: "18px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#2B4C6D",
                    fontWeight: 500,
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Size chart modal */}
        {showSizeChart && d.size_chart_url && (
          <div
            onClick={() => setShowSizeChart(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 500,
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            <div
              style={{ position: "relative", maxWidth: "500px", width: "100%" }}
            >
              <button
                onClick={() => setShowSizeChart(false)}
                style={{
                  position: "absolute",
                  top: "-14px",
                  right: "-14px",
                  zIndex: 2,
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#fff",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
              <img
                src={d.size_chart_url}
                alt="Size chart"
                onClick={(e) => e.stopPropagation()}
                style={{
                  width: "100%",
                  borderRadius: "16px",
                  display: "block",
                }}
              />
            </div>
          </div>
        )}
        {/* CTA buttons */}
        <button
          onClick={async () => {
            const {
              data: { user },
            } = await supabase.auth.getUser();
            if (!user) {
              router.push("/auth");
              return;
            }
            router.push(
              `/checkout?item=${d.id}&qty=${quantity}&size=${selectedSize}`,
            );
          }}
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "18px",
            background: "#EB8861",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 600,
            border: "none",
            cursor: "pointer",
            marginBottom: "10px",
            transition: "background 0.18s",
            fontFamily: "DM Sans, sans-serif",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#d97550")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#EB8861")}
        >
          Buy now — ₹{(Number(d.price) * quantity).toLocaleString("en-IN")}
          {quantity > 1 &&
            ` (${quantity} × ₹${Number(d.price).toLocaleString("en-IN")})`}
        </button>

        <button
          onClick={async () => {
            const {
              data: { user },
            } = await supabase.auth.getUser();
            if (!user) {
              router.push("/auth");
              return;
            }
            await supabase
              .from("cart_items")
              .upsert(
                { user_id: user.id, item_id: d.id },
                { onConflict: "user_id,item_id" },
              );
            setAdded(true);
          }}
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: "18px",
            border: `1.5px solid ${added ? "#2B7A4B" : "#4173B0"}`,
            color: added ? "#2B7A4B" : "#4173B0",
            fontSize: "14px",
            fontWeight: 500,
            background: "transparent",
            cursor: "pointer",
            transition: "all 0.18s",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {added ? "✓ Added to cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
