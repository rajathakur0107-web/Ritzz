"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const STATUS_STEPS = [
    "placed",
    "confirmed",
    "packing",
    "shipped",
    "delivered",
  ];
  const STATUS_COLORS: Record<string, string> = {
    placed: "#F59E0B",
    confirmed: "#4173B0",
    packing: "#8B5CF6",
    shipped: "#EB8861",
    delivered: "#16a34a",
  };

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
        .from("orders")
        .select(
          "*, items(id, title, images, price), profiles:buyer_id(name, handle)",
        )
        .eq("seller_id", user.id)
        .order("created_at", { ascending: false });

      if (error) console.error(error.message);
      setOrders(data || []);
      setLoading(false);
    }
    load();
  }, []);

  async function updateStatus(orderId: string, newStatus: string) {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);
    if (!error)
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
      );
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
        Loading orders…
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
            flex: 1,
          }}
        >
          Incoming orders
        </span>
        <span style={{ fontSize: "12px", color: "#7A8FA3" }}>
          {orders.length} total
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 600,
                color: "#2B4C6D",
                marginBottom: "6px",
              }}
            >
              No orders yet
            </div>
            <div style={{ fontSize: "13px", color: "#7A8FA3" }}>
              Orders from buyers will appear here
            </div>
          </div>
        ) : (
          orders.map((order) => {
            const item = order.items;
            const buyer = order.profiles;
            return (
              <div
                key={order.id}
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  border: "1px solid rgba(43,76,109,0.06)",
                  overflow: "hidden",
                  marginBottom: "14px",
                }}
              >
                {/* Item + status */}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    padding: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "12px",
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
                      <span style={{ fontSize: "24px" }}>📦</span>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#2B4C6D",
                        marginBottom: "3px",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item?.title}
                    </div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 700,
                        color: "#4173B0",
                        marginBottom: "4px",
                      }}
                    >
                      ₹
                      {Number(order.amount || item?.price || 0).toLocaleString(
                        "en-IN",
                      )}
                    </div>
                    <div style={{ fontSize: "11px", color: "#7A8FA3" }}>
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontSize: "10px",
                      fontWeight: 700,
                      flexShrink: 0,
                      background: `${STATUS_COLORS[order.status || "placed"]}22`,
                      color: STATUS_COLORS[order.status || "placed"],
                    }}
                  >
                    {(order.status || "placed").toUpperCase()}
                  </div>
                </div>

                {/* Buyer details */}
                <div
                  style={{
                    margin: "0 16px",
                    padding: "12px 14px",
                    background: "#F9FAFB",
                    borderRadius: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#7A8FA3",
                      textTransform: "uppercase",
                      letterSpacing: "0.6px",
                      marginBottom: "10px",
                    }}
                  >
                    Buyer details
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#7A8FA3",
                          minWidth: "60px",
                        }}
                      >
                        Name
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#2B4C6D",
                        }}
                      >
                        {order.buyer_name || buyer?.name || "—"}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#7A8FA3",
                          minWidth: "60px",
                        }}
                      >
                        Phone
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#2B4C6D",
                        }}
                      >
                        {order.buyer_phone || "—"}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#7A8FA3",
                          minWidth: "60px",
                        }}
                      >
                        Address
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#2B4C6D",
                          lineHeight: 1.5,
                        }}
                      >
                        {order.buyer_address || "—"}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#7A8FA3",
                          minWidth: "60px",
                        }}
                      >
                        Payment
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#2B4C6D",
                          textTransform: "uppercase",
                        }}
                      >
                        {order.pay_method || "—"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status update */}
                <div style={{ padding: "0 16px 16px" }}>
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#7A8FA3",
                      textTransform: "uppercase",
                      letterSpacing: "0.6px",
                      marginBottom: "8px",
                    }}
                  >
                    Update status
                  </div>
                  <div
                    style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                  >
                    {STATUS_STEPS.map((step) => (
                      <button
                        key={step}
                        onClick={() => updateStatus(order.id, step)}
                        style={{
                          padding: "7px 12px",
                          borderRadius: "8px",
                          fontSize: "11px",
                          fontWeight: 600,
                          border: "none",
                          cursor: "pointer",
                          fontFamily: "DM Sans, sans-serif",
                          background:
                            order.status === step
                              ? STATUS_COLORS[step]
                              : "#F3F4F6",
                          color: order.status === step ? "#fff" : "#7A8FA3",
                          transition: "all 0.15s",
                        }}
                      >
                        {step.charAt(0).toUpperCase() + step.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
