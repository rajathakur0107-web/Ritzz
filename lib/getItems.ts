import { supabase } from "./supabase";
import { isFresh } from "./utils";

export async function getFeedItems(category?: string) {
  let query = supabase
    .from("items")
    .select(
      `
      *,
      profiles (
        id,
        name,
        handle,
        avatar_url
      )
    `,
    )
    .eq("is_sold", false)
    .order("listed_at", { ascending: false })
    .limit(40);

  if (category && category !== "all") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Error fetching items:", error);
    return [];
  }
  return (data || []).filter((item: any) => isFresh(item.purchase_date));
}

export async function getItemById(id: string) {
  const { data } = await supabase
    .from("items")
    .select(
      `
      *,
      profiles (
        id,
        name,
        handle,
        avatar_url
      )
    `,
    )
    .eq("id", id)
    .single();
  return data;
}
