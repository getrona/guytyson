"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { subscribeToNewsletter } from "@/app/actions/newsletter";

export function Newsletter() {
  const t = useTranslations("newsletter");
  const locale = useLocale();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const result = await subscribeToNewsletter(email, locale, honeypot);

      if (result.success) {
        setStatus("success");
        setEmail("");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-12 bg-night">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl md:text-5xl mb-4">
              {t("title")}
            </h2>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="text-ash text-lg mb-8">{t("text")}</p>
          </FadeUp>

          <FadeUp delay={0.2}>
            {status === "success" ? (
              <div className="py-4">
                <p className="text-gold font-medium">{t("thanks")}</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                {/* Honeypot field (hidden) */}
                <input
                  type="text"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ position: "absolute", left: "-9999px" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("placeholder")}
                  required
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-3 bg-ink border border-smoke text-bone placeholder:text-ash focus:outline-none focus:border-gold transition-colors disabled:opacity-50"
                />
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? "..." : t("cta")}
                </Button>
              </form>
            )}

            {status === "error" && (
              <p className="text-ember text-sm mt-2">Something went wrong. Please try again.</p>
            )}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
