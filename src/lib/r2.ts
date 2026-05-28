import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function uploadToR2(
  file: File,
  folder: string = "products"
): Promise<{ key: string; url: string }> {
  const { env } = getCloudflareContext();
  const ext = file.name.split(".").pop() || "jpg";
  const key = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const buffer = await file.arrayBuffer();
  await env.R2.put(key, buffer, {
    httpMetadata: {
      contentType: file.type || "image/jpeg",
    },
  });

  const publicUrl = env.R2_PUBLIC_URL || "";
  return {
    key,
    url: `${publicUrl}/${key}`,
  };
}

export async function deleteFromR2(key: string): Promise<void> {
  const { env } = getCloudflareContext();
  await env.R2.delete(key);
}
