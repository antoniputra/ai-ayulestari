# Personal Website — Ayu Lestari ✅

## Ringkasan

Website personal berhasil dibuat dengan stack **Next.js v16** + **Strapi v5** + **Tailwind CSS v4** + **Shadcn UI** dalam satu monorepo.

## Struktur Project

```
ayulestari/
├── package.json              # Root scripts (dev, build)
├── web/                      # Next.js v16 (Turbopack)
│   ├── src/app/              # Pages (App Router)
│   │   ├── layout.tsx        # Root layout + dark mode
│   │   ├── page.tsx          # Home page
│   │   ├── about/page.tsx    # About page
│   │   ├── blog/page.tsx     # Blog list
│   │   └── blog/[slug]/page.tsx # Blog detail
│   ├── src/components/       # UI components
│   │   ├── navbar.tsx        # Glassmorphism navbar
│   │   ├── footer.tsx        # Footer with social links
│   │   ├── hero-section.tsx  # Animated hero
│   │   ├── article-card.tsx  # Blog card
│   │   ├── about-content.tsx # About bio + skills
│   │   ├── blog-detail-content.tsx
│   │   └── ui/              # Shadcn components
│   ├── src/lib/api.ts        # Strapi API + mock data
│   └── .env.local            # Environment vars
└── cms/                      # Strapi v5 (SQLite)
    └── src/api/
        ├── article/          # Collection type
        ├── homepage/         # Single type
        └── about/            # Single type
```

## Cara Menjalankan

```bash
# Install root dependencies
npm install

# Jalankan frontend saja (mock data, tanpa Strapi)
npm run dev:web

# Jalankan Strapi CMS
npm run dev:cms

# Jalankan keduanya
npm run dev
```

- **Frontend**: http://localhost:3000
- **Strapi Admin**: http://localhost:1337/admin

## Fitur & Design

| Fitur | Detail |
|---|---|
| 🎨 Dark mode default | Violet→cyan gradient palette |
| ✨ Glassmorphism cards | Backdrop blur + semi-transparent borders |
| 🎬 Micro-animations | Framer Motion (hero orbs, staggered entries, hover) |
| 📱 Responsive | Mobile hamburger menu (Sheet), fluid grid |
| 🔤 Typography | Geist Sans/Mono fonts |
| 📝 Mock data | 4 sample artikel bahasa Indonesia |
| 🔗 Strapi API ready | Fallback ke mock data saat CMS tidak aktif |

## Verification Results

- ✅ `npm run build` — compiled successfully (Next.js 16.1.6 + Turbopack)
- ✅ All 4 routes render correctly: `/`, `/about`, `/blog`, `/blog/[slug]`
- ✅ SSG generates 4 blog detail pages from mock data
- ✅ Mock data fallback works when Strapi is offline

## Langkah Selanjutnya

1. Jalankan `npm run dev:cms`, buat admin account di Strapi
2. Tambahkan konten via Strapi Admin panel
3. Set API token di [.env.local](file:///Users/antoni/Project/ayulestari/web/.env.local) untuk production
4. Deploy (Vercel untuk frontend, Railway/Render untuk Strapi)
