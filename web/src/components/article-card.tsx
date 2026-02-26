"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/lib/api";

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

interface ArticleCardProps {
    article: Article;
    index?: number;
}

export function ArticleCard({ article, index = 0 }: ArticleCardProps) {
    return (
        <motion.article
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <Link href={`/blog/${article.slug}`} className="group block">
                <div className="glass rounded-2xl p-6 h-full transition-all duration-300 hover:bg-card/70 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                    {/* Category & Read Time */}
                    <div className="flex items-center gap-2 mb-4">
                        {article.category && (
                            <Badge
                                variant="secondary"
                                className="bg-primary/10 text-primary border-0 text-xs"
                            >
                                {article.category}
                            </Badge>
                        )}
                        {article.readTime && (
                            <span className="text-xs text-muted-foreground">
                                {article.readTime}
                            </span>
                        )}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                        {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                    </p>

                    {/* Date & Arrow */}
                    <div className="flex items-center justify-between">
                        <time className="text-xs text-muted-foreground" dateTime={article.publishedAt}>
                            {formatDate(article.publishedAt)}
                        </time>
                        <span className="text-primary text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Baca
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="group-hover:translate-x-1 transition-transform duration-200"
                            >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </span>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
