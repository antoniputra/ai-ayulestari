import type { Metadata } from "next";
import { getAbout } from "@/lib/api";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
    title: "About",
    description: "Kenali lebih dekat Ayu Lestari — Software Engineer & Creative Developer.",
};

export default async function AboutPage() {
    const about = await getAbout();
    console.log('see', about)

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

            <AboutContent about={about} />
        </div>
    );
}
