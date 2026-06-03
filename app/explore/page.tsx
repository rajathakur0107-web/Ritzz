"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
function SwipeableImages({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);

  function onTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 40 && current < images.length - 1) setCurrent((c) => c + 1);
    if (diff < -40 && current > 0) setCurrent((c) => c - 1);
  }
  function onMouseDown(e: React.MouseEvent) {
    startX.current = e.clientX;
  }
  function onMouseUp(e: React.MouseEvent) {
    const diff = startX.current - e.clientX;
    if (diff > 40 && current < images.length - 1) setCurrent((c) => c + 1);
    if (diff < -40 && current > 0) setCurrent((c) => c - 1);
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        userSelect: "none",
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
    >
      {/* One image at a time — translate by current index */}
      <div
        style={{
          width: "100%",
          flexShrink: 0,
          height: "440px",
          objectFit: "cover",
          objectPosition: "center 20%",
          display: "block",
          pointerEvents: "none",
          background: "#F9FAFB",
        }}
      >
        {images.map((url, i) => (
          <img
            key={i}
            src={url}
            alt={`Photo ${i + 1}`}
            draggable={false}
            style={{
              width: "100%",
              flexShrink: 0,
              height: "auto",
              maxHeight: "600px",
              objectFit: "contain",
              objectPosition: "center",
              display: "block",
              pointerEvents: "none",
              background: "#000",
            }}
          />
        ))}
      </div>

      {/* Counter */}
      {images.length > 1 && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "12px",
            background: "rgba(0,0,0,0.5)",
            color: "#fff",
            borderRadius: "12px",
            padding: "4px 10px",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          {current + 1} / {images.length}
        </div>
      )}

      {/* Dots */}
      {images.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "5px",
          }}
        >
          {images.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? "20px" : "7px",
                height: "7px",
                borderRadius: "4px",
                background: i === current ? "#fff" : "rgba(255,255,255,0.5)",
                transition: "all 0.25s",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      )}

      {/* Arrows */}
      {current > 0 && (
        <button
          onClick={() => setCurrent((c) => c - 1)}
          style={{
            position: "absolute",
            left: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            fontSize: "18px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ‹
        </button>
      )}
      {current < images.length - 1 && (
        <button
          onClick={() => setCurrent((c) => c + 1)}
          style={{
            position: "absolute",
            right: "10px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            fontSize: "18px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ›
        </button>
      )}
    </div>
  );
}
export default function ExplorePage() {
  const router = useRouter();
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [pins, setPins] = useState<any[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      setPostsLoading(true);
      const { data } = await supabase
        .from("posts")
        .select("*, profiles(name, handle, avatar_url)")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      setPins(data || []);
      setPostsLoading(false);
    }
    loadPosts();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
      }}
    >
      {/* Header */}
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
          Explore
        </span>
      </div>

      {/* PINS Feed */}
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "10px 10px 80px",
        }}
      >
        {/* Masonry pins grid */}
        <div style={{ columns: "2 160px", columnGap: "8px" }}>
          {pins.map((post: any, i: number) => {
            const isReal = !!post.profiles;
            const aspectStyles = [
              "3/4",
              "1/1",
              "2/3",
              "4/3",
              "3/4",
              "1/1",
              "2/3",
              "4/3",
            ];
            const aspect = aspectStyles[i % 8];
            return (
              <div
                key={post.id || i}
                onClick={() => setSelectedPost(post)}
                style={{
                  breakInside: "avoid",
                  marginBottom: "8px",
                  background: "#fff",
                  borderRadius: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  border: "1px solid rgba(43,76,109,0.06)",
                  boxShadow: "0 1px 6px rgba(43,76,109,0.07)",
                  display: "inline-block",
                  width: "100%",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 20px rgba(43,76,109,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 1px 6px rgba(43,76,109,0.07)";
                }}
              >
                {/* Pin image */}
                {isReal && post.images?.[0] ? (
                  <img
                    src={post.images[0]}
                    alt={post.caption || "Pin"}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      objectFit: "contain",
                      background: "#F9FAFB",
                    }}
                  />
                ) : post.video_url ? (
                  <video
                    src={post.video_url}
                    style={{
                      width: "100%",
                      aspectRatio: aspect,
                      objectFit: "cover",
                      display: "block",
                    }}
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: aspect,
                      background:
                        post.bg || "linear-gradient(160deg,#1a2d3e,#2B4C6D)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "52px",
                    }}
                  >
                    {post.emoji || "🌸"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PIN DETAIL MODAL */}

      {selectedPost && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPost(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 500,
            background: "rgba(28,45,62,0.6)",
            backdropFilter: "blur(6px)",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch" as any,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              width: "100%",
              maxWidth: "500px",
              boxShadow: "0 16px 60px rgba(43,76,109,0.18)",
              overflow: "hidden",
              animation: "slideUpModal 0.3s ease",
            }}
          >
            {/* Close + image */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setSelectedPost(null)}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  zIndex: 2,
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(10px)",
                  border: "none",
                  color: "#fff",
                  fontSize: "20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>

              {selectedPost.images?.[0] ? (
                <img
                  src={selectedPost.images[0]}
                  alt={selectedPost.caption || "Pin"}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "80vh",
                    objectFit: "contain",
                    background: "#F9FAFB",
                    display: "block",
                  }}
                />
              ) : selectedPost.video_url ? (
                <video
                  src={selectedPost.video_url}
                  style={{
                    width: "100%",
                    maxHeight: "70vh",
                    objectFit: "cover",
                    display: "block",
                  }}
                  controls
                  playsInline
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "3/4",
                    background:
                      selectedPost.bg ||
                      "linear-gradient(160deg,#1a2d3e,#2B4C6D)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "100px",
                  }}
                >
                  {selectedPost.emoji || "🌸"}
                </div>
              )}
            </div>

            {/* Modal body */}
            <div style={{ padding: "18px 20px" }}>
              {/* Author row — click name/avatar area to go to creator profile */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                {/* Clickable left section — avatar + name + handle */}
                <div
                  onClick={() => {
                    const h = selectedPost?.profiles?.handle;
                    if (h) {
                      setSelectedPost(null);
                      router.push(`/creator/${h}`);
                    }
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flex: 1,
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg,#EABCB5,#EB8861)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "#fff",
                      flexShrink: 0,
                      overflow: "hidden",
                    }}
                  >
                    {selectedPost?.profiles?.avatar_url ? (
                      <img
                        src={selectedPost.profiles.avatar_url}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      selectedPost?.profiles?.handle?.[0]?.toUpperCase() || "?"
                    )}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#2B4C6D",
                      }}
                    >
                      {selectedPost?.profiles?.name ||
                        selectedPost?.profiles?.handle ||
                        "Creator"}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#7A8FA3",
                        marginTop: "1px",
                      }}
                    >
                      @{selectedPost?.profiles?.handle}
                    </div>
                  </div>
                </div>

                {/* Follow button */}
                <button
                  onClick={async () => {
                    if (!selectedPost?.profiles?.handle) return;
                    const {
                      data: { user },
                    } = await supabase.auth.getUser();
                    if (!user) {
                      window.location.href = "/auth";
                      return;
                    }
                    if (selectedPost?._followed) return;
                    const { data: prof } = await supabase
                      .from("profiles")
                      .select("id, followers_count")
                      .eq("handle", selectedPost.profiles.handle)
                      .single();
                    if (prof) {
                      await supabase
                        .from("profiles")
                        .update({
                          followers_count: (prof.followers_count || 0) + 1,
                        })
                        .eq("id", prof.id);
                    }
                    setSelectedPost((prev: any) => ({
                      ...prev,
                      _followed: true,
                    }));
                  }}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "20px",
                    border: `1.5px solid ${selectedPost?._followed ? "#16a34a" : "#4173B0"}`,
                    background: selectedPost?._followed
                      ? "#ECFDF5"
                      : "transparent",
                    color: selectedPost?._followed ? "#16a34a" : "#4173B0",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "DM Sans, sans-serif",
                    transition: "all 0.18s",
                    flexShrink: 0,
                  }}
                >
                  {selectedPost?._followed ? "✓ Following" : "+ Follow"}
                </button>
              </div>

              {/* Caption */}
              {(selectedPost.caption || selectedPost.demoCaption) && (
                <p
                  style={{
                    fontSize: "14px",
                    color: "#1C2D3E",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                  }}
                >
                  {selectedPost.caption || selectedPost.demoCaption}
                </p>
              )}

              {/* Products */}
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "12px",
                }}
              >
                Products used
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {/* Real product links */}
                {selectedPost.product_links
                  ?.filter((l: string) => l.trim())
                  .map((link: string, i: number) => (
                    <a
                      key={i}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "12px",
                          alignItems: "center",
                          padding: "12px",
                          background: "#F9FAFB",
                          borderRadius: "12px",
                          border: "1px solid rgba(43,76,109,0.08)",
                          cursor: "pointer",
                          transition: "all 0.18s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#EEF4FB")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "#F9FAFB")
                        }
                      >
                        <div
                          style={{
                            width: "60px",
                            height: "60px",
                            borderRadius: "8px",
                            background: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "28px",
                            flexShrink: 0,
                            border: "1px solid rgba(43,76,109,0.06)",
                          }}
                        >
                          🛍️
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: "13px",
                              fontWeight: 500,
                              color: "#2B4C6D",
                              marginBottom: "3px",
                            }}
                          >
                            Product {i + 1}
                          </div>
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#7A8FA3",
                              overflow: "hidden",
                              whiteSpace: "nowrap",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {link
                              .replace("https://", "")
                              .replace("http://", "")}
                          </div>
                        </div>
                        <div style={{ color: "#7A8FA3", fontSize: "18px" }}>
                          ›
                        </div>
                      </div>
                    </a>
                  ))}

                {/* Demo products if no real links */}
                {(!selectedPost.product_links ||
                  selectedPost.product_links.filter((l: string) => l.trim())
                    .length === 0) &&
                  (selectedPost.demoProducts || []).map((p: any, i: number) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "center",
                        padding: "12px",
                        background: "#F9FAFB",
                        borderRadius: "12px",
                        border: "1px solid rgba(43,76,109,0.08)",
                        cursor: "pointer",
                        transition: "all 0.18s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#EEF4FB")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "#F9FAFB")
                      }
                    >
                      <div
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "8px",
                          background: "#fff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "28px",
                          flexShrink: 0,
                        }}
                      >
                        {p.emoji}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: "13px",
                            fontWeight: 500,
                            color: "#2B4C6D",
                            marginBottom: "3px",
                          }}
                        >
                          {p.name}
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "#4173B0",
                          }}
                        >
                          {p.price}
                        </div>
                      </div>
                      <div style={{ color: "#7A8FA3", fontSize: "18px" }}>
                        ›
                      </div>
                    </div>
                  ))}

                {/* Empty state */}
                {(!selectedPost.product_links ||
                  selectedPost.product_links.filter((l: string) => l.trim())
                    .length === 0) &&
                  (!selectedPost.demoProducts ||
                    selectedPost.demoProducts.length === 0) && (
                    <div
                      style={{
                        textAlign: "center",
                        padding: "20px",
                        color: "#7A8FA3",
                        fontSize: "13px",
                      }}
                    >
                      No products tagged yet
                    </div>
                  )}
              </div>
            </div>
          </div>

          <style>{`
            @keyframes slideUpModal {
              from { opacity: 0; transform: translateY(30px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
