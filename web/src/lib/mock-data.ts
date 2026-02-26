import type { Article, Homepage, About } from "./api";

// ----- Mock Data: Social Media Strategist -----

export const mockArticles: Article[] = [
    {
        id: 1,
        title: "5 Strategi Konten Instagram yang Meningkatkan Engagement 300%",
        slug: "strategi-konten-instagram-engagement",
        excerpt:
            "Pelajari cara membangun strategi konten Instagram yang terbukti meningkatkan engagement rate secara drastis di tahun 2026.",
        content: `
## Mengapa Engagement Rate Penting?

Engagement rate adalah metrik utama yang menentukan keberhasilan strategi social media Anda. Semakin tinggi engagement, semakin besar jangkauan organik yang Anda dapatkan.

### 1. Kenali Audiens Anda Secara Mendalam

Sebelum membuat konten, pahami siapa yang mengikuti Anda. Gunakan **Instagram Insights** untuk melihat demografi, waktu aktif, dan jenis konten yang paling disukai.

### 2. Gunakan Formula Hook yang Kuat

Baris pertama caption adalah segalanya. Gunakan pertanyaan provokatif, statistik mengejutkan, atau pernyataan kontroversial untuk menghentikan scroll pengguna.

### 3. Konsistensi Visual Branding

Bangun identitas visual yang kuat dengan:
- Palet warna yang konsisten
- Template feed yang rapi
- Font dan style yang seragam

### 4. Manfaatkan Carousel dan Reels

Carousel mendapatkan engagement rate hingga **3x lebih tinggi** dibanding single post. Sementara Reels menjangkau audiens baru 2x lebih efektif.

### 5. Bangun Komunitas, Bukan Sekadar Followers

Balas komentar, buat polling di Stories, dan adakan live session. Koneksi personal akan meningkatkan loyalitas audiens Anda.

### Kesimpulan

Engagement bukan soal jumlah likes, tapi soal membangun hubungan nyata dengan audiens. Terapkan 5 strategi ini secara konsisten dan lihat hasilnya dalam 30 hari.
    `,
        publishedAt: "2026-02-20T10:00:00.000Z",
        readTime: "5 min",
        category: "Instagram",
    },
    {
        id: 2,
        title: "Panduan Lengkap TikTok Marketing untuk Brand di 2026",
        slug: "panduan-tiktok-marketing-2026",
        excerpt:
            "TikTok tetap menjadi platform terkuat untuk brand awareness. Ini panduan lengkap memaksimalkan TikTok untuk bisnis Anda.",
        content: `
## Mengapa TikTok Masih Relevan di 2026?

Dengan lebih dari **2 miliar pengguna aktif**, TikTok tetap menjadi platform nomor satu untuk menjangkau Gen Z dan Millennials.

### Algoritma TikTok: Cara Kerjanya

TikTok menggunakan sistem rekomendasi berbasis **interest graph**, bukan social graph. Artinya, konten bagus bisa viral meskipun Anda baru mulai.

Faktor utama algoritma:
- **Watch time** — berapa lama orang menonton video Anda
- **Engagement** — likes, comments, shares, dan saves
- **Relevancy** — kesesuaian dengan tren dan niche

### Jenis Konten yang Viral

1. **Educational content** — tips singkat dan actionable
2. **Behind the scenes** — proses kreatif yang autentik
3. **Storytelling** — narasi yang membuat penonton penasaran
4. **Trend hijacking** — ikut tren sambil tetap relevan dengan brand

### Optimasi Profil Brand

- Bio yang jelas dan mengandung CTA
- Link ke landing page atau Linktree
- Konten highlight di pinned posts
- Jadwal posting yang konsisten (3-5x per minggu)

### Kesimpulan

TikTok marketing bukan sekadar ikut-ikutan tren. Dibutuhkan strategi konten yang solid, konsistensi, dan pemahaman mendalam tentang audiens target Anda.
    `,
        publishedAt: "2026-02-15T08:00:00.000Z",
        readTime: "6 min",
        category: "TikTok",
    },
    {
        id: 3,
        title: "Cara Membuat Content Calendar yang Efektif",
        slug: "membuat-content-calendar-efektif",
        excerpt:
            "Content calendar adalah fondasi dari strategi social media yang sukses. Pelajari cara menyusunnya dengan tepat.",
        content: `
## Apa itu Content Calendar?

Content calendar adalah dokumen perencanaan yang mengatur jadwal publikasi konten di seluruh platform social media Anda. Ini bukan sekadar jadwal posting, tapi **peta strategis** konten Anda.

### Komponen Content Calendar

Setiap entry di content calendar harus mencakup:
- **Tanggal dan waktu posting**
- **Platform** (Instagram, TikTok, LinkedIn, dll.)
- **Jenis konten** (carousel, reel, story, post)
- **Caption dan hashtag**
- **Visual atau asset yang dibutuhkan**
- **Tujuan** (awareness, engagement, conversion)

### Tools yang Direkomendasikan

1. **Notion** — untuk perencanaan dan kolaborasi tim
2. **Later** — scheduling dan visual planner
3. **Canva** — desain konten yang cepat dan konsisten
4. **Google Sheets** — sederhana tapi powerful untuk tim kecil

### Tips Menyusun Content Calendar

- Rencanakan minimal **2 minggu ke depan**
- Sisipkan **content pillar** yang seimbang
- Selalu sisakan ruang untuk konten reaktif dan tren
- Review performa mingguan untuk iterasi

### Content Pillar yang Wajib Ada

1. **Educate** — tips, tutorial, how-to
2. **Entertain** — humor, meme, behind the scenes
3. **Engage** — polling, Q&A, challenge
4. **Inspire** — success story, motivasi, testimonial

### Kesimpulan

Content calendar yang baik menghemat waktu, mengurangi stres, dan memastikan konsistensi brand Anda di semua platform.
    `,
        publishedAt: "2026-02-10T12:00:00.000Z",
        readTime: "4 min",
        category: "Strategy",
    },
    {
        id: 4,
        title: "Memahami Analytics Social Media: KPI yang Benar-Benar Penting",
        slug: "analytics-social-media-kpi-penting",
        excerpt:
            "Jangan terjebak vanity metrics! Pelajari KPI social media yang benar-benar berdampak pada pertumbuhan bisnis.",
        content: `
## Vanity Metrics vs Actionable Metrics

Banyak brand terjebak mengejar **vanity metrics** seperti jumlah followers tanpa memahami metrik yang benar-benar berdampak pada bisnis.

### KPI yang Wajib Dipantau

1. **Engagement Rate** — persentase interaksi dibanding reach
2. **Reach dan Impressions** — seberapa luas konten Anda tersebar
3. **Click-Through Rate (CTR)** — berapa orang yang mengklik link Anda
4. **Conversion Rate** — berapa yang melakukan aksi yang diinginkan
5. **Share of Voice** — perbandingan brand mention vs kompetitor

### Cara Membaca Data dengan Benar

Jangan hanya melihat angka, pahami **tren** dan **konteks**:
- Bandingkan performa mingguan, bukan harian
- Segmentasi berdasarkan jenis konten dan platform
- Perhatikan korelasi antara posting time dan engagement

### Tools Analytics Terbaik

- **Meta Business Suite** — untuk Instagram dan Facebook
- **TikTok Analytics** — built-in di TikTok Pro account
- **Google Analytics** — untuk tracking traffic dari social media
- **Sprout Social** — all-in-one analytics dan reporting

### Membuat Report yang Bermakna

Report bulanan yang baik harus menjawab:
- Apa yang berhasil dan mengapa?
- Apa yang tidak berhasil dan apa pelajarannya?
- Rekomendasi untuk bulan depan

### Kesimpulan

Data tanpa insight adalah angka semata. Pelajari cara membaca analytics dengan benar untuk membuat keputusan strategi yang lebih cerdas.
    `,
        publishedAt: "2026-02-05T14:00:00.000Z",
        readTime: "5 min",
        category: "Analytics",
    },
];

export const mockHomepage: Homepage = {
    heroTitle: "Ayu Lestari",
    heroSubtitle:
        "Social Media Strategist & Content Creator. Membantu brand membangun kehadiran digital yang kuat dan berpengaruh.",
};

export const mockAbout: About = {
    name: "Ayu Lestari",
    bio: "Saya adalah seorang Social Media Strategist yang passionate tentang digital marketing, content creation, dan brand storytelling. Dengan pengalaman lebih dari 5 tahun mengelola strategi social media untuk berbagai brand ternama, saya telah membantu klien meningkatkan engagement rate hingga 300% dan menumbuhkan komunitas online yang loyal.\n\nSaya percaya bahwa social media bukan sekadar platform posting, tapi alat powerful untuk membangun hubungan nyata antara brand dan audiens. Itulah mengapa saya selalu fokus pada strategi berbasis data, konten yang autentik, dan storytelling yang bermakna.\n\nDi waktu luang, saya suka membagikan tips social media melalui blog ini, menjadi pembicara di berbagai event digital marketing, dan terus belajar tren terbaru di dunia social media.",
    skills: [
        "Social Media Strategy",
        "Content Planning",
        "Instagram Marketing",
        "TikTok Marketing",
        "LinkedIn Marketing",
        "Copywriting",
        "Brand Storytelling",
        "Analytics & Reporting",
        "Canva & Adobe Creative",
        "Influencer Management",
        "Community Building",
        "Paid Social Ads",
    ],
};
