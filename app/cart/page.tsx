"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }

      const { data, error } = await supabase
        .from("cart_items")
        .select(
          "*, items(id, title, price, images, profiles:seller_id(handle))",
        )
        .eq("user_id", user.id);

      if (error) console.error("Cart load error:", error.message);
      setItems(data || []);
      setLoading(false);
    }
    load();
  }, []);

  async function removeFromCart(cartItemId: string) {
    await supabase.from("cart_items").delete().eq("id", cartItemId);
    setItems((prev) => prev.filter((i) => i.id !== cartItemId));
  }

  const subtotal = items.reduce(
    (sum, i) => sum + Number(i.items?.price || 0),
    0,
  );

  const inp: React.CSSProperties = {
    fontFamily: "DM Sans, sans-serif",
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
        Loading cart…
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "80px",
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
          }}
        >
          Cart {items.length > 0 && `(${items.length})`}
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🛒</div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#2B4C6D",
                marginBottom: "6px",
              }}
            >
              Your cart is empty
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#7A8FA3",
                marginBottom: "20px",
              }}
            >
              Browse items and add them to your cart
            </div>
            <Link
              href="/"
              style={{
                background: "#4173B0",
                color: "#fff",
                borderRadius: "12px",
                padding: "12px 24px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Browse items →
            </Link>
          </div>
        ) : (
          <>
            {/* Cart items */}
            <div
              style={{
                background: "#fff",
                borderRadius: "18px",
                border: "1px solid rgba(43,76,109,0.06)",
                overflow: "hidden",
                marginBottom: "14px",
              }}
            >
              {items.map((ci, i) => {
                const item = ci.items;
                if (!item) return null;
                return (
                  <div
                    key={ci.id}
                    style={{
                      display: "flex",
                      gap: "12px",
                      padding: "14px 16px",
                      borderTop:
                        i > 0 ? "1px solid rgba(43,76,109,0.04)" : "none",
                      alignItems: "center",
                    }}
                  >
                    {/* Image */}
                    <Link
                      href={`/item/${item.id}`}
                      style={{ textDecoration: "none", flexShrink: 0 }}
                    >
                      <div
                        style={{
                          width: "64px",
                          height: "64px",
                          borderRadius: "10px",
                          background: "#F3F4F6",
                          overflow: "hidden",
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
                          <span style={{ fontSize: "28px" }}>📦</span>
                        )}
                      </div>
                    </Link>
                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#2B4C6D",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#7A8FA3",
                          marginTop: "2px",
                        }}
                      >
                        @{item.profiles?.handle}
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#4173B0",
                          marginTop: "4px",
                        }}
                      >
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </div>
                    </div>
                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(ci.id)}
                      style={{
                        background: "#FEF2F2",
                        color: "#DC2626",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div
              style={{
                background: "#fff",
                borderRadius: "18px",
                border: "1px solid rgba(43,76,109,0.06)",
                padding: "16px",
                marginBottom: "14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "#7A8FA3",
                  marginBottom: "8px",
                }}
              >
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "#7A8FA3",
                  marginBottom: "12px",
                }}
              >
                <span>Delivery</span>
                <span style={{ color: "#16a34a", fontWeight: 600 }}>Free</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#2B4C6D",
                  paddingTop: "10px",
                  borderTop: "1px solid rgba(43,76,109,0.06)",
                }}
              >
                <span>Total</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={() => router.push(`/checkout?from=cart`)}
              style={{
                width: "100%",
                padding: "15px",
                borderRadius: "18px",
                background: "#EB8861",
                color: "#fff",
                border: "none",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Checkout → Pay ₹{subtotal.toLocaleString("en-IN")}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
