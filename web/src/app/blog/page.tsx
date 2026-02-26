import type { Metadata } from "next";
import { getArticles } from "@/lib/api";
import { ArticleCard } from "@/components/article-card";

export const metadata: Metadata = {
    title: "Blog",
    description: "Artikel tentang web development, desain, dan teknologi oleh Ayu Lestari.",
};

export default async function BlogPage() {
    const articles = await getArticles();

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="relative py-24 overflow-hidden">
                {/* Background glow */}
                <div
                    className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.7 0.18 280), transparent 70%)" }}
                />

                <div className="relative z-10 max-w-6xl mx-auto px-6">
                    <span className="text-primary text-sm font-medium uppercase tracking-wider">
                        Blog
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4">
                        Semua <span className="gradient-text">Artikel</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl">
                        Tulisan tentang web development, desain, dan hal menarik lainnya dari
                        dunia teknologi.
                    </p>
                </div>
            </section>

            {/* Article Grid */}
            <section className="max-w-6xl mx-auto px-6 pb-24 -mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article, i) => (
                        <ArticleCard key={article.id} article={article} index={i} />
                    ))}
                </div>

                {articles.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">
                            Belum ada artikel. Nantikan konten menarik di sini!
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
}
