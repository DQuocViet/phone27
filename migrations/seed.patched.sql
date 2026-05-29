-- Seed data for Phone27
-- Run: npm run db:seed:local  OR  npm run db:seed:remote
-- NOTE: Replace Kqr2hxhv45SIK/iskkpxYr8KM/kHgGxi/Zp7rD1sHBgcHgxo5OFYgNSgDR4/UMZJk3v/TE/Ob/pxEfKoiY+l1975Kvd2KPAfidcyys/HY9tNp+P2gpkRJozxOuoO7aAk with actual hash via: npx tsx scripts/seed.ts

-- Admin user (password: Admin@123456)
INSERT OR IGNORE INTO users (email, password_hash, name, role)
VALUES (
  'admin@phone27.vn',
  'SEED_PASSWORD_PLACEHOLDER',
  'Admin Phone27',
  'admin'
);

-- Products
INSERT OR IGNORE INTO products (name, slug, brand, model, storage, color, condition, price, original_price, stock_quantity, warranty, description, status, is_featured, is_hot)
VALUES
  (
    'iPhone 15 Pro Max 256GB',
    'iphone-15-pro-max-256gb',
    'Apple',
    'iPhone 15 Pro Max',
    '256GB',
    'Black Titanium',
    'like-new',
    28500000,
    34990000,
    5,
    '12 tháng',
    'iPhone 15 Pro Max 256GB máy đẹp 99%, còn bảo hành hãng, đầy đủ phụ kiện, pin 98%.',
    'active',
    1,
    1
  ),
  (
    'iPhone 14 Pro Max 256GB',
    'iphone-14-pro-max-256gb',
    'Apple',
    'iPhone 14 Pro Max',
    '256GB',
    'Deep Purple',
    'like-new',
    22000000,
    29990000,
    3,
    '6 tháng',
    'iPhone 14 Pro Max 256GB Like New 99%, đầy đủ phụ kiện, pin 95%, máy đẹp không tì vết.',
    'active',
    1,
    1
  ),
  (
    'iPhone 13 Pro 256GB',
    'iphone-13-pro-256gb',
    'Apple',
    'iPhone 13 Pro',
    '256GB',
    'Sierra Blue',
    'good',
    16500000,
    23990000,
    4,
    '3 tháng',
    'iPhone 13 Pro 256GB máy đẹp 95%, pin 90%, hoạt động ổn định, đầy đủ chức năng.',
    'active',
    1,
    0
  ),
  (
    'iPhone 12 Pro Max 256GB',
    'iphone-12-pro-max-256gb',
    'Apple',
    'iPhone 12 Pro Max',
    '256GB',
    'Pacific Blue',
    'good',
    12000000,
    21990000,
    6,
    '3 tháng',
    'iPhone 12 Pro Max 256GB máy đẹp 90-95%, pin 88%, chơi game mượt, chụp ảnh đẹp.',
    'active',
    1,
    0
  ),
  (
    'Apple Watch Series 9 45mm',
    'apple-watch-series-9-45mm',
    'Apple',
    'Apple Watch Series 9',
    NULL,
    'Midnight',
    'like-new',
    8500000,
    10990000,
    3,
    '6 tháng',
    'Apple Watch Series 9 45mm Like New, dây đeo còn mới, pin tốt, đầy đủ hộp và phụ kiện.',
    'active',
    0,
    0
  ),
  (
    'MacBook Air M2 8GB 256GB',
    'macbook-air-m2-256gb',
    'Apple',
    'MacBook Air M2',
    '256GB',
    'Midnight',
    'like-new',
    22000000,
    28990000,
    2,
    '6 tháng',
    'MacBook Air M2 2022 Like New 99%, chip M2 mạnh mẽ, pin 95 cycles, đầy đủ sạc và hộp.',
    'active',
    0,
    0
  ),
  (
    'iPad Pro 12.9" M2 256GB',
    'ipad-pro-129-m2-256gb',
    'Apple',
    'iPad Pro 12.9" M2',
    '256GB',
    'Space Gray',
    'like-new',
    19500000,
    28990000,
    2,
    '6 tháng',
    'iPad Pro 12.9 inch M2 2022 Like New, màn hình ProMotion 120Hz, chip M2 siêu mạnh, đầy đủ phụ kiện.',
    'active',
    0,
    0
  );

-- Product images
INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/1a1a1a/f5ef42?text=iPhone+15+Pro+Max', NULL, 0
FROM products p WHERE p.slug = 'iphone-15-pro-max-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/1c1c1e/f5ef42?text=iPhone+15+Pro+Max+2', NULL, 1
FROM products p WHERE p.slug = 'iphone-15-pro-max-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/2d1b69/ffffff?text=iPhone+14+Pro+Max', NULL, 0
FROM products p WHERE p.slug = 'iphone-14-pro-max-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/2d1b69/ffffff?text=iPhone+14+Pro+Max+2', NULL, 1
FROM products p WHERE p.slug = 'iphone-14-pro-max-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/4a90d9/ffffff?text=iPhone+13+Pro', NULL, 0
FROM products p WHERE p.slug = 'iphone-13-pro-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/1a5276/ffffff?text=iPhone+12+Pro+Max', NULL, 0
FROM products p WHERE p.slug = 'iphone-12-pro-max-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/1a1a1a/ffffff?text=Apple+Watch+S9', NULL, 0
FROM products p WHERE p.slug = 'apple-watch-series-9-45mm';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/1c1c1e/f5ef42?text=MacBook+Air+M2', NULL, 0
FROM products p WHERE p.slug = 'macbook-air-m2-256gb';

INSERT OR IGNORE INTO product_images (product_id, image_url, r2_key, sort_order)
SELECT p.id, 'https://placehold.co/400x400/2c2c2e/ffffff?text=iPad+Pro+M2', NULL, 0
FROM products p WHERE p.slug = 'ipad-pro-129-m2-256gb';
