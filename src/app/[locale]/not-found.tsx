import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <div
            className="font-mono text-gold text-6xl md:text-8xl font-bold mb-4"
            aria-label="404"
          >
            404
          </div>
          <h1 className="font-serif text-4xl md:text-6xl mb-4">
            {t("title")}
          </h1>
          <p className="text-xl text-ash mb-8">{t("description")}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as={Link} href="/">
            {t("homeButton")}
          </Button>
          <Button as={Link} href="/music" variant="ghost">
            {t("musicButton")}
          </Button>
        </div>
      </div>
    </div>
  );
}
