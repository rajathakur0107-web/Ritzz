"use client";
import Link from "next/link";
import { ArrowLeft, Copy, Check, Pencil } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { formatPrice, timeAgo } from "@/lib/utils";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";

export default function StorePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle: rawHandle } = use(params);
  const handle = (rawHandle ?? "").replace("@", "").toLowerCase().trim();
  const router = useRouter();
  const [store, setStore] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [following, setFollowing] = useState(false);
  const [followerId, setFollowerId] = useState<string | null>(null);
  const [deliveredCount, setDeliveredCount] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select(
            "*, stores(name, bio, avatar_url, handle, rating_avg, rating_count, theme_color)",
          )
          .eq("handle", handle)
          .single();
        if (profileError) {
          console.error("Profile fetch error:", profileError.message);
        }

        if (profile) {
          // Merge stores table data on top of profile
          const storeData = Array.isArray(profile.stores)
            ? profile.stores[0]
            : profile.stores;
          setStore({
            ...profile,
            name: storeData?.name || profile.name || "",
            bio: storeData?.bio || profile.bio || "",
            avatar_url: storeData?.avatar_url || profile.avatar_url || "",
            rating_avg: storeData?.rating_avg || 0,
            rating_count: storeData?.rating_count || 0,
            theme_color: storeData?.theme_color || "#2B4C6D",
          });
          const { data: storeItems, error: itemsError } = await supabase
            .from("items")
            .select("*")
            .eq("seller_id", profile.id)
            .eq("is_removed", false)
            .eq("listing_mode", "business")
            .order("listed_at", { ascending: false });

          if (itemsError) {
            console.error("Items fetch error:", itemsError.message);
          }
          setItems(storeItems || []);
          const { data: ordersData } = await supabase
            .from("orders")
            .select("id")
            .eq("seller_id", profile.id)
            .eq("status", "delivered");
          setDeliveredCount(ordersData?.length || 0);
          // Get real follower count from followers table
          const { count: followerCount } = await supabase
            .from("followers")
            .select("id", { count: "exact", head: true })
            .eq("following_id", profile.id);
          setStore((prev: any) => ({
            ...prev,
            followers_count: followerCount || 0,
          }));
          const { count } = await supabase
            .from("followers")
            .select("id", { count: "exact", head: true })
            .eq("following_id", profile.id);
          setStore((prev: any) => ({ ...prev, followers_count: count || 0 }));
          const {
            data: { user },
          } = await supabase.auth.getUser();
          if (user && user.id === profile.id) {
            setIsOwner(true);
          } else if (user) {
            const { data: followData } = await supabase
              .from("followers")
              .select("id")
              .eq("follower_id", user.id)
              .eq("following_id", profile.id)
              .maybeSingle();
            if (followData) {
              setFollowing(true);
              setFollowerId(followData.id);
            }
          }
        }
      } catch (err) {
        console.error("Store load crash:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [handle]);

  function copyLink() {
    navigator.clipboard?.writeText(`ritzz.app/store/@${handle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (!handle || handle.trim() === "") {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "#7A8FA3" }}>
        Invalid store URL
      </div>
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
          fontFamily: "DM Sans, sans-serif",
          color: "#7A8FA3",
        }}
      >
        Loading store…
      </div>
    );

  if (!store)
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
        <p style={{ color: "#2B4C6D", fontWeight: 600 }}>Store not found</p>
        <Link href="/" style={{ color: "#4173B0", fontSize: "13px" }}>
          Back to home
        </Link>
      </div>
    );

  const initials = store.name?.[0]?.toUpperCase() || "S";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "80px",
      }}
    >
      {/* Top navbar */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #F3F4F6",
          padding: "0 20px",
          height: "56px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "#F3F4F6",
            color: "#2B4C6D",
            textDecoration: "none",
          }}
        >
          <ArrowLeft size={18} />
        </Link>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
          }}
        >
          Rit<span style={{ color: "#4173B0" }}>zz</span>
        </span>
        {isOwner && (
          <Link
            href="/store-settings"
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 14px",
              borderRadius: "20px",
              background: "#EEF4FB",
              border: "1px solid #B5D4F4",
              color: "#0C447C",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <Pencil size={12} /> Edit store
          </Link>
        )}
      </div>

      {/* Store hero */}
      <div
        style={{
          background: store.theme_color
            ? `linear-gradient(160deg, ${store.theme_color} 0%, ${store.theme_color}CC 100%)`
            : "linear-gradient(160deg, #2B4C6D 0%, #3562a0 100%)",
          padding: "28px 20px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-30px",
            top: "-30px",
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }}
        />

        {/* Avatar */}
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "#EB8861",
            border: "3px solid rgba(255,255,255,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "28px",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "12px",
          }}
        >
          {store.avatar_url ? (
            <img
              src={store.avatar_url}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            initials
          )}
        </div>

        {/* Name + handle */}
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "26px",
            color: "#fff",
            margin: "0 0 4px",
          }}
        >
          {store.name}
        </h1>
        {store.bio && (
          <p
            style={{
              color: "rgba(255,255,255,0.75)",
              fontSize: "13px",
              lineHeight: 1.6,
              margin: "0 0 16px",
              maxWidth: "340px",
            }}
          >
            {store.bio}
          </p>
        )}

        {/* Store link row */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "10px",
            padding: "8px 14px",
          }}
        >
          <span style={{ fontSize: "12px", color: "#C3D7EA" }}>
            ritzz.app/store/@{handle}
          </span>
          <button
            onClick={copyLink}
            style={{
              background: "#EDCE7A",
              color: "#2B4C6D",
              border: "none",
              borderRadius: "7px",
              padding: "4px 10px",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            {copied ? <Check size={10} /> : <Copy size={10} />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Stats — Listings · Sales · Rating · Followers */}
      <div
        style={{
          display: "flex",
          background: "#fff",
          borderBottom: "1px solid #F3F4F6",
        }}
      >
        {[
          [String(items.length), "Listings"],
          [String(deliveredCount), isOwner ? "Orders" : "Sales"],
          [store.rating_avg ? `${store.rating_avg}★` : "—", "Rating"],
          [String(store.followers_count ?? 0), "Followers"],
        ].map(([n, l], i, arr) => (
          <div
            key={l}
            onClick={() => {
              if (isOwner && l === "Orders") router.push("/orders");
            }}
            style={{
              flex: 1,
              padding: "14px 8px",
              textAlign: "center",
              borderRight: i < arr.length - 1 ? "1px solid #F3F4F6" : "none",
              cursor: isOwner && l === "Orders" ? "pointer" : "default",
            }}
          >
            <div
              style={{ fontSize: "18px", fontWeight: 700, color: "#2B4C6D" }}
            >
              {n}
            </div>
            <div
              style={{
                fontSize: "10px",
                color: isOwner && l === "Orders" ? "#4173B0" : "#7A8FA3",
                marginTop: "2px",
                fontWeight: isOwner && l === "Orders" ? 600 : 400,
              }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>

      {/* Follow button — only shown to non-owners */}
      {!isOwner && (
        <div
          style={{
            padding: "14px 16px",
            background: "#fff",
            borderBottom: "1px solid #F3F4F6",
          }}
        >
          <button
            onClick={async () => {
              const {
                data: { user },
              } = await supabase.auth.getUser();
              if (!user) {
                router.push("/auth");
                return;
              }
              if (!following) {
                const { data } = await supabase
                  .from("followers")
                  .insert({ follower_id: user.id, following_id: store.id })
                  .select("id")
                  .single();
                if (data) {
                  setFollowerId(data.id);
                  setFollowing(true);
                  setStore((prev: any) => ({
                    ...prev,
                    followers_count: (prev.followers_count || 0) + 1,
                  }));
                }
              } else {
                if (followerId) {
                  await supabase
                    .from("followers")
                    .delete()
                    .eq("id", followerId);
                  setFollowerId(null);
                  setFollowing(false);
                  setStore((prev: any) => ({
                    ...prev,
                    followers_count: Math.max(
                      (prev.followers_count || 1) - 1,
                      0,
                    ),
                  }));
                }
              }
            }}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "12px",
              border: following ? "1.5px solid #4173B0" : "1.5px solid #4173B0",
              background: following ? "#EEF4FB" : "transparent",
              color: "#4173B0",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "DM Sans, sans-serif",
              transition: "all 0.18s",
            }}
          >
            {following ? "✓ Following" : "Follow store"}
          </button>
        </div>
      )}

      {/* Listings */}
      <div style={{ padding: "16px 16px 0" }}>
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
          All listings
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>📦</div>
            <p
              style={{
                fontSize: "14px",
                color: "#2B4C6D",
                fontWeight: 600,
                marginBottom: "6px",
              }}
            >
              No listings yet
            </p>
            {isOwner && (
              <Link
                href="/sell"
                style={{
                  color: "#4173B0",
                  fontSize: "13px",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                + List your first item →
              </Link>
            )}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "12px",
            }}
          >
            {items.map((item: any) => (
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
                    cursor: "pointer",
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
                  {/* Image */}
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      background: "#F3F4F6",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          background: "#F9FAFB",
                          opacity: item.is_sold ? 0.5 : 1,
                        }}
                      />
                    ) : (
                      <span
                        style={{
                          fontSize: "40px",
                          opacity: item.is_sold ? 0.5 : 1,
                        }}
                      >
                        📦
                      </span>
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
                            fontSize: "12px",
                            padding: "5px 12px",
                            borderRadius: "20px",
                            letterSpacing: "0.5px",
                          }}
                        >
                          SOLD
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ padding: "10px 12px 12px" }}>
                    {item.category && (
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 700,
                          letterSpacing: "0.6px",
                          textTransform: "uppercase",
                          color: "#4173B0",
                          background: "rgba(65,115,176,0.09)",
                          borderRadius: "5px",
                          padding: "2px 7px",
                          display: "inline-block",
                          marginBottom: "5px",
                        }}
                      >
                        {item.category}
                      </span>
                    )}
                    <p
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#2B4C6D",
                        lineHeight: 1.4,
                        marginBottom: "6px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical" as any,
                        overflow: "hidden",
                      }}
                    >
                      {item.title}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "#2B4C6D",
                        }}
                      >
                        {formatPrice
                          ? formatPrice(item.price)
                          : `₹${item.price}`}
                      </span>
                      <span style={{ fontSize: "10px", color: "#7A8FA3" }}>
                        {item.listed_at ? timeAgo(item.listed_at) : ""}
                      </span>
                    </div>
                    {item.is_fresh === true ? (
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "9px",
                          fontWeight: 600,
                          color: "#16a34a",
                          background: "#ECFDF5",
                          borderRadius: "5px",
                          padding: "2px 7px",
                          marginTop: "5px",
                        }}
                      >
                        ✓ Pre-owned · under 5 months
                      </span>
                    ) : (
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "9px",
                          fontWeight: 600,
                          color: "#1D4ED8",
                          background: "#EFF6FF",
                          borderRadius: "5px",
                          padding: "2px 7px",
                          marginTop: "5px",
                        }}
                      >
                        ✨ New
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
