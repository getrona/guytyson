import { promises as fs } from "fs";
import path from "path";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { Timeline } from "@/components/about/Timeline";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} — Guy Tyson`,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent("Guy Tyson")}&subtitle=${encodeURIComponent("Compas Love")}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations("about");
  const tHome = useTranslations("home");

  // Read the biography file for the current locale
  const bioPath = path.join(process.cwd(), "content", `bio.${locale}.md`);
  let biography = "";

  try {
    biography = await fs.readFile(bioPath, "utf-8");
  } catch (error) {
    // Fallback to French if locale bio not found
    const fallbackPath = path.join(process.cwd(), "content", "bio.fr.md");
    biography = await fs.readFile(fallbackPath, "utf-8");
  }

  // Split biography into paragraphs
  const paragraphs = biography
    .split("\n\n")
    .filter((p) => p.trim().length > 0);

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Header: Portrait + Name + Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-24 md:mb-32">
          {/* Portrait */}
          <FadeUp>
            <div className="relative aspect-[4/5] max-w-lg mx-auto md:mx-0">
              <Image
                src="/media/portrait-01.svg"
                alt={`${t("title")} — Guy Tyson`}
                fill
                className="object-cover duotone-gold"
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            </div>
          </FadeUp>

          {/* Name + Roles */}
          <FadeUp delay={0.1} className="flex flex-col justify-center">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6">
              Guy Tyson
            </h1>
            <MonoLabel className="text-ash leading-relaxed">
              {t("roles")}
            </MonoLabel>
          </FadeUp>
        </div>

        {/* Biography */}
        <FadeUp delay={0.2}>
          <div className="max-w-[65ch] mx-auto mb-24 md:mb-32 space-y-6">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={cn(
                  index === 0
                    ? "font-serif text-2xl md:text-3xl leading-relaxed"
                    : "text-lg leading-relaxed text-bone/90"
                )}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </FadeUp>

        {/* Pull Quote */}
        <FadeUp delay={0.3}>
          <div className="max-w-4xl mx-auto text-center mb-24 md:mb-32">
            <blockquote className="font-serif text-3xl md:text-5xl lg:text-6xl italic text-gold leading-tight">
              "{tHome("journeyText")}"
            </blockquote>
          </div>
        </FadeUp>

        {/* Timeline */}
        <FadeUp delay={0.4}>
          <div className="mb-16">
            <h2 className="font-serif text-4xl md:text-6xl text-center mb-12 md:mb-16">
              {t("timeline")}
            </h2>
            <Timeline />
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

// Helper function to add className conditionally (since we can't import cn in server component scope)
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
