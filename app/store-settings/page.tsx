"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/uploadImage";

import { Suspense } from "react";

function StoreSettingsContent() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const searchParams = useSearchParams();
  const [ordersView, setOrdersView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [handle, setHandle] = useState("");
  const [storeId, setStoreId] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [themeColor, setThemeColor] = useState("#2B4C6D");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }

      // ── Load from STORES table ──
      const { data: store, error: storeErr } = await supabase
        .from("stores")
        .select("*")
        .eq("seller_id", user.id)
        .single();

      if (storeErr) {
        console.error("Store load error:", storeErr.message);
      }

      if (store) {
        setStoreId(store.id);
        setName(store.name || "");
        setBio(store.bio || "");
        setAvatarUrl(store.avatar_url || "");
        setHandle(store.handle || "");
        setThemeColor(store.theme_color || "#2B4C6D");
      }

      // ── Load items for this seller ──
      const { data: storeItems, error: itemsErr } = await supabase
        .from("items")
        .select("*")
        .eq("seller_id", user.id)
        .eq("is_removed", false)
        .order("listed_at", { ascending: false });
      if (itemsErr) console.error("Items load error:", itemsErr.message);
      setItems(storeItems || []);

      // Load orders for this seller
      const { data: ordersData } = await supabase
        .from("orders")
        .select("*, items(id, title, images, price), profiles:buyer_id(name)")
        .eq("seller_id", user.id)
        .order("created_at", { ascending: false });
      setOrders(ordersData || []);
      if (searchParams.get("view") === "orders") setOrdersView(true);
      setLoading(false);
    }
    load();
  }, []);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setAvatarUrl(url);
    } catch {
      setError("Image upload failed");
    }
    setUploading(false);
  }
  async function updateOrderStatus(orderId: string, newStatus: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);
    if (!error) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
      );
    }
  }
  async function saveStore() {
    setError("");
    setSuccess("");
    if (!name.trim()) {
      setError("Store name is required");
      return;
    }
    if (!storeId) {
      setError("Store not found — please contact support");
      return;
    }
    setSaving(true);

    // Update stores table
    const { error: err } = await supabase
      .from("stores")
      .update({
        name: name.trim(),
        bio: bio.trim(),
        avatar_url: avatarUrl,
        handle: handle.trim(),
        theme_color: themeColor,
      })
      .eq("id", storeId);

    if (err) {
      setError(err.message);
      setSaving(false);
      return;
    }

    // Also update profiles.handle so store URL stays consistent
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from("profiles")
        .update({ handle: handle.trim() })
        .eq("id", user.id);
    }

    setSuccess("Store updated!");
    setTimeout(() => setSuccess(""), 3000);
    setSaving(false);
  }

  async function removeItem(itemId: string) {
    if (
      !confirm(
        "Remove this listing? It will no longer appear on the homepage or your store.",
      )
    )
      return;
    const { error: err } = await supabase
      .from("items")
      .update({ is_removed: true })
      .eq("id", itemId);

    if (err) {
      setError("Failed to remove item: " + err.message);
      return;
    }
    // Remove from local state immediately
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }

  async function toggleSoldStatus(itemId: string, currentStatus: boolean) {
    const { error: err } = await supabase
      .from("items")
      .update({ is_sold: !currentStatus })
      .eq("id", itemId);

    if (err) {
      setError("Failed to update: " + err.message);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === itemId ? { ...i, is_sold: !currentStatus } : i,
      ),
    );
  }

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

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#7A8FA3",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        Loading…
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "60px",
      }}
    >
      {/* Header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: "60px",
          background: "rgba(249,250,251,0.96)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(43,76,109,0.06)",
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: "12px",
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
          }}
        >
          <ArrowLeft size={18} color="#2B4C6D" />
        </button>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
            flex: 1,
          }}
        >
          Store settings
        </span>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {handle && (
            <Link
              href={`/store/${handle}`}
              style={{
                fontSize: "12px",
                color: "#4173B0",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View store
            </Link>
          )}
        </div>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {/* ── STORE PROFILE ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            border: "1px solid rgba(43,76,109,0.06)",
            padding: "20px",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "#7A8FA3",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              marginBottom: "16px",
            }}
          >
            Store profile
          </div>

          {/* Avatar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                background: "#EB8861",
                overflow: "hidden",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                color: "#fff",
                fontWeight: 700,
                border: "2px solid #E5E7EB",
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                name[0]?.toUpperCase() || "S"
              )}
            </div>
            <div>
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#EEF4FB",
                  color: "#4173B0",
                  border: "1.5px solid #B5D4F4",
                  borderRadius: "10px",
                  padding: "8px 14px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Upload size={13} />
                {uploading ? "Uploading…" : "Change photo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  style={{ display: "none" }}
                />
              </label>
              <div
                style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "5px" }}
              >
                JPG or PNG · shown on your store page
              </div>
            </div>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <label style={lbl}>Store theme colour</label>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  flexWrap: "wrap" as const,
                }}
              >
                {[
                  "#2B4C6D",
                  "#EB8861",
                  "#EABCB5",
                  "#4173B0",
                  "#EDCE7A",
                  "#16a34a",
                  "#7C3AED",
                  "#DC2626",
                  "#0F172A",
                  "#BE185D",
                ].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setThemeColor(color)}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: color,
                      border: "none",
                      cursor: "pointer",
                      outline:
                        themeColor === color ? `3px solid ${color}` : "none",
                      outlineOffset: "2px",
                      boxShadow:
                        themeColor === color
                          ? `0 0 0 2px #fff, 0 0 0 4px ${color}`
                          : "0 1px 4px rgba(0,0,0,0.15)",
                      transition: "all 0.15s",
                      flexShrink: 0,
                    }}
                  />
                ))}
                <input
                  type="color"
                  value={themeColor}
                  onChange={(e) => setThemeColor(e.target.value)}
                  title="Custom colour"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "2px solid #E5E7EB",
                    cursor: "pointer",
                    padding: "2px",
                    background: "none",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "32px",
                    borderRadius: "8px",
                    background: `linear-gradient(90deg, ${themeColor}, ${themeColor}88)`,
                  }}
                />
              </div>
              <div
                style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "4px" }}
              >
                This colour shows as your store background
              </div>
            </div>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bloom & Co."
              style={inp}
            />
          </div>
          <div>
            <label style={lbl}>Store bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell buyers about your store — what you sell, your style, location…"
              rows={3}
              style={{ ...inp, resize: "vertical" as any }}
            />
          </div>
          <div>
            <label style={lbl}>Store handle</label>
            <div style={{ position: "relative" }}>
              <input
                value={handle}
                onChange={async (e) => {
                  const newHandle = e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "");
                  setHandle(newHandle);
                }}
                placeholder="yourstorehandle"
                style={{ ...inp, paddingLeft: "14px" }}
              />
            </div>
            {handle && (
              <div
                style={{
                  fontSize: "11px",
                  color: "#4173B0",
                  marginTop: "5px",
                }}
              >
                Your store → ritzz.app/store/@{handle}
              </div>
            )}
            <div
              style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "3px" }}
            >
              Only lowercase letters and numbers · no spaces
            </div>
          </div>

          {error && (
            <div
              style={{
                background: "#FEF2F2",
                border: "1px solid #FECACA",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "13px",
                color: "#DC2626",
                marginTop: "14px",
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
                marginTop: "14px",
              }}
            >
              ✓ {success}
            </div>
          )}

          <button
            onClick={saveStore}
            disabled={saving}
            style={{
              width: "100%",
              marginTop: "16px",
              background: saving ? "#E5E7EB" : "#4173B0",
              color: saving ? "#9CA3AF" : "#fff",
              border: "none",
              borderRadius: "14px",
              padding: "14px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: saving ? "not-allowed" : "pointer",
              fontFamily: "DM Sans, sans-serif",
            }}
          >
            {saving ? "Saving…" : "Save store profile"}
          </button>
        </div>

        {/* ── MANAGE LISTINGS ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            border: "1px solid rgba(43,76,109,0.06)",
            overflow: "hidden",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              padding: "16px 20px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(43,76,109,0.06)",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Manage listings
              </div>
              <div
                style={{ fontSize: "12px", color: "#7A8FA3", marginTop: "2px" }}
              >
                {items.length} item{items.length !== 1 ? "s" : ""} · removed
                items disappear from homepage
              </div>
            </div>
            <Link
              href="/sell"
              style={{
                background: "#4173B0",
                color: "#fff",
                borderRadius: "10px",
                padding: "8px 14px",
                fontSize: "12px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Add item
            </Link>
          </div>

          {items.length === 0 ? (
            <div style={{ padding: "32px", textAlign: "center" }}>
              <div style={{ fontSize: "36px", marginBottom: "10px" }}>📦</div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  marginBottom: "6px",
                }}
              >
                No listings yet
              </div>
              <Link
                href="/sell"
                style={{
                  color: "#4173B0",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                List your first item
              </Link>
            </div>
          ) : (
            items.map((item, i) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  borderTop: i > 0 ? "1px solid rgba(43,76,109,0.04)" : "none",
                }}
              >
                {/* Thumbnail */}
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "10px",
                    background: "#F3F4F6",
                    overflow: "hidden",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.images?.[0] ? (
                    <img
                      src={item.images[0]}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: "22px" }}>📦</span>
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#2B4C6D",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#4173B0",
                      marginTop: "2px",
                    }}
                  >
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "3px",
                      fontSize: "9px",
                      fontWeight: 600,
                      padding: "2px 7px",
                      borderRadius: "5px",
                      background: item.is_sold ? "#FEF2F2" : "#ECFDF5",
                      color: item.is_sold ? "#DC2626" : "#15803D",
                    }}
                  >
                    {item.is_sold ? "Sold" : "Active"}
                  </span>
                </div>

                {/* Actions */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    flexShrink: 0,
                  }}
                >
                  <button
                    onClick={() => toggleSoldStatus(item.id, item.is_sold)}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "7px",
                      background: item.is_sold ? "#ECFDF5" : "#FEF9C3",
                      color: item.is_sold ? "#15803D" : "#854D0E",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      whiteSpace: "nowrap" as const,
                    }}
                  >
                    {item.is_sold ? "Relist" : "Mark sold"}
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "7px",
                      background: "#FEF2F2",
                      color: "#DC2626",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function StoreSettingsPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#7A8FA3",
          }}
        >
          Loading…
        </div>
      }
    >
      <StoreSettingsContent />
    </Suspense>
  );
}
