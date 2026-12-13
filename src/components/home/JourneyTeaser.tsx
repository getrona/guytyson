import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";

export function JourneyTeaser() {
  const t = useTranslations("home");

  return (
    <section className="py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto text-center">
        <FadeUp>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12">
            {/* Number 5 (age started singing) */}
            <div className="font-serif text-[clamp(8rem,20vw,16rem)] leading-none text-transparent outline-text">
              5
            </div>

            {/* Number 2013 (first release) */}
            <div className="font-serif text-[clamp(6rem,15vw,12rem)] leading-none text-transparent outline-text">
              2013
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="text-xl md:text-2xl text-bone max-w-3xl mx-auto mb-8 leading-relaxed">
            {t("journeyText")}
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <Button as={Link} href="/about" variant="ghost">
            {t("readBio")}
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
