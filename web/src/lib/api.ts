// Strapi API configuration
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || "";

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

async function fetchAPI<T>(path: string, options: RequestInit = {}): Promise<T | null> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (STRAPI_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_TOKEN}`;
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api${path}`, {
      headers,
      ...options,
    });

    if (!res.ok) {
      console.error(`Strapi API error: ${res.status} ${res.statusText}`);
      return null;
    }

    const json: StrapiResponse<T> = await res.json();
    return json.data;
  } catch {
    console.error("Failed to fetch from Strapi. Using mock data.");
    return null;
  }
}

// ----- Types -----

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  publishedAt: string;
  readTime?: string;
  category?: string;
}

export interface Homepage {
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
}

export interface About {
  name: string;
  bio: string;
  profilePhoto?: string;
  skills: string[];
}

// ----- Mock Data -----

const mockArticles: Article[] = [
  {
    id: 1,
    title: "Membangun Web Modern dengan Next.js 16",
    slug: "membangun-web-modern-nextjs-16",
    excerpt: "Pelajari cara membangun website modern dengan Next.js 16, Turbopack, dan React 19 untuk performa terbaik.",
    content: `
## Pengenalan Next.js 16

Next.js 16 hadir dengan berbagai fitur baru yang revolusioner. Dengan **Turbopack** sebagai bundler default, proses development menjadi jauh lebih cepat.

### Fitur Utama

1. **Turbopack** - Bundler berbasis Rust yang 10x lebih cepat
2. **React 19 Support** - Dukungan penuh untuk Actions dan use()
3. **Partial Prerendering** - Navigasi instan dengan kombinasi static dan dynamic

### Getting Started

\`\`\`bash
npx create-next-app@latest my-app --turbopack
cd my-app
npm run dev
\`\`\`

### Kesimpulan

Next.js 16 adalah langkah besar dalam pengembangan web modern. Dengan performa yang luar biasa dan developer experience yang lebih baik, ini adalah pilihan terbaik untuk project web Anda berikutnya.
    `,
    publishedAt: "2026-02-20T10:00:00.000Z",
    readTime: "5 min",
    category: "Web Development",
  },
  {
    id: 2,
    title: "Panduan Lengkap Tailwind CSS v4",
    slug: "panduan-lengkap-tailwind-css-v4",
    excerpt: "Tailwind CSS v4 membawa perubahan besar dengan engine baru yang lebih cepat dan fitur-fitur modern.",
    content: `
## Apa yang Baru di Tailwind CSS v4?

Tailwind CSS v4 adalah rewrite total dengan engine baru berbasis Rust yang menawarkan performa kompilasi 10x lebih cepat.

### Fitur Utama

- **Zero Configuration** - Otomatis mendeteksi file template
- **CSS-first Configuration** - Konfigurasi langsung di CSS
- **Modern CSS Features** - Container queries, cascade layers
- **Faster Builds** - Engine baru berbasis Oxide

### Contoh Penggunaan

\`\`\`css
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.7 0.18 280);
}
\`\`\`

Tailwind CSS v4 menjadikan styling lebih mudah dan efisien dari sebelumnya.
    `,
    publishedAt: "2026-02-15T08:00:00.000Z",
    readTime: "4 min",
    category: "CSS",
  },
  {
    id: 3,
    title: "Mengenal Strapi v5 sebagai Headless CMS",
    slug: "mengenal-strapi-v5-headless-cms",
    excerpt: "Strapi v5 adalah CMS headless open-source terbaik untuk membangun API dengan cepat dan mudah.",
    content: `
## Apa itu Strapi v5?

Strapi adalah headless CMS open-source yang memungkinkan developer membangun API secara cepat tanpa harus coding dari nol.

### Keunggulan Strapi v5

1. **Content-Type Builder** - Buat struktur data dengan visual editor
2. **REST & GraphQL** - Dua pilihan API out of the box
3. **Role-Based Access** - Kontrol akses yang fleksibel
4. **Media Library** - Manajemen aset digital yang powerful

### Quick Start

\`\`\`bash
npx create-strapi@latest my-cms --quickstart
\`\`\`

Strapi v5 adalah pilihan sempurna untuk backend website personal, blog, atau aplikasi enterprise.
    `,
    publishedAt: "2026-02-10T12:00:00.000Z",
    readTime: "6 min",
    category: "Backend",
  },
  {
    id: 4,
    title: "Tips Desain UI/UX untuk Developer",
    slug: "tips-desain-ui-ux-developer",
    excerpt: "Pelajari prinsip-prinsip desain UI/UX yang bisa langsung diterapkan oleh developer tanpa background desain.",
    content: `
## Desain untuk Developer

Tidak perlu menjadi desainer profesional untuk membuat UI yang baik. Berikut tips yang bisa langsung Anda terapkan.

### 1. Konsistensi Visual

Gunakan design system atau design tokens untuk menjaga konsistensi warna, tipografi, dan spacing.

### 2. Hierarchy yang Jelas

Gunakan ukuran font, warna, dan spacing untuk membuat hierarki visual yang membantu pengguna memahami konten.

### 3. White Space

Jangan takut memberikan ruang kosong. White space membuat desain lebih bersih dan mudah dibaca.

### 4. Micro-interactions

Tambahkan animasi kecil pada hover, click, dan transisi halaman untuk pengalaman yang lebih hidup.

### Kesimpulan

Dengan menerapkan prinsip-prinsip sederhana ini, Anda bisa membuat UI yang jauh lebih baik tanpa harus menjadi desainer.
    `,
    publishedAt: "2026-02-05T14:00:00.000Z",
    readTime: "3 min",
    category: "Design",
  },
];

const mockHomepage: Homepage = {
  heroTitle: "Ayu Lestari",
  heroSubtitle: "Software Engineer & Creative Developer. Crafting beautiful digital experiences with modern web technologies.",
};

const mockAbout: About = {
  name: "Ayu Lestari",
  bio: "Saya adalah seorang Software Engineer yang passionate tentang web development, UI/UX design, dan open-source. Dengan pengalaman lebih dari 5 tahun di industri teknologi, saya telah bekerja dengan berbagai teknologi modern termasuk React, Next.js, Node.js, dan banyak lagi.\n\nSaya percaya bahwa teknologi harus membuat hidup lebih mudah dan indah. Itulah mengapa saya selalu fokus pada kualitas kode, performa, dan pengalaman pengguna dalam setiap project yang saya kerjakan.\n\nDi waktu luang, saya suka menulis artikel tentang web development, berbagi pengetahuan melalui blog ini, dan berkontribusi ke project open-source.",
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "Docker",
    "Git",
    "Figma",
    "REST API",
    "GraphQL",
    "CI/CD",
  ],
};

// ----- API Functions -----

export async function getHomepage(): Promise<Homepage> {
  const data = await fetchAPI<Homepage>("/homepage?populate=*");
  return data || mockHomepage;
}

export async function getAbout(): Promise<About> {
  const data = await fetchAPI<About>("/about?populate=*");
  return data || mockAbout;
}

export async function getArticles(): Promise<Article[]> {
  const data = await fetchAPI<Article[]>(
    "/articles?populate=*&sort=publishedAt:desc"
  );
  return data || mockArticles;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const data = await fetchAPI<Article[]>(
    `/articles?filters[slug][$eq]=${slug}&populate=*`
  );
  if (data && data.length > 0) return data[0];
  return mockArticles.find((a) => a.slug === slug) || null;
}
