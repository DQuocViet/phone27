import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  password_hash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("admin"),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
  updated_at: text("updated_at").notNull().default("(datetime('now'))"),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  brand: text("brand").notNull(),
  model: text("model"),
  storage: text("storage"),
  color: text("color"),
  condition: text("condition").notNull().default("good"), // new/like-new/good/fair
  price: real("price").notNull(),
  original_price: real("original_price"),
  stock_quantity: integer("stock_quantity").notNull().default(0),
  warranty: text("warranty"),
  description: text("description"),
  status: text("status").notNull().default("active"), // active/inactive
  is_featured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  is_hot: integer("is_hot", { mode: "boolean" }).notNull().default(false),
  deleted_at: text("deleted_at"),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
  updated_at: text("updated_at").notNull().default("(datetime('now'))"),
});

export const product_images = sqliteTable("product_images", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  product_id: integer("product_id").notNull().references(() => products.id),
  image_url: text("image_url").notNull(),
  r2_key: text("r2_key"),
  sort_order: integer("sort_order").notNull().default(0),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  order_code: text("order_code").notNull().unique(),
  customer_name: text("customer_name").notNull(),
  customer_phone: text("customer_phone").notNull(),
  customer_address: text("customer_address").notNull(),
  customer_note: text("customer_note"),
  total_amount: real("total_amount").notNull(),
  status: text("status").notNull().default("pending"), // pending/confirmed/shipping/completed/cancelled
  internal_note: text("internal_note"),
  stock_deducted: integer("stock_deducted", { mode: "boolean" }).notNull().default(false),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
  updated_at: text("updated_at").notNull().default("(datetime('now'))"),
});

export const order_items = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  order_id: integer("order_id").notNull().references(() => orders.id),
  product_id: integer("product_id").notNull().references(() => products.id),
  product_name: text("product_name").notNull(),
  unit_price: real("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
  subtotal: real("subtotal").notNull(),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
});

export const inventory_logs = sqliteTable("inventory_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  product_id: integer("product_id").notNull().references(() => products.id),
  order_id: integer("order_id"),
  type: text("type").notNull(), // deduct/restore/manual
  quantity: integer("quantity").notNull(),
  before_quantity: integer("before_quantity").notNull(),
  after_quantity: integer("after_quantity").notNull(),
  note: text("note"),
  created_at: text("created_at").notNull().default("(datetime('now'))"),
});
