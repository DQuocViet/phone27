// Must work in both Node.js (seed script) AND edge runtime (Cloudflare)
const ITERATIONS = 310000;
const SALT_LENGTH = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const derivedBits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, hash: "SHA-256", iterations: ITERATIONS },
    key,
    256
  );
  const hash = new Uint8Array(derivedBits);
  const combined = new Uint8Array(SALT_LENGTH + 32);
  combined.set(salt);
  combined.set(hash, SALT_LENGTH);
  // Convert to base64 safely
  let binary = "";
  for (let i = 0; i < combined.length; i++) {
    binary += String.fromCharCode(combined[i]);
  }
  return btoa(binary);
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  try {
    const binaryStr = atob(stored);
    const combined = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) combined[i] = binaryStr.charCodeAt(i);
    const salt = combined.slice(0, SALT_LENGTH);
    const storedHash = combined.slice(SALT_LENGTH);
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const derivedBits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, hash: "SHA-256", iterations: ITERATIONS },
      key,
      256
    );
    const hash = new Uint8Array(derivedBits);
    // Constant-time comparison
    let equal = hash.length === storedHash.length;
    for (let i = 0; i < hash.length; i++) {
      if (hash[i] !== storedHash[i]) equal = false;
    }
    return equal;
  } catch {
    return false;
  }
}
