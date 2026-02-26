"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface HeroSectionProps {
    title: string;
    subtitle: string;
}

export function HeroSection({ title, subtitle }: HeroSectionProps) {
    return (
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
            {/* Animated background orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 30, -20, 0],
                        y: [0, -30, 20, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
                    style={{
                        background: "radial-gradient(circle, oklch(0.7 0.18 280), transparent 70%)",
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, -40, 20, 0],
                        y: [0, 20, -40, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl"
                    style={{
                        background: "radial-gradient(circle, oklch(0.75 0.15 195), transparent 70%)",
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, 20, -30, 0],
                        y: [0, -20, 30, 0],
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full opacity-10 blur-3xl"
                    style={{
                        background: "radial-gradient(circle, oklch(0.65 0.2 330), transparent 70%)",
                    }}
                />
            </div>

            {/* Grid pattern overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                {/* Profile photo */}
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8 flex justify-center"
                >
                    <div className="relative">
                        {/* Gradient ring */}
                        <div className="absolute -inset-1 rounded-full gradient-bg opacity-70 blur-sm" />
                        <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-background shadow-2xl shadow-primary/20">
                            <Image
                                src="/images/profile-hero.jpg"
                                alt="Ayu Lestari"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        {/* Online dot */}
                        <div className="absolute bottom-1 right-1 md:bottom-2 md:right-2 w-4 h-4 rounded-full gradient-bg border-2 border-background animate-pulse" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-sm text-muted-foreground">
                        <span className="w-2 h-2 rounded-full gradient-bg animate-pulse" />
                        Available for collaboration
                    </div>
                </motion.div>

                <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                >
                    <span className="gradient-text">{title}</span>
                </motion.h1>

                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    {subtitle}
                </motion.p>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex items-center justify-center gap-4"
                >
                    <Link href="/about">
                        <Button
                            size="lg"
                            className="gradient-bg text-white hover:opacity-90 px-8 text-base"
                        >
                            Tentang Saya
                        </Button>
                    </Link>
                    <Link href="/blog">
                        <Button
                            size="lg"
                            variant="outline"
                            className="px-8 text-base border-border/60 hover:border-primary/50"
                        >
                            Baca Blog
                        </Button>
                    </Link>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
                    >
                        <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
