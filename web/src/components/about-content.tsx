"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { About } from "@/lib/api";

interface AboutContentProps {
    about: About;
}

export function AboutContent({ about }: AboutContentProps) {
    return (
        <section className="max-w-4xl mx-auto px-6 pb-24 -mt-8">
            {/* Bio */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="glass rounded-2xl p-8 mb-8"
            >
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    Tentang Saya
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                    {about.bio.split("\n\n").map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            </motion.div>

            {/* Skills */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="glass rounded-2xl p-8 mb-8"
            >
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                        <path d="M12 20h9" />
                        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                    </svg>
                    Skills & Keahlian
                </h2>
                <div className="flex flex-wrap gap-2">
                    {about.skills.map((skill, i) => (
                        <motion.div
                            key={skill}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
                        >
                            <Badge
                                variant="secondary"
                                className="px-4 py-2 text-sm bg-secondary/80 hover:bg-primary/10 hover:text-primary transition-all duration-200 cursor-default"
                            >
                                {skill}
                            </Badge>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Experience Timeline */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="glass rounded-2xl p-8"
            >
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                    </svg>
                    Pengalaman
                </h2>
                <div className="space-y-6">
                    {[
                        {
                            period: "2023 — Present",
                            role: "Senior Social Media Strategist",
                            company: "Brand Agency Jakarta",
                            description: "Memimpin strategi social media untuk 10+ brand nasional. Meningkatkan engagement rate rata-rata 250% dan mengelola budget iklan sosial senilai ratusan juta rupiah.",
                        },
                        {
                            period: "2021 — 2023",
                            role: "Social Media Manager",
                            company: "Digital Marketing Agency",
                            description: "Mengelola akun social media untuk klien dari berbagai industri. Content planning, community management, influencer collaboration, dan analytics reporting.",
                        },
                        {
                            period: "2019 — 2021",
                            role: "Content Creator & Specialist",
                            company: "E-commerce Startup",
                            description: "Membuat konten kreatif untuk Instagram, TikTok, dan YouTube. Membangun brand voice dan visual identity dari nol hingga 100K+ followers.",
                        },
                    ].map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="relative pl-8 border-l-2 border-border/50 hover:border-primary/50 transition-colors duration-300"
                        >
                            <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full gradient-bg" />
                            <span className="text-xs text-primary font-medium uppercase tracking-wider">
                                {exp.period}
                            </span>
                            <h3 className="text-base font-semibold mt-1">
                                {exp.role}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-0.5">
                                {exp.company}
                            </p>
                            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
