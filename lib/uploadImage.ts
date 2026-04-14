export async function uploadImage(file: File): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName || cloudName === "paste_later") {
    return "https://placehold.co/400x400/FFF4EE/4173B0?text=Item";
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "ritzz_items");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData },
  );
  const data = await res.json();
  return data.secure_url;
}
