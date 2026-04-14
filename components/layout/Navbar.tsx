"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Bell,
  MessageCircle,
  Heart,
  ChevronDown,
  User,
  Package,
  Store,
  LogOut,
  Settings,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) loadProfile(user.id);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user || null);
      if (session?.user) loadProfile(session.user.id);
      else setProfile(null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function loadProfile(userId: string) {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    setProfile(data);
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setShowMenu(false);
    router.push("/");
  }

  const initials =
    profile?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "A";

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "#ffffff",
        borderBottom: "1px solid #F3F4F6",
        boxShadow: "0 1px 3px rgba(43,76,109,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 20px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "11px",
              background: "#4173B0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
              <path
                d="M4 30 Q10 6 18 12 Q26 18 34 4"
                stroke="#fff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M4 35 Q10 13 18 19 Q26 25 34 12"
                stroke="#C3D7EA"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.5"
              />
              <circle cx="4" cy="30" r="4" fill="#EDCE7A" />
              <circle cx="18" cy="12" r="4" fill="#EABCB5" />
              <circle cx="34" cy="4" r="4" fill="#fff" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: "28px",
              color: "#2B4C6D",
              lineHeight: 1,
            }}
          >
            Rit<span style={{ color: "#4173B0" }}>zz</span>
          </span>
        </Link>

        {/* Search bar */}
        <div style={{ flex: 1, maxWidth: "520px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "#F3F4F6",
              borderRadius: "24px",
              padding: "0 16px",
              height: "42px",
              border: "1.5px solid transparent",
              transition: "border-color 0.2s",
            }}
          >
            <Search size={15} color="#7A8FA3" style={{ flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search kawaii, art, k-pop…"
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: "13px",
                color: "#1A2E3F",
                width: "100%",
                fontFamily: "DM Sans, sans-serif",
              }}
            />
          </div>
        </div>

        {/* Right side actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginLeft: "auto",
          }}
        >
          {/* Nav links */}
          <Link
            href="/explore"
            style={{
              fontSize: "13px",
              color: "#2B4C6D",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 10px",
              borderRadius: "10px",
            }}
          >
            Explore
          </Link>
          <Link
            href="/gifts"
            style={{
              fontSize: "13px",
              color: "#2B4C6D",
              fontWeight: 500,
              textDecoration: "none",
              padding: "8px 10px",
              borderRadius: "10px",
            }}
          >
            Gifts
          </Link>

          {user ? (
            <>
              {/* Wishlist */}
              <Link
                href="/wishlist"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "transparent",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#F3F4F6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
                title="Wishlist"
              >
                <Heart size={20} color="#2B4C6D" />
              </Link>

              {/* Notifications */}
              <button
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.15s",
                  position: "relative",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#F3F4F6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
                title="Notifications"
              >
                <Bell size={20} color="#2B4C6D" />
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#F3F4F6")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
                title="Cart"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2B4C6D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </Link>

              {/* List item button */}
              <Link
                href="/sell"
                style={{
                  marginLeft: "4px",
                  background: "#EB8861",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  padding: "9px 16px",
                  borderRadius: "22px",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                List item
              </Link>

              {/* Profile dropdown */}
              {user ? (
                <div ref={menuRef} style={{ position: "relative" }}>
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      background: "#4173B0",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #C3D7EA",
                      cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {initials}
                  </button>

                  {showMenu && (
                    <div
                      style={{
                        position: "absolute",
                        top: "calc(100% + 10px)",
                        right: 0,
                        width: "260px",
                        background: "#fff",
                        borderRadius: "18px",
                        border: "0.5px solid rgba(43,76,109,0.10)",
                        boxShadow: "0 8px 32px rgba(43,76,109,0.14)",
                        overflow: "hidden",
                        zIndex: 300,
                      }}
                    >
                      {/* User info header */}
                      <div
                        style={{
                          padding: "16px 18px",
                          borderBottom: "1px solid rgba(43,76,109,0.06)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "#2B4C6D",
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          {profile?.name || "User"}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#7A8FA3",
                            marginTop: "2px",
                            fontFamily: "DM Sans, sans-serif",
                          }}
                        >
                          @{profile?.handle}
                        </div>
                      </div>

                      {/* Menu items — clean rows like settings page */}
                      {[
                        {
                          label: "My profile",
                          href: "/profile",
                          icon: "👤",
                          sub: "View your public profile",
                        },
                        {
                          label: "My listings",
                          href: "/profile?tab=listings",
                          icon: "📦",
                          sub: "Items you've listed",
                        },
                        {
                          label: "Saved items",
                          href: "/wishlist",
                          icon: "🤍",
                          sub: "Your wishlist",
                        },
                        {
                          label: "My store",
                          href: `/store/${profile?.handle}`,
                          icon: "🏪",
                          sub: "Your Ritzz store page",
                        },
                        {
                          label: "Settings",
                          href: "/settings",
                          icon: "⚙️",
                          sub: "Account type, notifications",
                        },
                      ].map(({ label, href, icon, sub }) => (
                        <Link
                          key={label}
                          href={href}
                          onClick={() => setShowMenu(false)}
                          style={{ textDecoration: "none", display: "block" }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#F9FAFB")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              padding: "12px 18px",
                              borderTop: "1px solid rgba(43,76,109,0.04)",
                            }}
                          >
                            <div
                              style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "10px",
                                background: "#EEF4FB",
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
                                  color: "#2B4C6D",
                                  fontFamily: "DM Sans, sans-serif",
                                }}
                              >
                                {label}
                              </div>
                              <div
                                style={{
                                  fontSize: "11px",
                                  color: "#7A8FA3",
                                  marginTop: "1px",
                                  fontFamily: "DM Sans, sans-serif",
                                }}
                              >
                                {sub}
                              </div>
                            </div>
                            <div style={{ color: "#B0BAC4", fontSize: "16px" }}>
                              ›
                            </div>
                          </div>
                        </Link>
                      ))}

                      {/* Log out — red row */}
                      <div
                        style={{ borderTop: "1px solid rgba(43,76,109,0.06)" }}
                      >
                        <button
                          onClick={handleLogout}
                          style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px 18px",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            fontFamily: "DM Sans, sans-serif",
                            textAlign: "left" as const,
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#FEF2F2")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "transparent")
                          }
                        >
                          <div
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "10px",
                              background: "#FEF2F2",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "16px",
                              flexShrink: 0,
                            }}
                          >
                            🚪
                          </div>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                fontSize: "13px",
                                fontWeight: 500,
                                color: "#DC2626",
                              }}
                            >
                              Log out
                            </div>
                            <div
                              style={{
                                fontSize: "11px",
                                color: "#F87171",
                                marginTop: "1px",
                              }}
                            >
                              Sign out of your account
                            </div>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/auth"
                  style={{
                    padding: "8px 16px",
                    borderRadius: "22px",
                    border: "1.5px solid #4173B0",
                    color: "#4173B0",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Sign in
                </Link>
              )}
            </>
          ) : (
            <>
              <Link
                href="/auth"
                style={{
                  fontSize: "13px",
                  color: "#2B4C6D",
                  fontWeight: 600,
                  textDecoration: "none",
                  padding: "8px 16px",
                  borderRadius: "22px",
                  border: "1.5px solid #E5E7EB",
                }}
              >
                Log in
              </Link>
              <Link
                href="/sell"
                style={{
                  marginLeft: "4px",
                  background: "#EB8861",
                  color: "#fff",
                  fontSize: "13px",
                  fontWeight: 600,
                  padding: "9px 16px",
                  borderRadius: "22px",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  fontFamily: "DM Sans, sans-serif",
                }}
              >
                List item
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
