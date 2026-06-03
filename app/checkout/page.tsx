"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const itemId = searchParams.get("item");
  const fromCart = searchParams.get("from") === "cart";
  const qtyParam = parseInt(searchParams.get("qty") || "1", 10);
  const sizeParam = searchParams.get("size") || "";

  const [checkoutItems, setCheckoutItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [payMethod, setPayMethod] = useState<"upi" | "card" | "cod">("upi");
  const [placing, setPlacing] = useState(false);

  // Address fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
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

      if (fromCart) {
        // Load all cart items
        const { data } = await supabase
          .from("cart_items")
          .select(
            "*, items(id, title, price, images, profiles:seller_id(handle))",
          )
          .eq("user_id", user.id);
        setCheckoutItems((data || []).map((ci) => ci.items).filter(Boolean));
      } else if (itemId) {
        // Single item buy now
        const { data } = await supabase
          .from("items")
          .select("*, profiles:seller_id(handle, name)")
          .eq("id", itemId)
          .single();
        if (data) setCheckoutItems([data]);
      }
      setLoading(false);
    }
    load();
  }, [itemId, fromCart]);

  const total = fromCart
    ? checkoutItems.reduce((sum, i) => sum + Number(i.price || 0), 0)
    : checkoutItems.reduce(
        (sum, i) => sum + Number(i.price || 0) * qtyParam,
        0,
      );

  async function placeOrder() {
    setError("");
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone");
      return;
    }
    if (!address.trim()) {
      setError("Please enter your address");
      return;
    }
    if (!city.trim()) {
      setError("Please enter your city");
      return;
    }
    if (!pincode.trim()) {
      setError("Please enter pincode");
      return;
    }

    setPlacing(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      router.push("/auth");
      return;
    }

    try {
      // Create order for each item
      for (const item of checkoutItems) {
        await supabase.from("orders").insert({
          buyer_id: user.id,
          seller_id: item.seller_id,
          item_id: item.id,
          amount: item.price,
          status: "placed",
          pay_method: payMethod,
          buyer_name: name,
          buyer_phone: phone,
          buyer_address: `${address}, ${city} - ${pincode}`,
        });
        // Mark item as sold
        await supabase
          .from("items")
          .update({ is_sold: true })
          .eq("id", item.id);
      }

      // Clear cart if from cart
      if (fromCart) {
        await supabase.from("cart_items").delete().eq("user_id", user.id);
      }

      router.push("/success");
    } catch (e: any) {
      setError(e.message || "Order failed. Please try again.");
    }
    setPlacing(false);
  }

  const inp: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1.5px solid #E5E7EB",
    fontSize: "14px",
    color: "#1A2E3F",
    fontFamily: "DM Sans, sans-serif",
    outline: "none",
    background: "#fff",
  };
  const lbl: React.CSSProperties = {
    display: "block",
    fontSize: "10px",
    fontWeight: 600,
    color: "#7A8FA3",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
    marginBottom: "6px",
  };
  const sec: React.CSSProperties = {
    background: "#fff",
    borderRadius: "18px",
    border: "1px solid rgba(43,76,109,0.06)",
    padding: "16px",
    marginBottom: "12px",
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
        Loading checkout…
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
            fontWeight: 600,
            fontSize: "20px",
            color: "#2B4C6D",
          }}
        >
          Checkout
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {/* Order summary */}
        <div style={sec}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "#7A8FA3",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
              marginBottom: "12px",
            }}
          >
            Order summary
          </div>
          {checkoutItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "12px",
                alignItems: "center",
                marginBottom: "10px",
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
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#2B4C6D",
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
                  {sizeParam && ` · Size: ${sizeParam}`}
                  {qtyParam > 1 && ` · Qty: ${qtyParam}`}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#4173B0",
                    marginTop: "3px",
                  }}
                >
                  ₹
                  {(
                    Number(item.price) * (fromCart ? 1 : qtyParam)
                  ).toLocaleString("en-IN")}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery address */}
        <div style={sec}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "#7A8FA3",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
              marginBottom: "14px",
            }}
          >
            Deliver to
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div>
              <label style={lbl}>Full name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="+91 98765 43210"
                style={inp}
              />
            </div>
            <div>
              <label style={lbl}>Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Flat, Street, Area"
                rows={2}
                style={{ ...inp, resize: "none" as any }}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
              }}
            >
              <div>
                <label style={lbl}>City</label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  style={inp}
                />
              </div>
              <div>
                <label style={lbl}>Pincode</label>
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="400001"
                  style={inp}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Payment method */}
        <div style={sec}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              color: "#7A8FA3",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
              marginBottom: "12px",
            }}
          >
            Payment method
          </div>
          {(
            [
              {
                id: "upi",
                icon: "🏦",
                label: "UPI",
                sub: "GPay · PhonePe · Paytm",
              },
              {
                id: "card",
                icon: "💳",
                label: "Card",
                sub: "Debit or credit card",
              },
              {
                id: "cod",
                icon: "📦",
                label: "Cash on delivery",
                sub: "Pay when it arrives",
              },
            ] as const
          ).map((pm) => (
            <div
              key={pm.id}
              onClick={() => setPayMethod(pm.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 14px",
                borderRadius: "12px",
                marginBottom: "8px",
                border: `1.5px solid ${payMethod === pm.id ? "#4173B0" : "#E5E7EB"}`,
                background: payMethod === pm.id ? "#EEF4FB" : "#fff",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "8px",
                  background: "#F3F4F6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  flexShrink: 0,
                }}
              >
                {pm.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#2B4C6D",
                  }}
                >
                  {pm.label}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#7A8FA3",
                    marginTop: "1px",
                  }}
                >
                  {pm.sub}
                </div>
              </div>
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  border: `2px solid ${payMethod === pm.id ? "#4173B0" : "#D1D5DB"}`,
                  background: payMethod === pm.id ? "#4173B0" : "transparent",
                  boxShadow:
                    payMethod === pm.id ? "inset 0 0 0 3px #fff" : "none",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>

        {/* Total + CTA */}
        <div style={sec}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "13px",
              color: "#7A8FA3",
              marginBottom: "6px",
            }}
          >
            <span>Item total</span>
            <span>₹{total.toLocaleString("en-IN")}</span>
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
            <span>₹{total.toLocaleString("en-IN")}</span>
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
              marginBottom: "12px",
            }}
          >
            ⚠️ {error}
          </div>
        )}

        <button
          onClick={placeOrder}
          disabled={placing || checkoutItems.length === 0}
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "18px",
            background: placing ? "#E5E7EB" : "#EB8861",
            color: placing ? "#9CA3AF" : "#fff",
            border: "none",
            fontSize: "15px",
            fontWeight: 700,
            cursor: placing ? "not-allowed" : "pointer",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {placing
            ? "Placing order…"
            : `Pay ₹${total.toLocaleString("en-IN")} →`}
        </button>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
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
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Loading…
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
