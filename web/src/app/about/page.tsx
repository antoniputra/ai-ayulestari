import type { Metadata } from "next";
import Image from "next/image";
import { getAbout } from "@/lib/api";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
    title: "About",
    description: "Kenali lebih dekat Ayu Lestari — Social Media Strategist & Content Creator.",
};

export default async function AboutPage() {
    const about = await getAbout();

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="relative py-24 overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.75 0.15 195), transparent 70%)" }}
                />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
                    style={{ background: "radial-gradient(circle, oklch(0.7 0.18 280), transparent 70%)" }}
                />

                <div className="relative z-10 max-w-4xl mx-auto px-6">
                    <span className="text-primary text-sm font-medium uppercase tracking-wider">
                        About Me
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
                        Hi, saya <span className="gradient-text">{about.name}</span> 👋
                    </h1>
                </div>
            </section>

            {/* Feature photo banner */}
            <section className="max-w-4xl mx-auto px-6 -mt-8 mb-8">
                <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-3xl overflow-hidden">
                    {/* Gradient overlays for blending */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40 z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 mix-blend-overlay z-10" />
                    <Image
                        src="/images/profile-about.jpg"
                        alt="Ayu Lestari"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Bottom glass overlay with text */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8">
                        <div className="glass-strong rounded-2xl px-6 py-4 inline-block">
                            <p className="text-sm md:text-base text-foreground/90 font-medium">
                                ✨ Passionate about connecting brands with their audience
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <AboutContent about={about} />
        </div>
    );
}
