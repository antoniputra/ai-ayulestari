"use client";

import { motion } from "framer-motion";

interface BlogDetailContentProps {
    content: string;
}

export function BlogDetailContent({ content }: BlogDetailContentProps) {
    return (
        <motion.article
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="prose prose-invert prose-lg max-w-none
        prose-headings:font-semibold
        prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:gradient-text
        prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-foreground
        prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
        prose-a:text-primary prose-a:no-underline hover:prose-a:underline
        prose-strong:text-foreground prose-strong:font-semibold
        prose-code:text-primary prose-code:bg-secondary/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-secondary/30 prose-pre:border prose-pre:border-border/40 prose-pre:rounded-xl prose-pre:p-4
        prose-ol:text-muted-foreground prose-ul:text-muted-foreground
        prose-li:marker:text-primary/60
        prose-blockquote:border-l-primary/50 prose-blockquote:bg-secondary/20 prose-blockquote:rounded-r-lg prose-blockquote:py-1 prose-blockquote:px-4
        prose-hr:border-border/50
      "
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
    );
}

// Simple markdown-like renderer (for mock data)
function renderMarkdown(text: string): string {
    return text
        // Code blocks
        .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
        // Inline code
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        // Headers
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        // Bold
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        // Italic
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        // Ordered lists
        .replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>')
        // Unordered lists
        .replace(/^-\s+(.+)$/gm, '<li>$1</li>')
        // Wrap consecutive li elements
        .replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>')
        // Paragraphs
        .replace(/^(?!<[hupol])((?!^\s*$).+)$/gm, '<p>$1</p>')
        // Line breaks
        .replace(/\n\n/g, '\n');
}
