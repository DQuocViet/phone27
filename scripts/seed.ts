#!/usr/bin/env node
/**
 * seed.ts - Generate admin password hash and output seed SQL
 *
 * Usage:
 *   npx tsx scripts/seed.ts
 *
 * Then apply the seed:
 *   Option A (local): npm run db:seed:local
 *   Option B (remote): npm run db:seed:remote
 *
 * Note: Run this script ONCE to get the real password hash,
 * then update migrations/seed.sql with the actual hash before seeding.
 */

import { randomBytes, pbkdf2Sync } from "crypto";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const PASSWORD = "Admin@123456";

function hashPassword(password: string): string {
  const salt = randomBytes(64);
  const hash = pbkdf2Sync(password, salt, 310000, 32, "sha256");
  const combined = Buffer.concat([salt, hash]);
  return combined.toString("base64");
}

const passwordHash = hashPassword(PASSWORD);

console.log("=".repeat(60));
console.log("Phone27 Admin Seed Script");
console.log("=".repeat(60));
console.log("");
console.log("Password:     ", PASSWORD);
console.log("Hash:         ", passwordHash);
console.log("");

// Patch seed.sql with the real hash
const seedSqlPath = join(process.cwd(), "migrations", "seed.sql");
let seedSql: string;

try {
  seedSql = readFileSync(seedSqlPath, "utf-8");
} catch {
  console.error("Error: Could not read migrations/seed.sql");
  process.exit(1);
}

if (!seedSql.includes("SEED_PASSWORD_PLACEHOLDER")) {
  console.warn(
    "Warning: SEED_PASSWORD_PLACEHOLDER not found in seed.sql.\n" +
    "The file may have already been patched or was modified manually."
  );
} else {
  const patched = seedSql.replace("SEED_PASSWORD_PLACEHOLDER", passwordHash);
  const outputPath = join(process.cwd(), "migrations", "seed.patched.sql");
  writeFileSync(outputPath, patched, "utf-8");
  console.log("Patched seed file written to:");
  console.log("  migrations/seed.patched.sql");
  console.log("");
  console.log("To seed the local D1 database, run:");
  console.log("  wrangler d1 execute phone27-db --local --file=migrations/seed.patched.sql");
  console.log("");
  console.log("To seed the remote D1 database, run:");
  console.log("  wrangler d1 execute phone27-db --remote --file=migrations/seed.patched.sql");
}

console.log("");
console.log("Alternatively, run this UPDATE SQL manually after initial seed:");
console.log("");
console.log(
  `UPDATE users SET password_hash = '${passwordHash}' WHERE email = 'admin@phone27.vn';`
);
console.log("");
console.log("=".repeat(60));
