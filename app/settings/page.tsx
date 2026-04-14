"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const router = useRouter();
  const [isBusiness, setIsBusiness] = useState(false);
  const [isInfluencer, setIsInfluencer] = useState(false);
  const [savingCap, setSavingCap] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [notifPush, setNotifPush] = useState(true);
  const [notifWA, setNotifWA] = useState(true);
  const [notifEmail, setNotifEmail] = useState(false);
  const [notifOrders, setNotifOrders] = useState(true);
  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      if (data) {
        setProfile(data);
        setIsBusiness(data.is_business || false);
        setIsInfluencer(data.is_influencer || false);
      }
    }
    loadProfile();
  }, []);

  async function toggleCapability(
    field: "is_business" | "is_influencer",
    value: boolean,
  ) {
    setSavingCap(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setSavingCap(false);
        return;
      }

      const { error } = await supabase
        .from("profiles")
        .update({ [field]: value })
        .eq("id", user.id);

      if (error) {
        console.error("Toggle save error:", error.message);
        setSavingCap(false);
        return;
      }

      if (field === "is_business") setIsBusiness(value);
      if (field === "is_influencer") setIsInfluencer(value);
    } catch (e) {
      console.error("Toggle error:", e);
    }
    setSavingCap(false);
  }
  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
  }

  function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
    return (
      <div
        onClick={onToggle}
        style={{
          marginLeft: "auto",
          width: "42px",
          height: "24px",
          borderRadius: "12px",
          background: on ? "#4173B0" : "rgba(43,76,109,0.15)",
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
            left: on ? "20px" : "2px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            background: "#fff",
            transition: "left 0.2s",
            boxShadow: "0 1px 6px rgba(43,76,109,0.15)",
          }}
        />
      </div>
    );
  }

  function Row({ icon, label, sub, href, danger, highlight, extra }: any) {
    const content = (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "13px 16px",
          borderTop: "1px solid rgba(43,76,109,0.04)",
          cursor: "pointer",
          transition: "background 0.15s",
          background: highlight ? "#f0fdf4" : "transparent",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = highlight ? "#e8faf0" : "#F9FAFB")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = highlight
            ? "#f0fdf4"
            : "transparent")
        }
      >
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "8px",
            background: danger ? "#fef2f2" : highlight ? "#dcfce7" : "#EEF4FB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: danger ? "#dc2626" : highlight ? "#15803d" : "#2B4C6D",
            }}
          >
            {label}
          </div>
          {sub && (
            <div
              style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "1px" }}
            >
              {sub}
            </div>
          )}
        </div>
        {extra || <div style={{ color: "#7A8FA3", fontSize: "18px" }}>›</div>}
      </div>
    );
    if (href)
      return (
        <Link href={href} style={{ textDecoration: "none", display: "block" }}>
          {content}
        </Link>
      );
    return <div onClick={danger ? handleLogout : undefined}>{content}</div>;
  }

  function Section({ title, children }: any) {
    return (
      <div
        style={{
          background: "#fff",
          borderRadius: "18px",
          border: "1px solid rgba(43,76,109,0.06)",
          overflow: "hidden",
          marginBottom: "12px",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            fontWeight: 600,
            color: "#7A8FA3",
            textTransform: "uppercase",
            letterSpacing: "0.8px",
            padding: "12px 16px 6px",
          }}
        >
          {title}
        </div>
        {children}
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "40px",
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
          Settings
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "14px" }}>
        <Section title="Account">
          <Row
            icon="👤"
            label="Edit profile"
            sub="Name, handle, bio, avatar"
            href="/profile"
          />
          <Row icon="🔑" label="Change password" href="/profile" />
          <Row
            icon="📱"
            label="Phone number"
            sub="+91 98765 43210"
            href="/profile"
          />
          <Row
            icon="📧"
            label="Email address"
            sub="you@email.com"
            href="/profile"
          />
        </Section>
        <Section title="Account type">
          {/* Business toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "13px 16px",
              borderTop: "1px solid rgba(43,76,109,0.04)",
            }}
          >
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                background: "#EEF4FB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              🏪
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{ fontSize: "13px", fontWeight: 500, color: "#2B4C6D" }}
              >
                Business seller
              </div>
              <div
                style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "1px" }}
              >
                Store page · bulk upload · Instagram bio link
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {savingCap && (
                <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                  Saving…
                </span>
              )}
              <Toggle
                on={isBusiness}
                onToggle={() =>
                  !savingCap && toggleCapability("is_business", !isBusiness)
                }
              />
            </div>
          </div>

          {/* Business enabled — show store link */}
          {isBusiness && profile?.handle && (
            <div
              style={{
                margin: "0 16px 12px",
                background: "#F0FDF4",
                borderRadius: "12px",
                padding: "12px 14px",
                border: "1px solid #BBF7D0",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  color: "#15803D",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                ✓ Business account active
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#166534",
                  marginBottom: "8px",
                }}
              >
                ritzz.app/store/@{profile.handle}
              </div>
              <Link
                href={`/store/${profile.handle}`}
                style={{
                  display: "inline-block",
                  background: "#15803D",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "7px 14px",
                  fontSize: "12px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                View / Edit store
              </Link>
            </div>
          )}
          {/* Influencer toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "13px 16px",
              borderTop: "1px solid rgba(43,76,109,0.04)",
            }}
          >
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "8px",
                background: "#FFF0F5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              ⭐
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{ fontSize: "13px", fontWeight: 500, color: "#2B4C6D" }}
              >
                Influencer profile
              </div>
              <div
                style={{ fontSize: "11px", color: "#7A8FA3", marginTop: "1px" }}
              >
                OOTD · Pins · affiliate link · earn commission
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {savingCap && (
                <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                  Saving…
                </span>
              )}
              <Toggle
                on={isInfluencer}
                onToggle={() =>
                  !savingCap && toggleCapability("is_influencer", !isInfluencer)
                }
              />
            </div>
          </div>

          {/* Influencer enabled — show creator link */}
          {isInfluencer && profile?.handle && (
            <div
              style={{
                margin: "0 16px 12px",
                background: "#FFF4EE",
                borderRadius: "12px",
                padding: "12px 14px",
                border: "1px solid rgba(235,136,97,0.3)",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  color: "#EB8861",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                ✓ Influencer profile active
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#C45E2E",
                  marginBottom: "8px",
                }}
              >
                ritzz.app/creator/@{profile.handle}
              </div>
              <Link
                href={`/creator/${profile.handle}`}
                style={{
                  display: "inline-block",
                  background: "#EB8861",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "7px 14px",
                  fontSize: "12px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                View / Edit creator profile
              </Link>
            </div>
          )}
        </Section>
        <Section title="Seller & Earnings">
          <Row
            icon="🏪"
            label="Store settings"
            sub="Name, bio, banner"
            href="/profile?tab=store"
          />
          <Row
            icon="🔗"
            label="Your store link"
            sub="ritzz.app/store/@handle — share in Instagram bio"
            href="/profile?tab=store"
            highlight
          />
          <Row
            icon="💳"
            label="Payout account"
            sub="Add UPI or bank account"
            href="/profile"
          />
          <Row icon="📊" label="Earnings & analytics" href="/profile" />
        </Section>

        <Section title="Notifications">
          <Row
            icon="🔔"
            label="Push notifications"
            extra={
              <Toggle
                on={notifPush}
                onToggle={() => setNotifPush(!notifPush)}
              />
            }
          />
          <Row
            icon="💬"
            label="WhatsApp updates"
            extra={
              <Toggle on={notifWA} onToggle={() => setNotifWA(!notifWA)} />
            }
          />
          <Row
            icon="📧"
            label="Email digest"
            extra={
              <Toggle
                on={notifEmail}
                onToggle={() => setNotifEmail(!notifEmail)}
              />
            }
          />
          <Row
            icon="🛒"
            label="Order updates"
            extra={
              <Toggle
                on={notifOrders}
                onToggle={() => setNotifOrders(!notifOrders)}
              />
            }
          />
        </Section>

        <Section title="More">
          <Row icon="🛡️" label="Privacy policy" href="/profile" />
          <Row icon="📋" label="Terms of service" href="/profile" />
          <Row icon="⭐" label="Rate the app" href="/profile" />
          <Row icon="🚪" label="Log out" danger />
        </Section>
      </div>
    </div>
  );
}
