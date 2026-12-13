import { useTranslations } from "next-intl";
import { type Show } from "@/db/schema";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Button } from "@/components/ui/Button";

interface ShowsListProps {
  shows: Show[];
}

export function ShowsList({ shows }: ShowsListProps) {
  const t = useTranslations("shows");

  if (shows.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {shows.map((show) => {
        const date = new Date(show.startsAt);
        const dateStr = date.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        const timeStr = date.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        });

        return (
          <div
            key={show.id}
            className="group grid grid-cols-1 md:grid-cols-[180px_1fr_auto] gap-4 md:gap-8 items-center p-4 md:p-6 bg-night/50 border border-smoke hover:border-gold/30 transition-colors"
          >
            {/* Date block */}
            <div className="flex flex-col">
              <MonoLabel className="text-gold mb-1">{dateStr}</MonoLabel>
              <MonoLabel className="text-ash">{timeStr}</MonoLabel>
            </div>

            {/* City, country, venue */}
            <div className="space-y-1">
              <div className="text-xl font-medium">
                {show.city}, {show.country}
              </div>
              <div className="text-sm text-ash">{show.venue}</div>
            </div>

            {/* Status + Tickets */}
            <div className="flex items-center gap-4">
              {/* Status pill */}
              {show.status !== "on_sale" && (
                <span
                  className={`inline-block px-3 py-1 font-mono text-xs uppercase tracking-wider ${
                    show.status === "sold_out"
                      ? "bg-ember/20 text-ember border border-ember/40"
                      : show.status === "free"
                        ? "bg-gold/20 text-gold border border-gold/40"
                        : show.status === "cancelled"
                          ? "bg-smoke text-ash border border-smoke"
                          : ""
                  }`}
                >
                  {t(show.status)}
                </span>
              )}

              {/* Tickets button */}
              {show.ticketUrl && show.status !== "cancelled" && (
                <Button
                  as="a"
                  href={show.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  className="whitespace-nowrap"
                >
                  {t("tickets")}
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
