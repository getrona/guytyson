import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { FadeUp } from "@/components/ui/FadeUp";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { BookingForm } from "@/components/booking/BookingForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "booking" });

  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} — Guy Tyson`,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(t("title"))}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default function BookingPage() {
  const t = useTranslations("booking");
  const tNav = useTranslations("nav");

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <FadeUp>
          <div className="text-center mb-12 md:mb-16">
            <MonoLabel className="text-gold mb-4">{tNav("booking")}</MonoLabel>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6">
              {t("title")}
            </h1>
            <p className="text-xl md:text-2xl text-bone/80 max-w-3xl mx-auto">
              {t("intro")}
            </p>
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.1}>
          <div className="mt-12 md:mt-16">
            <BookingForm />
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
