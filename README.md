# Phone27 - Website Bán Điện Thoại

> Uy tín tạo nên thương hiệu | 436A đường 3/2 | 034.222.0901

## Tech Stack

- **Frontend**: Next.js 15, App Router, Tailwind CSS v4
- **Adapter**: `@opennextjs/cloudflare`
- **Database**: Cloudflare D1 (SQLite)
- **Storage**: Cloudflare R2
- **ORM**: Drizzle ORM
- **Auth**: JWT (jose) + HTTP-only cookie
- **Deployment**: Cloudflare Pages

---

## Cài đặt local

```bash
npm install
```

---

## Chạy local (development)

```bash
npm run dev
```

> Tailwind v4 không cần `tailwind.config.ts`. CSS theme ở `src/app/globals.css`.

---

## Setup Cloudflare (lần đầu deploy)

### 1. Tạo D1 Database

```bash
npx wrangler d1 create phone27-db
```

Copy `database_id` → paste vào `wrangler.toml`:
```toml
[[d1_databases]]
database_id = "paste-your-id-here"
```

### 2. Chạy Migration

```bash
# Local
npm run db:migrate:local

# Remote (sau khi có database_id thật)
npm run db:migrate:remote
```

### 3. Tạo password hash cho admin và seed data

```bash
npx tsx scripts/seed.ts
```

Script sẽ tạo file `migrations/seed.patched.sql` với password hash thật.

```bash
# Seed local
wrangler d1 execute phone27-db --local --file=migrations/seed.patched.sql

# Seed remote
wrangler d1 execute phone27-db --remote --file=migrations/seed.patched.sql
```

**Admin credentials:**
- Email: `admin@phone27.vn`
- Password: `Admin@123456`

### 4. Tạo R2 Bucket

```bash
npx wrangler r2 bucket create phone27-images
```

Để public access hình ảnh, vào Cloudflare dashboard → R2 → phone27-images → Settings → **Allow Public Access**.

Copy Public URL → paste vào Cloudflare Pages env vars (bước 7).

### 5. Cấu hình Environment Variables

Trong Cloudflare Pages dashboard → Settings → Environment variables:

| Biến | Giá trị |
|------|---------|
| `JWT_SECRET` | Random string dài ≥32 ký tự |
| `R2_PUBLIC_URL` | URL public của R2 bucket (không có `/` cuối) |

> **Không** bao giờ commit `.env` hay secrets lên git.

### 6. Deploy lên Cloudflare Pages

```bash
npm run deploy
```

Hoặc thủ công:
```bash
npx opennextjs-cloudflare build
npx wrangler pages deploy .open-next/assets
```

---

## Cấu trúc thư mục

```
phone27/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Home
│   │   ├── san-pham/page.tsx           # Danh sách sản phẩm
│   │   ├── san-pham/[slug]/page.tsx    # Chi tiết sản phẩm
│   │   ├── gio-hang/page.tsx           # Giỏ hàng + checkout
│   │   ├── admin/                      # Khu vực admin (protected)
│   │   │   ├── page.tsx               # Dashboard
│   │   │   ├── login/page.tsx         # Đăng nhập
│   │   │   ├── san-pham/             # Quản lý sản phẩm
│   │   │   └── don-hang/             # Quản lý đơn hàng
│   │   └── api/                       # API routes
│   │       ├── products/             # Public product API
│   │       ├── orders/               # Public order API
│   │       └── admin/                # Admin API (JWT protected)
│   ├── components/
│   │   ├── layout/                    # Header, Footer, MobileBar
│   │   ├── home/                      # Home page sections
│   │   ├── products/                  # Product components
│   │   └── cart/                      # Cart context + provider
│   ├── lib/
│   │   ├── auth.ts                    # JWT utilities
│   │   ├── crypto.ts                  # PBKDF2 password hashing
│   │   ├── r2.ts                      # R2 upload utilities
│   │   ├── utils.ts                   # Helpers (formatPrice, etc.)
│   │   └── db/                        # Drizzle schema + DB client
│   ├── middleware.ts                   # Auth middleware
│   └── types/index.ts                 # Shared TypeScript types
├── migrations/
│   ├── 0001_initial.sql               # DB schema
│   └── seed.sql                       # Seed data (cần chạy seed.ts trước)
├── scripts/seed.ts                    # Tạo password hash + seed.patched.sql
├── wrangler.toml                      # Cloudflare config
├── next.config.ts
├── open-next.config.ts
└── postcss.config.mjs
```

---

## API Reference

### Public
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/api/products` | Danh sách SP (filter: search, brand, min_price, max_price, sort, page) |
| GET | `/api/products/:slug` | Chi tiết SP |
| POST | `/api/orders` | Tạo đơn hàng |

### Admin (cần JWT cookie)
| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/admin/login` | Đăng nhập |
| POST | `/api/admin/logout` | Đăng xuất |
| GET | `/api/admin/me` | Thông tin user |
| GET/POST | `/api/admin/products` | List/Tạo SP |
| GET/PUT/DELETE | `/api/admin/products/:id` | Chi tiết/Sửa/Xóa SP |
| POST | `/api/admin/upload` | Upload ảnh lên R2 |
| GET | `/api/admin/orders` | Danh sách đơn hàng |
| GET | `/api/admin/orders/:id` | Chi tiết đơn hàng |
| PUT | `/api/admin/orders/:id/status` | Đổi trạng thái (tự động hoàn stock khi hủy) |
| PUT | `/api/admin/orders/:id/note` | Ghi chú nội bộ |

---

## Đổi thông tin shop

Tìm và thay thế trong codebase:

| Thông tin | File | Vị trí |
|-----------|------|--------|
| Số điện thoại `034.222.0901` | Toàn bộ | Search & replace |
| Địa chỉ `436A đường 3/2` | `components/home/contact-section.tsx` | Trực tiếp |
| Tên `Quý Trọng` | `components/home/contact-section.tsx` | Trực tiếp |
| Link Zalo | Tìm `zalo.me/0342220901` | Search & replace |
| Màu accent `#f5ef42` | `src/app/globals.css` → `@theme` | `--color-accent` |
| Admin email | `migrations/seed.sql` | Email insert |

---

## Tính năng nổi bật

- **Inventory transaction**: Tạo đơn → trừ stock → ghi log (D1 batch)
- **Stock restore**: Hủy đơn → hoàn stock tự động nếu đã trừ
- **Cart localStorage**: Không cần backend session
- **PBKDF2 password**: Edge-compatible, không dùng bcrypt
- **Mobile-first**: Bottom bar cố định (Gọi/Zalo/Giỏ hàng)
- **Image R2**: Không lưu local, upload lên Cloudflare R2
# phone27
