"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { isFresh } from "@/lib/utils";
import PinCard from "./PinCard";

const FALLBACK_PINS = [
  {
    id: "1",
    title: "Pressed flower pillar candle",
    price: 480,
    category: "Cottagecore",
    emoji: "🕯️",
    bg: "#FFF4EE",
    seller: "bloom.co",
    isFreshItem: true,
  },
  {
    id: "2",
    title: "Handmade sakura phone charm set",
    price: 220,
    category: "Kawaii",
    emoji: "🌸",
    bg: "#FDF0ED",
    seller: "kawaiishop",
    isFreshItem: true,
  },
  {
    id: "3",
    title: "Watercolour botanical print",
    price: 640,
    category: "Art",
    emoji: "🎨",
    bg: "#FEF0E8",
    seller: "artbyneha",
    isFreshItem: true,
  },
  {
    id: "4",
    title: "Satin bow clips set of 6",
    price: 180,
    category: "Coquette",
    emoji: "🎀",
    bg: "#FBE8F2",
    seller: "pinkarchive",
    isFreshItem: false,
  },
  {
    id: "5",
    title: "Leather journal + wax seal kit",
    price: 560,
    category: "Academia",
    emoji: "📚",
    bg: "#F5F0E8",
    seller: "dustybooks",
    isFreshItem: true,
  },
  {
    id: "6",
    title: "Sanrio sticker collection set",
    price: 160,
    category: "Kawaii",
    emoji: "🍡",
    bg: "#FEF8E0",
    seller: "kawaiishop",
    isFreshItem: true,
  },
  {
    id: "7",
    title: "Ceramic sage green planter",
    price: 750,
    category: "Botanical",
    emoji: "🌿",
    bg: "#EDF3EE",
    seller: "sagestudio",
    isFreshItem: true,
  },
  {
    id: "8",
    title: "BTS Jimin photocard set",
    price: 390,
    category: "Korean",
    emoji: "🇰🇷",
    bg: "#EEF4FB",
    seller: "bloom.co",
    isFreshItem: false,
  },
  {
    id: "9",
    title: "Iridescent Y2K hair clips",
    price: 140,
    category: "Y2K",
    emoji: "🫧",
    bg: "#EDF5FB",
    seller: "bubblewitch",
    isFreshItem: true,
  },
  {
    id: "10",
    title: "Shell wind chime — coastal",
    price: 560,
    category: "Coastal",
    emoji: "🌊",
    bg: "#E8F4FB",
    seller: "coralcove",
    isFreshItem: true,
  },
  {
    id: "11",
    title: "Vintage fountain pen",
    price: 780,
    category: "Academia",
    emoji: "🖋️",
    bg: "#F2EDE5",
    seller: "dustybooks",
    isFreshItem: true,
  },
  {
    id: "12",
    title: "Korean skincare gua sha",
    price: 450,
    category: "Korean",
    emoji: "💎",
    bg: "#F5F0F8",
    seller: "pinkarchive",
    isFreshItem: true,
  },
];

const CATEGORY_EMOJI: Record<string, string> = {
  Cottagecore: "🕯️",
  Kawaii: "🌸",
  Art: "🎨",
  Coquette: "🎀",
  Academia: "📚",
  Korean: "🇰🇷",
  Japanese: "🇯🇵",
  Coastal: "🌊",
  Y2K: "🫧",
  Botanical: "🌿",
  Minimalist: "🫙",
  default: "📦",
};

const CATEGORY_BG: Record<string, string> = {
  Cottagecore: "#FFF4EE",
  Kawaii: "#FDF0ED",
  Art: "#FEF0E8",
  Coquette: "#FBE8F2",
  Academia: "#F5F0E8",
  Korean: "#EEF4FB",
  Japanese: "#F0F4FA",
  Coastal: "#E8F4FB",
  Y2K: "#EDF5FB",
  Botanical: "#EDF3EE",
  default: "#F3F4F6",
};

export default function MasonryGrid({
  searchQuery = "",
  filterCategory = "",
  filterVibes = [],
  filterPriceMin,
  filterPriceMax,
  filterCondition = "",
}: {
  searchQuery?: string;
  filterCategory?: string;
  filterVibes?: string[];
  filterPriceMin?: number;
  filterPriceMax?: number;
  filterCondition?: string;
}) {
  const [pins, setPins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItems() {
      try {
        const { data, error } = await supabase
          .from("items")
          .select(
            "id, title, price, category, images, purchase_date, is_fresh, is_sold, listing_mode, listed_at, seller_id, profiles:seller_id(handle, name)",
          )
          .eq("is_sold", false)
          .eq("is_removed", false)
          .order("listed_at", { ascending: false })
          .limit(40);

        if (error || !data || data.length === 0) {
          setPins(FALLBACK_PINS);
          setLoading(false);
          return;
        }

        // For business items, fetch store names separately
        const businessItems = data.filter(
          (p: any) => p.listing_mode === "business",
        );
        const sellerIds = [
          ...new Set(businessItems.map((p: any) => p.seller_id)),
        ];

        let storeMap: Record<string, string> = {};
        if (sellerIds.length > 0) {
          const { data: stores } = await supabase
            .from("stores")
            .select("seller_id, name")
            .in("seller_id", sellerIds);
          if (stores) {
            stores.forEach((s: any) => {
              storeMap[s.seller_id] = s.name;
            });
          }
        }

        // Attach store name to each item
        const enriched = data.map((item: any) => ({
          ...item,
          _storeName: storeMap[item.seller_id] || null,
        }));

        setPins(enriched);
      } catch {
        setPins(FALLBACK_PINS);
      }
      setLoading(false);
    }
    loadItems();
  }, []);

  if (loading)
    return (
      <div
        style={{
          padding: "40px",
          textAlign: "center",
          color: "#7A8FA3",
          fontFamily: "DM Sans, sans-serif",
          fontSize: "13px",
        }}
      >
        Loading finds…
      </div>
    );

  return (
    <div style={{ padding: "4px 12px 80px" }}>
      <div
        className="masonry-wrap"
        style={{ columns: "160px", columnGap: "12px" }}
      >
        {searchQuery.trim() &&
          pins.filter((pin) => {
            const q = searchQuery.toLowerCase().trim();
            return (
              pin.title?.toLowerCase().includes(q) ||
              pin.category?.toLowerCase().includes(q) ||
              (
                pin._storeName ||
                (pin.profiles as any)?.name ||
                pin.seller ||
                ""
              )
                .toLowerCase()
                .includes(q)
            );
          }).length === 0 && (
            <div
              style={{
                columnSpan: "all" as const,
                textAlign: "center",
                padding: "48px 20px",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>🔍</div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#2B4C6D",
                  marginBottom: "6px",
                }}
              >
                No results for "{searchQuery}"
              </div>
              <div style={{ fontSize: "13px", color: "#7A8FA3" }}>
                Try searching for a category, item name, or store
              </div>
            </div>
          )}
        {pins
          .filter((pin: any) => {
            // Search filter
            if (searchQuery.trim()) {
              const q = searchQuery.toLowerCase().trim();
              const titleMatch = pin.title?.toLowerCase().includes(q);
              const categoryMatch = pin.category?.toLowerCase().includes(q);
              const sellerMatch = (
                pin._storeName ||
                (pin.profiles as any)?.name ||
                pin.seller ||
                ""
              )
                .toLowerCase()
                .includes(q);
              if (!titleMatch && !categoryMatch && !sellerMatch) return false;
            }
            // Category filter
            if (filterCategory && pin.category !== filterCategory) return false;
            // Price filter
            if (
              filterPriceMin !== undefined &&
              Number(pin.price) < filterPriceMin
            )
              return false;
            if (
              filterPriceMax !== undefined &&
              Number(pin.price) > filterPriceMax
            )
              return false;
            // Condition filter
            if (filterCondition && pin.listing_mode !== filterCondition)
              return false;
            return true;
          })
          .map((pin: any, i: number) => {
            const isReal = !!pin.profiles;
            const cat = pin.category || "default";
            return (
              <div
                key={pin.id || i}
                style={{ breakInside: "avoid", marginBottom: "12px" }}
              >
                <PinCard
                  id={String(pin.id)}
                  title={pin.title}
                  price={Number(pin.price)}
                  category={cat}
                  emoji={
                    pin.emoji || CATEGORY_EMOJI[cat] || CATEGORY_EMOJI.default
                  }
                  bg={pin.bg || CATEGORY_BG[cat] || CATEGORY_BG.default}
                  seller={
                    isReal
                      ? pin.listing_mode === "business"
                        ? pin._storeName || (pin.profiles as any)?.name || ""
                        : (pin.profiles as any)?.name || ""
                      : pin.seller
                  }
                  image={pin.images?.[0] || undefined}
                  isFreshItem={
                    isReal ? pin.is_fresh === true : pin.isFreshItem === true
                  }
                  isNewItem={
                    isReal
                      ? pin.is_fresh !== true && pin.is_sold !== true
                      : false
                  }
                />
              </div>
            );
          })}
      </div>
    </div>
  );
}
