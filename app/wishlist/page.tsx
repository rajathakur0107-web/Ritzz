"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function WishlistPage() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);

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
        .from("saved_items")
        .select(
          `
          user_id,
          item_id,
          items:item_id (
            id,
            title,
            price,
            images,
            is_sold,
            profiles:seller_id ( handle )
          )
        `,
        )
        .eq("user_id", user.id);

      console.log("Wishlist data:", data, "Error:", error);

      if (error) console.error("Wishlist load error:", error.message);
      setItems(data || []);
      setLoading(false);
    }
    load();
  }, []);

  async function removeFromWishlist(itemId: string) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    await supabase
      .from("saved_items")
      .delete()
      .eq("user_id", user.id)
      .eq("item_id", itemId);
    setItems((prev) => prev.filter((i) => i.item_id !== itemId));
  }

  async function addToCart(itemId: string, savedItemId: string) {
    setAddingToCart(itemId);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.push("/auth");
      return;
    }

    // Check if already in cart
    const { data: existing } = await supabase
      .from("cart_items")
      .select("id")
      .eq("user_id", user.id)
      .eq("item_id", itemId)
      .single();

    if (!existing) {
      await supabase
        .from("cart_items")
        .insert({ user_id: user.id, item_id: itemId });
    }
    setAddingToCart(null);
    router.push("/cart");
  }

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
        Loading saved items…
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
          Saved items {items.length > 0 && `(${items.length})`}
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🤍</div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#2B4C6D",
                marginBottom: "6px",
              }}
            >
              No saved items yet
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#7A8FA3",
                marginBottom: "20px",
              }}
            >
              Tap the heart on any item to save it here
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "12px",
            }}
          >
            {items.map((si) => {
              const item = si.items;
              if (!item) return null;
              return (
                <div
                  key={si.item_id}
                  style={{
                    background: "#fff",
                    borderRadius: "16px",
                    border: "0.5px solid rgba(43,76,109,0.07)",
                    overflow: "hidden",
                  }}
                >
                  <Link
                    href={`/item/${item.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "1",
                        background: "#F3F4F6",
                        overflow: "hidden",
                        position: "relative",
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
                            opacity: item.is_sold ? 0.5 : 1,
                          }}
                        />
                      ) : (
                        <span style={{ fontSize: "40px" }}>📦</span>
                      )}
                      {item.is_sold && (
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <div
                            style={{
                              background: "rgba(220,38,38,0.85)",
                              color: "#fff",
                              fontWeight: 700,
                              fontSize: "11px",
                              padding: "4px 10px",
                              borderRadius: "20px",
                            }}
                          >
                            SOLD
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                  <div style={{ padding: "10px 12px 12px" }}>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#2B4C6D",
                        marginBottom: "4px",
                        lineHeight: 1.4,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical" as any,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#4173B0",
                        marginBottom: "8px",
                      }}
                    >
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </div>
                    <div style={{ display: "flex", gap: "6px" }}>
                      {!item.is_sold && (
                        <button
                          onClick={() => addToCart(item.id, si.item_id)}
                          disabled={addingToCart === item.id}
                          style={{
                            flex: 1,
                            padding: "7px",
                            borderRadius: "8px",
                            border: "1.5px solid #4173B0",
                            color: "#4173B0",
                            background: "transparent",
                            fontSize: "11px",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {addingToCart === item.id ? "…" : "Add to cart"}
                        </button>
                      )}
                      <button
                        onClick={() => removeFromWishlist(si.item_id)}
                        style={{
                          padding: "7px 10px",
                          borderRadius: "8px",
                          background: "#FEF2F2",
                          color: "#DC2626",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
