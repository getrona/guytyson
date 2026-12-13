import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";

export function BookingCTA() {
  const t = useTranslations("home");

  return (
    <section className="relative overflow-hidden">
      <div className="bg-gold py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-12 text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-ink mb-6">
              {t("bookingTitle")}
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="text-lg md:text-xl text-ink/80 max-w-2xl mx-auto mb-8">
              {t("bookingText")}
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <Button
              as={Link}
              href="/booking"
              variant="primary"
              className="bg-ink text-gold hover:bg-transparent hover:text-ink hover:outline-ink"
            >
              {t("bookNow")}
            </Button>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
