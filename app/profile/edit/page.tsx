"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/uploadImage";

export default function EditProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [handle, setHandle] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [pins, setPins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [upAvatar, setUpAvatar] = useState(false);
  const [upBanner, setUpBanner] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }

      const { data: prof } = await supabase
        .from("profiles")
        .select("name, bio, handle, avatar_url, banner_url")
        .eq("id", user.id)
        .single();

      if (prof) {
        setName(prof.name || "");
        setBio(prof.bio || "");
        setHandle(prof.handle || "");
        setAvatarUrl(prof.avatar_url || "");
        setBannerUrl(prof.banner_url || "");
      }

      // Load their posts (pins)
      const { data: postsData } = await supabase
        .from("posts")
        .select("id, caption, images, type, created_at")
        .eq("seller_id", user.id)
        .order("created_at", { ascending: false });

      setPins(postsData || []);
      setLoading(false);
    }
    load();
  }, []);

  async function uploadAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUpAvatar(true);
    try {
      setAvatarUrl(await uploadImage(file));
    } catch {
      setError("Avatar upload failed");
    }
    setUpAvatar(false);
  }

  async function uploadBanner(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUpBanner(true);
    try {
      setBannerUrl(await uploadImage(file));
    } catch {
      setError("Banner upload failed");
    }
    setUpBanner(false);
  }

  async function save() {
    setError("");
    setSuccess("");
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    setSaving(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const { error: err } = await supabase
      .from("profiles")
      .update({
        name: name.trim(),
        bio: bio.trim(),
        avatar_url: avatarUrl,
        banner_url: bannerUrl,
      })
      .eq("id", user.id);
    if (err) {
      setError(err.message);
      setSaving(false);
      return;
    }
    setSuccess("Profile saved!");
    setTimeout(() => {
      setSuccess("");
      router.back();
    }, 1200);
    setSaving(false);
  }

  async function removePin(pinId: string) {
    if (!confirm("Remove this pin? It will be deleted from Explore.")) return;
    const { error: err } = await supabase
      .from("posts")
      .delete()
      .eq("id", pinId);
    if (err) {
      setError("Failed to remove: " + err.message);
      return;
    }
    setPins((prev) => prev.filter((p) => p.id !== pinId));
  }

  const inp: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1.5px solid #E5E7EB",
    fontSize: "14px",
    color: "#1A2E3F",
    fontFamily: "DM Sans, sans-serif",
    outline: "none",
    background: "#fff",
  };
  const lbl: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontWeight: 600,
    color: "#2B4C6D",
    marginBottom: "6px",
  };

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

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F9FAFB",
        fontFamily: "DM Sans, sans-serif",
        paddingBottom: "60px",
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
            fontWeight: 700,
            fontSize: "22px",
            color: "#2B4C6D",
            flex: 1,
          }}
        >
          Edit creator profile
        </span>
      </div>

      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "16px" }}>
        {/* ── BANNER ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            border: "1px solid rgba(43,76,109,0.06)",
            overflow: "hidden",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              position: "relative",
              height: "120px",
              background: bannerUrl
                ? `url(${bannerUrl}) center/cover`
                : "linear-gradient(160deg,#1a0f1e,#4a1942,#2B4C6D)",
            }}
          >
            <label
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.3)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(0,0,0,0.5)",
                  border: "0.5px solid rgba(255,255,255,0.3)",
                  borderRadius: "20px",
                  padding: "7px 14px",
                }}
              >
                <Upload size={12} color="rgba(255,255,255,0.9)" />
                <span
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.9)",
                    fontWeight: 500,
                  }}
                >
                  {upBanner ? "Uploading…" : "Change banner"}
                </span>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={uploadBanner}
                style={{ display: "none" }}
              />
            </label>
          </div>

          {/* Avatar inside card */}
          <div style={{ padding: "0 20px 20px", marginTop: "-28px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: "16px",
              }}
            >
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#EB8861",
                    border: "3px solid #fff",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "#fff",
                  }}
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    name[0]?.toUpperCase() || "?"
                  )}
                </div>
                <label
                  style={{
                    position: "absolute",
                    bottom: "1px",
                    right: "1px",
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: "#4173B0",
                    border: "2px solid #fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Upload size={9} color="#fff" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadAvatar}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <div>
                <label style={lbl}>Display name *</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  style={inp}
                />
              </div>
              <div>
                <label style={lbl}>Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell people about your style…"
                  rows={3}
                  style={{ ...inp, resize: "vertical" as any }}
                />
              </div>
              <div>
                <label style={lbl}>Handle</label>
                <div
                  style={{ ...inp, color: "#7A8FA3", background: "#F9FAFB" }}
                >
                  @{handle}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#7A8FA3",
                    marginTop: "4px",
                  }}
                >
                  Handle cannot be changed
                </div>
              </div>
            </div>

            {error && (
              <div
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "#DC2626",
                  marginTop: "14px",
                }}
              >
                ⚠️ {error}
              </div>
            )}
            {success && (
              <div
                style={{
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "#059669",
                  marginTop: "14px",
                }}
              >
                ✓ {success}
              </div>
            )}

            <button
              onClick={save}
              disabled={saving}
              style={{
                width: "100%",
                marginTop: "16px",
                background: saving ? "#E5E7EB" : "#4173B0",
                color: saving ? "#9CA3AF" : "#fff",
                border: "none",
                borderRadius: "14px",
                padding: "14px",
                fontSize: "14px",
                fontWeight: 700,
                cursor: saving ? "not-allowed" : "pointer",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {saving ? "Saving…" : "Save profile"}
            </button>
          </div>
        </div>

        {/* ── MANAGE PINS ── */}
        <div
          style={{
            background: "#fff",
            borderRadius: "18px",
            border: "1px solid rgba(43,76,109,0.06)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "16px 20px 12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(43,76,109,0.06)",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#7A8FA3",
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                }}
              >
                Your pins
              </div>
              <div
                style={{ fontSize: "12px", color: "#7A8FA3", marginTop: "2px" }}
              >
                {pins.length} pin{pins.length !== 1 ? "s" : ""} posted
              </div>
            </div>
          </div>

          {pins.length === 0 ? (
            <div style={{ padding: "32px", textAlign: "center" }}>
              <div style={{ fontSize: "36px", marginBottom: "8px" }}>📌</div>
              <div style={{ fontSize: "13px", color: "#7A8FA3" }}>
                No pins yet
              </div>
            </div>
          ) : (
            pins.map((pin, i) => (
              <div
                key={pin.id}
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "12px 16px",
                  alignItems: "center",
                  borderTop: i > 0 ? "1px solid rgba(43,76,109,0.04)" : "none",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "10px",
                    background: "#F3F4F6",
                    overflow: "hidden",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {pin.images?.[0] ? (
                    <img
                      src={pin.images[0]}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: "22px" }}>📌</span>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#2B4C6D",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {pin.caption || "No caption"}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#7A8FA3",
                      marginTop: "3px",
                      textTransform: "uppercase",
                      letterSpacing: "0.4px",
                    }}
                  >
                    {pin.type?.toUpperCase()}
                  </div>
                </div>
                <button
                  onClick={() => removePin(pin.id)}
                  style={{
                    background: "#FEF2F2",
                    color: "#DC2626",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
