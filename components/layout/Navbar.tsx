"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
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

  if (user) return null;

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
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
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
        <div style={{ flex: 1 }} />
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
          href="/auth"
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
      </div>
    </nav>
  );
}
