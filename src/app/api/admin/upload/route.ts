import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

async function uploadToR2(
  file: File,
  folder: string,
  env: CloudflareEnv
): Promise<{ url: string; key: string }> {
  const ext = file.name.split(".").pop() || "jpg";
  const key = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${ext}`;
  const buffer = await file.arrayBuffer();

  await env.R2.put(key, buffer, {
    httpMetadata: { contentType: file.type },
  });

  const url = `${env.R2_PUBLIC_URL}/${key}`;
  return { url, key };
}

export async function POST(request: Request) {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) {
      return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return Response.json({ success: false, error: "Không có file" }, { status: 400 });
    }
    if (!file.type.startsWith("image/") || !ALLOWED_TYPES.includes(file.type)) {
      return Response.json({ success: false, error: "Chỉ chấp nhận file ảnh" }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return Response.json(
        { success: false, error: "File không được quá 5MB" },
        { status: 400 }
      );
    }

    const { env } = getCloudflareContext();
    const result = await uploadToR2(file, "products", env);

    return Response.json({ success: true, data: result });
  } catch (error) {
    console.error("Upload error:", error);
    return Response.json({ success: false, error: "Upload thất bại" }, { status: 500 });
  }
}
