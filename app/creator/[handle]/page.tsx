"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Copy, Check, Pencil } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function InfluencerPage() {
  const params = useParams();
  const router = useRouter();
  const handle = params.handle as string;

  const [profile, setProfile] = useState<any>(null);
  const [pins, setPins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    async function load() {
      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("handle", handle)
        .single();

      if (!prof) {
        setLoading(false);
        return;
      }
      setProfile(prof);

      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user && user.id === prof.id) setIsOwner(true);

      const { data: pinsData } = await supabase
        .from("posts")
        .select("id, caption, images, type, created_at")
        .eq("seller_id", prof.id)
        .eq("is_approved", true)
        .order("created_at", { ascending: false });

      setPins(pinsData || []);
      setLoading(false);
    }
    load();
  }, [handle]);

  function copyLink() {
    const url = `${window.location.origin}/creator/${handle}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
        Loading…
      </div>
    );

  if (!profile)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "DM Sans, sans-serif",
          gap: "12px",
        }}
      >
        <div style={{ fontSize: "40px" }}>🌸</div>
        <p style={{ color: "#2B4C6D", fontWeight: 600 }}>Creator not found</p>
        <Link
          href="/explore"
          style={{ color: "#4173B0", textDecoration: "none", fontSize: "13px" }}
        >
          ← Back to Explore
        </Link>
      </div>
    );

  const initials = profile.name?.[0]?.toUpperCase() || "C";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "80px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          height: "56px",
          background: "rgba(249,250,251,0.96)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(43,76,109,0.06)",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: "12px",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <button
          onClick={() => router.back()}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(43,76,109,0.06)",
            border: "none",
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
          Ritzz
        </span>
      </div>

      {/* BANNER */}
      <div
        style={{ position: "relative", height: "160px", overflow: "hidden" }}
      >
        {profile.banner_url ? (
          <img
            src={profile.banner_url}
            alt="banner"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(160deg, #1a0f1e 0%, #4a1942 55%, #2B4C6D 100%)",
            }}
          />
        )}
        {isOwner && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(0,0,0,0.45)",
                border: "0.5px solid rgba(255,255,255,0.3)",
                borderRadius: "20px",
                padding: "7px 16px",
                cursor: "pointer",
              }}
            >
              <Pencil size={12} color="rgba(255,255,255,0.9)" />
              <span
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.9)",
                  fontWeight: 500,
                }}
              >
                Edit banner
              </span>
              <input type="file" accept="image/*" style={{ display: "none" }} />
            </label>
          </div>
        )}
      </div>

      {/* PROFILE BODY */}
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 16px" }}>
        {/* Avatar row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginTop: "-28px",
            marginBottom: "12px",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#EB8861",
                border: "3px solid #F9FAFB",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 600,
                color: "#fff",
              }}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                initials
              )}
            </div>
            {isOwner && (
              <label
                style={{
                  position: "absolute",
                  bottom: "1px",
                  right: "1px",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "#4173B0",
                  border: "2px solid #F9FAFB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <Pencil size={9} color="#fff" />
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                />
              </label>
            )}
          </div>

          {isOwner ? (
            <Link
              href="/profile/edit"
              style={{
                padding: "8px 18px",
                borderRadius: "18px",
                background: "transparent",
                border: "1px solid rgba(43,76,109,0.15)",
                color: "#2B4C6D",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Edit profile
            </Link>
          ) : (
            <button
              onClick={() => setFollowing((f) => !f)}
              style={{
                padding: "9px 22px",
                borderRadius: "22px",
                background: following ? "transparent" : "#EB8861",
                border: following ? "1px solid #EB8861" : "none",
                color: following ? "#EB8861" : "#fff",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "DM Sans, sans-serif",
                transition: "all 0.18s",
              }}
            >
              {following ? "Following" : "Follow"}
            </button>
          )}
        </div>

        {/* Name + handle + bio */}
        <div style={{ marginBottom: "14px" }}>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#2B4C6D",
              marginBottom: "2px",
            }}
          >
            {profile.name || `@${handle}`}
          </div>
          <div
            style={{ fontSize: "12px", color: "#7A8FA3", marginBottom: "8px" }}
          >
            @{handle}
          </div>
          {profile.bio && (
            <div
              style={{ fontSize: "13px", color: "#1C2D3E", lineHeight: 1.6 }}
            >
              {profile.bio}
            </div>
          )}
        </div>

        {/* Creator link — owner only */}
        {isOwner && (
          <div
            style={{
              background: "#fff",
              border: "1px solid rgba(43,76,109,0.08)",
              borderRadius: "14px",
              padding: "12px 14px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                color: "#7A8FA3",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              Your creator link
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#4173B0",
                fontWeight: 500,
                marginBottom: "10px",
              }}
            >
              {typeof window !== "undefined"
                ? window.location.origin
                : "ritzz.app"}
              /creator/{handle}
            </div>
            <button
              onClick={copyLink}
              style={{
                width: "100%",
                padding: "9px",
                borderRadius: "10px",
                background: "#4173B0",
                border: "none",
                color: "#fff",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {copied ? (
                <>
                  <Check size={13} /> Copied!
                </>
              ) : (
                <>
                  <Copy size={13} /> Copy link
                </>
              )}
            </button>
          </div>
        )}

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            padding: "12px 0",
            borderTop: "1px solid rgba(43,76,109,0.06)",
            borderBottom: "1px solid rgba(43,76,109,0.06)",
            marginBottom: "20px",
          }}
        >
          {[
            { val: profile.followers_count ?? 0, lbl: "followers" },
            { val: profile.following_count ?? 0, lbl: "following" },
            {
              val: profile.monthly_views
                ? Number(profile.monthly_views) >= 1000
                  ? `${(Number(profile.monthly_views) / 1000).toFixed(0)}k`
                  : String(profile.monthly_views)
                : "0",
              lbl: "monthly views",
            },
          ].map(({ val, lbl }) => (
            <div key={lbl}>
              <div
                style={{ fontSize: "16px", fontWeight: 600, color: "#2B4C6D" }}
              >
                {val}
              </div>
              <div
                style={{ fontSize: "10px", color: "#7A8FA3", marginTop: "1px" }}
              >
                {lbl}
              </div>
            </div>
          ))}
        </div>

        {/* PINS heading */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
            marginBottom: "14px",
          }}
        >
          Pins
        </div>

        {pins.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>📌</div>
            <p
              style={{
                fontSize: "14px",
                color: "#2B4C6D",
                fontWeight: 600,
                marginBottom: "6px",
              }}
            >
              No pins yet
            </p>
            {isOwner && (
              <Link
                href="/sell"
                style={{
                  display: "inline-block",
                  marginTop: "8px",
                  background: "#EB8861",
                  color: "#fff",
                  borderRadius: "12px",
                  padding: "10px 22px",
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Post your first pin →
              </Link>
            )}
          </div>
        ) : (
          <div style={{ columns: 2, columnGap: "10px", paddingBottom: "20px" }}>
            {pins.map((pin: any) => (
              <Link
                key={pin.id}
                href={`/item/${pin.id}`}
                style={{
                  display: "inline-block",
                  width: "100%",
                  marginBottom: "10px",
                  breakInside: "avoid",
                  textDecoration: "none",
                }}
              >
                <div
                  style={{
                    borderRadius: "14px",
                    overflow: "hidden",
                    background: "#F3F4F6",
                    border: "0.5px solid rgba(43,76,109,0.07)",
                    transition: "transform 0.18s, box-shadow 0.18s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-2px)";
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 4px 16px rgba(43,76,109,0.10)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  {pin.images?.[0] ? (
                    <img
                      src={pin.images[0]}
                      alt={pin.title}
                      style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "3/4",
                        background: "linear-gradient(135deg, #F3F4F6, #E5E7EB)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "32px",
                      }}
                    >
                      📌
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
