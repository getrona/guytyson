"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error("Error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="mb-8">
          <div
            className="font-mono text-ember text-5xl md:text-7xl font-bold mb-4"
            aria-label="Error"
          >
            ⚠
          </div>
          <h1 className="font-serif text-4xl md:text-6xl mb-4">{t("title")}</h1>
          <p className="text-xl text-ash mb-8">{t("description")}</p>
          {error.digest && (
            <p className="font-mono text-xs text-smoke mb-4">
              ID: {error.digest}
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={reset}>{t("tryAgain")}</Button>
          <Button as="a" href="/" variant="ghost">
            {t("homeButton")}
          </Button>
        </div>
      </div>
    </div>
  );
}
