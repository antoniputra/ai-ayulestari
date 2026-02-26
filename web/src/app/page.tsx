import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/article-card";
import { getHomepage, getArticles } from "@/lib/api";
import { HeroSection } from "@/components/hero-section";

export default async function HomePage() {
  const [homepage, articles] = await Promise.all([
    getHomepage(),
    getArticles(),
  ]);

  const featuredArticles = articles.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title={homepage.heroTitle}
        subtitle={homepage.heroSubtitle}
      />

      {/* Featured Articles */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Blog
            </span>
            <h2 className="text-3xl font-bold mt-2">Artikel Terbaru</h2>
          </div>
          <Link href="/blog">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-primary"
            >
              Lihat semua
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ml-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredArticles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="glass rounded-3xl p-12 text-center relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 gradient-bg rounded-full opacity-10 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Tertarik berkolaborasi?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Saya selalu terbuka untuk project menarik dan kesempatan berkolaborasi.
              Mari terhubung!
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/about">
                <Button className="gradient-bg text-white hover:opacity-90 px-6">
                  Tentang Saya
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="outline" className="px-6">
                  Baca Blog
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
