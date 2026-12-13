import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { FadeUp } from "@/components/ui/FadeUp";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Button } from "@/components/ui/Button";
import { PressPhotoGrid } from "@/components/press/PressPhotoGrid";
import { CopyBioButton } from "@/components/press/CopyBioButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "press" });

  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} — Guy Tyson`,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent("Press & EPK")}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

// Short bio from .kiro/steering/03_CONTENT.md section C
const shortBios = {
  fr: "Chanteur, compositeur, producteur et guitariste haïtien, Guy Tyson chante depuis l'âge de cinq ans. Fidèle au compas love, il écrit des mélodies qui parlent au cœur, d'Haïti aux Caraïbes jusqu'aux États-Unis. Son nouveau single, My Baby Man, arrive bientôt.",
  ht: "Guy Tyson se yon chantè, konpozitè, pwodiktè ak gitaris ayisyen ki ap chante depi li te gen senk an. Li fidèl ak konpa lanmou, li ekri melodi ki pale ak kè moun, depi Ayiti rive nan Karayib la ak Etazini. Nouvo single li a, My Baby Man, ap rive talè konsa.",
  en: "Haitian singer, songwriter, producer and guitarist Guy Tyson has been singing since he was five. Devoted to compas love, he writes melodies that speak straight to the heart, from Haiti to the Caribbean and across the United States. His new single, My Baby Man, is coming soon.",
  es: "Cantante, compositor, productor y guitarrista haitiano, Guy Tyson canta desde los cinco años. Fiel al compas love, escribe melodías que hablan al corazón, desde Haití hasta el Caribe y Estados Unidos. Su nuevo sencillo, My Baby Man, llega muy pronto.",
};

const pressPhotos = [
  { src: "/media/press/guy-tyson-photo-1.svg", alt: "Guy Tyson Official Photo 1" },
  { src: "/media/press/guy-tyson-photo-2.svg", alt: "Guy Tyson Official Photo 2" },
  { src: "/media/press/guy-tyson-photo-3.svg", alt: "Guy Tyson Official Photo 3" },
  { src: "/media/press/guy-tyson-photo-4.svg", alt: "Guy Tyson Official Photo 4" },
];

export default async function PressPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations("press");
  const tFooter = useTranslations("footer");

  const bio = shortBios[locale as keyof typeof shortBios] || shortBios.fr;

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <FadeUp>
          <div className="text-center mb-16 md:mb-24">
            <MonoLabel className="text-gold mb-4">{t("title")}</MonoLabel>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl">
              Press & EPK
            </h1>
          </div>
        </FadeUp>

        {/* Short Bio */}
        <FadeUp delay={0.1}>
          <section className="mb-16 md:mb-24">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-3xl md:text-4xl">{t("shortBio")}</h2>
                <CopyBioButton 
                  bio={bio} 
                  copyLabel={t("copyBio")} 
                  copiedLabel={t("copied")}
                />
              </div>
              <p className="text-xl md:text-2xl leading-relaxed text-bone/90">
                {bio}
              </p>
            </div>
          </section>
        </FadeUp>

        {/* Photos */}
        <FadeUp delay={0.2}>
          <section className="mb-16 md:mb-24">
            <h2 className="font-serif text-3xl md:text-4xl mb-8 text-center">
              {t("photos")}
            </h2>
            <PressPhotoGrid 
              photos={pressPhotos} 
              downloadLabel={t("downloadPhoto")}
            />
          </section>
        </FadeUp>

        {/* Downloads */}
        <FadeUp delay={0.3}>
          <section className="mb-16 md:mb-24">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl mb-8">{t("download")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <a
                  href="/media/press/guy-tyson-epk.pdf"
                  download
                  className="block p-6 bg-night/50 border border-smoke hover:border-gold transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <MonoLabel className="text-gold mb-2">EPK</MonoLabel>
                      <p className="text-sm text-ash">Electronic Press Kit</p>
                    </div>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-gold"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                </a>

                <a
                  href="/media/press/tech-rider.pdf"
                  download
                  className="block p-6 bg-night/50 border border-smoke hover:border-gold transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <MonoLabel className="text-gold mb-2">{t("rider")}</MonoLabel>
                      <p className="text-sm text-ash">Technical Rider</p>
                    </div>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-gold"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </section>
        </FadeUp>

        {/* Logo */}
        <FadeUp delay={0.4}>
          <section className="mb-16 md:mb-24">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl mb-8">Logo</h2>
              <div className="bg-night/50 border border-smoke p-8">
                <img
                  src="/media/press/guy-tyson-logo.svg"
                  alt="Guy Tyson Logo"
                  className="w-full max-w-md mx-auto mb-6"
                />
                <div className="text-center">
                  <a
                    href="/media/press/guy-tyson-logo.svg"
                    download
                    className="inline-flex items-center gap-2 text-gold hover:underline"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download Logo (SVG)
                  </a>
                </div>
              </div>
            </div>
          </section>
        </FadeUp>

        {/* Contact */}
        <FadeUp delay={0.5}>
          <section className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl mb-8">{t("contact")}</h2>
            <div className="bg-night/50 border border-smoke p-8">
              <div className="space-y-4">
                <div>
                  <MonoLabel className="text-ash mb-1">Press & Booking</MonoLabel>
                  <a
                    href={`mailto:${process.env.NEXT_PUBLIC_BOOKING_EMAIL || "booking@guytyson.com"}`}
                    className="text-xl text-gold hover:underline"
                  >
                    {process.env.NEXT_PUBLIC_BOOKING_EMAIL || "booking@guytyson.com"}
                  </a>
                </div>
                <div>
                  <MonoLabel className="text-ash mb-1">WhatsApp</MonoLabel>
                  <a
                    href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl text-gold hover:underline"
                  >
                    {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+1 234 567 8900"}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </FadeUp>
      </div>
    </div>
  );
}
