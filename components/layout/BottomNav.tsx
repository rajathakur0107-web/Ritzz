"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusSquare, Heart, User } from "lucide-react";

export default function BottomNav() {
  const path = usePathname();

  const items = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Explore", href: "/explore" },
    { icon: PlusSquare, label: "Sell", href: "/sell" },
    { icon: Heart, label: "Saved", href: "/wishlist" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#fff",
        borderTop: "1px solid #F3F4F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "8px 0 20px",
        zIndex: 100,
        boxShadow: "0 -4px 12px rgba(43,76,109,0.06)",
      }}
      className="mobile-bottom-nav"
    >
      {items.map(({ icon: Icon, label, href }) => {
        const active =
          path === href ||
          (href !== "/" && path.startsWith(href.split("?")[0]));
        return (
          <Link
            key={label}
            href={href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3px",
              textDecoration: "none",
              flex: 1,
              padding: "4px 0",
            }}
          >
            {label === "Sell" ? (
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "#EB8861",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "-16px",
                  boxShadow: "0 4px 12px rgba(235,136,97,0.4)",
                }}
              >
                <Icon size={22} color="#fff" />
              </div>
            ) : (
              <Icon
                size={22}
                color={active ? "#4173B0" : "#B0BAC4"}
                fill={
                  active && label !== "Explore" && label !== "Sell"
                    ? "#4173B0"
                    : "none"
                }
              />
            )}
            <span
              style={{
                fontSize: "10px",
                fontWeight: 500,
                color: active ? "#4173B0" : "#B0BAC4",
                fontFamily: "DM Sans, sans-serif",
                display: label === "Sell" ? "none" : "block",
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
