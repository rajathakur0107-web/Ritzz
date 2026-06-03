"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Copy, Check, Package, Heart, Store } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { formatPrice, timeAgo, isFresh } from "@/lib/utils";
function RatingCard({
  order,
  onRated,
}: {
  order: any;
  onRated: (orderId: string, rating: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [selected, setSelected] = useState(0);

  async function submitRating(rating: number) {
    setSubmitting(true);
    setSelected(rating);

    // Save rating on order
    await supabase
      .from("orders")
      .update({
        rating,
        rated_at: new Date().toISOString(),
      })
      .eq("id", order.id);

    // Recalculate store avg — fetch all ratings for this seller
    const { data: allRatings } = await supabase
      .from("orders")
      .select("rating")
      .eq("seller_id", order.seller_id)
      .not("rating", "is", null);

    if (allRatings && allRatings.length > 0) {
      const avg =
        allRatings.reduce((sum: number, r: any) => sum + r.rating, 0) /
        allRatings.length;
      await supabase
        .from("stores")
        .update({
          rating_avg: Math.round(avg * 10) / 10,
          rating_count: allRatings.length,
        })
        .eq("seller_id", order.seller_id);
    }

    onRated(order.id, rating);
    setSubmitting(false);
  }

  return (
    <div
      style={{
        margin: "0 14px 14px",
        background: "#FFFBEB",
        borderRadius: "12px",
        padding: "12px 14px",
        border: "1px solid #FDE68A",
      }}
    >
      <div
        style={{
          fontSize: "12px",
          fontWeight: 600,
          color: "#92400E",
          marginBottom: "8px",
        }}
      >
        ⭐ Rate your purchase
      </div>
      <div style={{ display: "flex", gap: "6px" }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            disabled={submitting}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => submitRating(star)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "24px",
              padding: "2px",
              transition: "transform 0.1s",
              transform: hovered >= star ? "scale(1.2)" : "scale(1)",
              color: (hovered || selected) >= star ? "#F59E0B" : "#D1D5DB",
            }}
          >
            ★
          </button>
        ))}
      </div>
      <div style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "6px" }}>
        Tap to rate · one rating per order
      </div>
    </div>
  );
}
function OrdersTab() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data, error } = await supabase
        .from("orders")
        .select("*, items(id, title, images, price)")
        .eq("buyer_id", user.id)
        .order("created_at", { ascending: false });
      if (error) console.error("Orders error:", error.message);
      setOrders(data || []);
      setLoading(false);
    }
    load();
  }, []);

  const STEPS = ["placed", "confirmed", "packing", "shipped", "delivered"];
  const LABELS: Record<string, string> = {
    placed: "Placed",
    confirmed: "Confirmed",
    packing: "Packing",
    shipped: "Shipped",
    delivered: "Delivered",
  };
  const ICONS: Record<string, string> = {
    placed: "🛒",
    confirmed: "✅",
    packing: "📦",
    shipped: "🚚",
    delivered: "🎉",
  };

  if (loading)
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          color: "#7A8FA3",
          fontSize: "13px",
        }}
      >
        Loading orders…
      </div>
    );

  if (orders.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "48px 20px" }}>
        <div style={{ fontSize: "40px", marginBottom: "10px" }}>🛍️</div>
        <div
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "#2B4C6D",
            marginBottom: "6px",
          }}
        >
          No orders yet
        </div>
        <div style={{ fontSize: "13px", color: "#7A8FA3" }}>
          Items you buy will appear here
        </div>
      </div>
    );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {orders.map((order) => {
        const item = order.items;
        const currentStep = STEPS.indexOf(order.status || "placed");
        return (
          <div
            key={order.id}
            style={{
              background: "#fff",
              borderRadius: "16px",
              border: "1px solid rgba(43,76,109,0.06)",
              overflow: "hidden",
              boxShadow: "0 1px 6px rgba(43,76,109,0.06)",
            }}
          >
            {/* Item row */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                padding: "14px",
                alignItems: "center",
              }}
            >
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
                {item?.images?.[0] ? (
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
                  {item?.title || "Item"}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#4173B0",
                    marginTop: "2px",
                  }}
                >
                  ₹
                  {Number(order.amount || item?.price || 0).toLocaleString(
                    "en-IN",
                  )}
                </div>
              </div>
              {/* Status badge */}
              <div
                style={{
                  padding: "4px 10px",
                  borderRadius: "20px",
                  fontSize: "10px",
                  fontWeight: 700,
                  flexShrink: 0,
                  background:
                    order.status === "delivered" ? "#ECFDF5" : "#EEF4FB",
                  color: order.status === "delivered" ? "#15803D" : "#4173B0",
                }}
              >
                {ICONS[order.status || "placed"]}{" "}
                {LABELS[order.status || "placed"]}
              </div>
            </div>

            {/* Progress tracker */}
            <div style={{ padding: "4px 14px 14px" }}>
              <div style={{ display: "flex", alignItems: "flex-start" }}>
                {STEPS.map((step, idx) => (
                  <div
                    key={step}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      {idx > 0 && (
                        <div
                          style={{
                            flex: 1,
                            height: "2px",
                            background:
                              idx <= currentStep ? "#4173B0" : "#E5E7EB",
                          }}
                        />
                      )}
                      <div
                        style={{
                          width: idx === currentStep ? "13px" : "8px",
                          height: idx === currentStep ? "13px" : "8px",
                          borderRadius: "50%",
                          flexShrink: 0,
                          background:
                            idx <= currentStep ? "#4173B0" : "#E5E7EB",
                          border:
                            idx === currentStep ? "2px solid #fff" : "none",
                          boxShadow:
                            idx === currentStep ? "0 0 0 2px #4173B0" : "none",
                          transition: "all 0.3s",
                        }}
                      />
                      {idx < STEPS.length - 1 && (
                        <div
                          style={{
                            flex: 1,
                            height: "2px",
                            background:
                              idx < currentStep ? "#4173B0" : "#E5E7EB",
                          }}
                        />
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: "8px",
                        fontWeight: idx === currentStep ? 700 : 400,
                        color: idx <= currentStep ? "#4173B0" : "#9CA3AF",
                        textAlign: "center",
                        lineHeight: 1.2,
                      }}
                    >
                      {LABELS[step]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rate this purchase */}
            {order.status === "delivered" && !order.rating && (
              <RatingCard
                order={order}
                onRated={(orderId, rating) => {
                  setOrders((prev) =>
                    prev.map((o) => (o.id === orderId ? { ...o, rating } : o)),
                  );
                }}
              />
            )}

            {/* Already rated */}
            {order.rating && (
              <div
                style={{
                  padding: "8px 14px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "11px", color: "#7A8FA3" }}>
                  Your rating:
                </span>
                <span style={{ fontSize: "13px" }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        color: i < order.rating ? "#F59E0B" : "#E5E7EB",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
function CartTab() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("cart_items")
        .select(`item_id, items:item_id(id, title, price, images, is_sold)`)
        .eq("user_id", user.id);
      setItems((data || []).map((r: any) => r.items).filter(Boolean));
      setLoading(false);
    }
    load();
  }, []);

  if (loading)
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          color: "#7A8FA3",
          fontSize: "13px",
        }}
      >
        Loading…
      </div>
    );

  if (items.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>🛒</div>
        <p
          style={{
            fontSize: "14px",
            color: "#2B4C6D",
            fontWeight: 600,
            marginBottom: "6px",
          }}
        >
          Your cart is empty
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
          Browse items
        </Link>
      </div>
    );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {items.map((item: any) => (
        <Link
          key={item.id}
          href={`/item/${item.id}`}
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              border: "0.5px solid rgba(43,76,109,0.07)",
              padding: "12px",
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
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
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <span style={{ fontSize: "24px" }}>📦</span>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  margin: "0 0 4px",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {item.title}
              </p>
              <span
                style={{ fontSize: "13px", fontWeight: 700, color: "#4173B0" }}
              >
                ₹{Number(item.price).toLocaleString("en-IN")}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "6px 12px",
                borderRadius: "8px",
                background: "#EB8861",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              Checkout
            </Link>
          </div>
        </Link>
      ))}
      <Link
        href="/cart"
        style={{
          display: "block",
          background: "#EB8861",
          color: "#fff",
          borderRadius: "14px",
          padding: "13px",
          fontSize: "14px",
          fontWeight: 600,
          textDecoration: "none",
          textAlign: "center",
          marginTop: "6px",
        }}
      >
        Go to cart
      </Link>
    </div>
  );
}
function SavedTab() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("saved_items")
        .select(`item_id, items:item_id(id, title, price, images, is_sold)`)
        .eq("user_id", user.id);
      setItems((data || []).map((r: any) => r.items).filter(Boolean));
      setLoading(false);
    }
    load();
  }, []);

  if (loading)
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          color: "#7A8FA3",
          fontSize: "13px",
        }}
      >
        Loading…
      </div>
    );

  if (items.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>🤍</div>
        <p
          style={{
            fontSize: "14px",
            color: "#2B4C6D",
            fontWeight: 600,
            marginBottom: "6px",
          }}
        >
          No saved items yet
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
          Browse the feed
        </Link>
      </div>
    );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {items.map((item: any) => (
        <Link
          key={item.id}
          href={`/item/${item.id}`}
          style={{ textDecoration: "none" }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              border: "0.5px solid rgba(43,76,109,0.07)",
              padding: "12px",
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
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
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <span style={{ fontSize: "24px" }}>📦</span>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  margin: "0 0 4px",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                }}
              >
                {item.title}
              </p>
              <span
                style={{ fontSize: "13px", fontWeight: 700, color: "#4173B0" }}
              >
                ₹{Number(item.price).toLocaleString("en-IN")}
              </span>
            </div>
            {item.is_sold ? (
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "8px",
                  background: "#FEF2F2",
                  color: "#DC2626",
                }}
              >
                Sold
              </span>
            ) : (
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 600,
                  padding: "4px 10px",
                  borderRadius: "8px",
                  background: "#ECFDF5",
                  color: "#2B7A4B",
                }}
              >
                Available
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get("tab") || "listings";

  const [tab, setTab] = useState(defaultTab);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }
      setUser(user);

      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      setProfile(prof);

      const { data: myItems } = await supabase
        .from("items")
        .select("*")
        .eq("seller_id", user.id)
        .order("listed_at", { ascending: false });
      setItems(myItems || []);

      setLoading(false);
    }
    load();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  function copyStoreLink() {
    if (!profile) return;
    navigator.clipboard?.writeText(
      `${window.location.origin}/store/${profile.handle}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const tabStyle = (t: string): React.CSSProperties => ({
    flex: 1,
    padding: "12px 8px",
    border: "none",
    background: "transparent",
    borderBottom: tab === t ? "2px solid #4173B0" : "2px solid transparent",
    color: tab === t ? "#4173B0" : "#7A8FA3",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "DM Sans, sans-serif",
    transition: "all 0.15s",
    whiteSpace: "nowrap" as const,
  });

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "DM Sans, sans-serif",
          color: "#7A8FA3",
        }}
      >
        Loading your profile…
      </div>
    );
  }

  const activeItems = items.filter(
    (i) => !i.is_sold && isFresh(i.purchase_date),
  );
  const soldItems = items.filter((i) => i.is_sold);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "80px",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 200,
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
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "24px",
            color: "#2B4C6D",
            flex: 1,
          }}
        >
          Profile
        </span>
        <Link
          href="/settings"
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "rgba(43,76,109,0.05)",
            border: "1px solid rgba(43,76,109,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          ⚙
        </Link>
      </nav>

      {/* Cover + avatar */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid rgba(43,76,109,0.06)",
        }}
      >
        <div
          style={{
            height: "100px",
            background:
              "linear-gradient(135deg, #2B4C6D 0%, #3562a0 50%, #4173B0 100%)",
            position: "relative",
          }}
        >
          <div style={{ position: "absolute", bottom: "-28px", left: "20px" }}>
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "#EB8861",
                border: "3px solid #fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                color: "#fff",
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(43,76,109,0.12)",
                position: "relative",
              }}
            >
              {profile?.name?.[0]?.toUpperCase() || "A"}
              <div
                style={{
                  position: "absolute",
                  bottom: "2px",
                  right: "2px",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  background: "#4173B0",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  border: "2px solid #fff",
                }}
              >
                ✎
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: "36px 20px 14px" }}>
          <div style={{ fontSize: "18px", fontWeight: 600, color: "#2B4C6D" }}>
            {profile?.name || "User"}
          </div>
          <div style={{ fontSize: "12px", color: "#7A8FA3", marginTop: "2px" }}>
            @{profile?.handle}
          </div>
          {profile?.bio && (
            <div
              style={{
                fontSize: "12px",
                color: "#2B4C6D",
                marginTop: "7px",
                lineHeight: 1.6,
              }}
            >
              {profile.bio}
            </div>
          )}
          <div style={{ display: "flex", gap: "22px", marginTop: "14px" }}>
            {[
              [String(activeItems.length), "Listings"],
              [String(soldItems.length), "Sold"],
              ["0", "Saved"],
              [
                "₹" +
                  (
                    soldItems.reduce(
                      (s: number, i: any) => s + Number(i.price),
                      0,
                    ) || 0
                  ).toLocaleString("en-IN"),
                "Earned",
              ],
            ].map(([v, l]) => (
              <div key={l}>
                <div
                  style={{
                    fontSize: "17px",
                    fontWeight: 600,
                    color: "#2B4C6D",
                  }}
                >
                  {v}
                </div>
                <div style={{ fontSize: "10px", color: "#7A8FA3" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            borderTop: "1px solid rgba(43,76,109,0.06)",
          }}
        >
          {["listings", "saved", "orders", "cart"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: "12px 6px",
                textAlign: "center",
                fontSize: "11px",
                fontWeight: 500,
                cursor: "pointer",
                background: "none",
                border: "none",
                borderBottom:
                  tab === t ? "2.5px solid #4173B0" : "2.5px solid transparent",
                color: tab === t ? "#2B4C6D" : "#7A8FA3",
                textTransform: "capitalize",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "14px", maxWidth: "600px", margin: "0 auto" }}>
        {tab === "listings" && (
          <Link
            href="/sell"
            style={{
              display: "block",
              background: "#4173B0",
              color: "#fff",
              borderRadius: "14px",
              padding: "13px",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
              textAlign: "center",
              marginBottom: "16px",
            }}
          >
            List a new item
          </Link>
        )}

        {/* Listings tab */}
        {tab === "listings" && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {activeItems.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: "40px", marginBottom: "10px" }}>📦</div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#2B4C6D",
                    marginBottom: "6px",
                  }}
                >
                  No active listings yet
                </p>
                <Link
                  href="/sell"
                  style={{
                    color: "#4173B0",
                    fontSize: "13px",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  List your first item
                </Link>
              </div>
            ) : (
              activeItems.map((item: any) => (
                <Link
                  key={item.id}
                  href={`/item/${item.id}`}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    style={{
                      background: "#fff",
                      borderRadius: "12px",
                      border: "0.5px solid rgba(43,76,109,0.07)",
                      padding: "12px",
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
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
                        <span style={{ fontSize: "24px" }}>📦</span>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#2B4C6D",
                          margin: "0 0 4px",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.title}
                      </p>
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#4173B0",
                        }}
                      >
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontWeight: 600,
                        padding: "4px 10px",
                        borderRadius: "8px",
                        background: "#ECFDF5",
                        color: "#2B7A4B",
                      }}
                    >
                      ● Active
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}

        {tab === "saved" && <SavedTab />}
        {tab === "orders" && <OrdersTab />}
        {tab === "cart" && <CartTab />}
      </div>
    </div>
  );
}
