import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug, getArticles } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BlogDetailContent } from "@/components/blog-detail-content";

interface BlogDetailPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: BlogDetailPageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);
    if (!article) return { title: "Article Not Found" };

    return {
        title: article.title,
        description: article.excerpt,
    };
}

export async function generateStaticParams() {
    const articles = await getArticles();
    return articles.map((article) => ({ slug: article.slug }));
}

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="relative py-24 overflow-hidden">
                {/* Background glow */}
                <div
                    className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.7 0.18 280), transparent 70%)" }}
                />

                <div className="relative z-10 max-w-3xl mx-auto px-6">
                    {/* Back button */}
                    <Link href="/blog">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="mb-6 text-muted-foreground hover:text-foreground -ml-2"
                        >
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
                                className="mr-1"
                            >
                                <path d="m12 19-7-7 7-7" />
                                <path d="M19 12H5" />
                            </svg>
                            Kembali ke Blog
                        </Button>
                    </Link>

                    {/* Meta */}
                    <div className="flex items-center gap-3 mb-4">
                        {article.category && (
                            <Badge
                                variant="secondary"
                                className="bg-primary/10 text-primary border-0"
                            >
                                {article.category}
                            </Badge>
                        )}
                        <time className="text-sm text-muted-foreground" dateTime={article.publishedAt}>
                            {formatDate(article.publishedAt)}
                        </time>
                        {article.readTime && (
                            <>
                                <span className="text-muted-foreground/50">·</span>
                                <span className="text-sm text-muted-foreground">{article.readTime}</span>
                            </>
                        )}
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                        {article.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {article.excerpt}
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="max-w-3xl mx-auto px-6 pb-24 -mt-4">
                <Separator className="mb-10 bg-border/50" />

                <BlogDetailContent content={article.content} />

                <Separator className="my-10 bg-border/50" />

                {/* Footer navigation */}
                <div className="flex justify-between items-center">
                    <Link href="/blog">
                        <Button variant="ghost" className="text-muted-foreground hover:text-primary">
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
                                className="mr-1"
                            >
                                <path d="m12 19-7-7 7-7" />
                                <path d="M19 12H5" />
                            </svg>
                            Semua Artikel
                        </Button>
                    </Link>

                    <Button
                        variant="ghost"
                        className="text-muted-foreground hover:text-primary"
                        onClick={undefined}
                    >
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
                            className="mr-1"
                        >
                            <path d="m5 12 7-7 7 7" />
                            <path d="M12 19V5" />
                        </svg>
                        Ke Atas
                    </Button>
                </div>
            </section>
        </div>
    );
}
