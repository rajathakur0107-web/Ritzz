"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function PublicProfilePage() {
  const params = useParams();
  const router = useRouter();
  const handle = (params.handle as string)?.replace("@", "").toLowerCase();

  const [profile, setProfile] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: prof } = await supabase
        .from("profiles")
        .select("id, name, bio, avatar_url")
        .eq("handle", handle)
        .single();

      if (!prof) {
        setLoading(false);
        return;
      }
      setProfile(prof);

      const { data: listings } = await supabase
        .from("items")
        .select("id, title, price, images, is_fresh, is_sold, listing_mode")
        .eq("seller_id", prof.id)
        .eq("is_removed", false)
        .eq("is_sold", false)
        .eq("listing_mode", "individual")
        .order("listed_at", { ascending: false });

      setItems(listings || []);
      setLoading(false);
    }
    load();
  }, [handle]);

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
        <div style={{ fontSize: "40px" }}>👤</div>
        <p style={{ color: "#2B4C6D", fontWeight: 600 }}>Profile not found</p>
        <Link
          href="/"
          style={{ color: "#4173B0", fontSize: "13px", textDecoration: "none" }}
        >
          ← Back to home
        </Link>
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
          height: "56px",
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
          Ritzz
        </span>
      </div>

      {/* Profile hero */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid rgba(43,76,109,0.06)",
          padding: "24px 20px 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#EB8861",
              border: "3px solid #F9FAFB",
              overflow: "hidden",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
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
              profile.name?.[0]?.toUpperCase()
            )}
          </div>
          <div>
            <div
              style={{ fontSize: "18px", fontWeight: 600, color: "#2B4C6D" }}
            >
              {profile.name}
            </div>
            {profile.bio && (
              <div
                style={{
                  fontSize: "13px",
                  color: "#7A8FA3",
                  marginTop: "4px",
                  lineHeight: 1.5,
                }}
              >
                {profile.bio}
              </div>
            )}
            <div
              style={{ fontSize: "12px", color: "#7A8FA3", marginTop: "6px" }}
            >
              {items.length} listing{items.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "20px",
            color: "#2B4C6D",
            marginBottom: "14px",
          }}
        >
          Listings
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>📦</div>
            <p style={{ fontSize: "14px", color: "#7A8FA3" }}>
              No active listings
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "12px",
            }}
          >
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/item/${item.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "16px",
                    overflow: "hidden",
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
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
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
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <span style={{ fontSize: "36px" }}>📦</span>
                    )}
                  </div>
                  <div style={{ padding: "10px 12px 12px" }}>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#2B4C6D",
                        marginBottom: "6px",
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
                        marginBottom: "4px",
                      }}
                    >
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </div>
                    {item.is_fresh === true && (
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "9px",
                          fontWeight: 600,
                          color: "#16a34a",
                          background: "#ECFDF5",
                          borderRadius: "5px",
                          padding: "2px 7px",
                        }}
                      >
                        ✓ Pre-owned · under 5 months
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
