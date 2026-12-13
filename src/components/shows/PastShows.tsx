"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { type Show } from "@/db/schema";
import { ShowsList } from "./ShowsList";
import { Button } from "@/components/ui/Button";

interface PastShowsProps {
  shows: Show[];
}

export function PastShows({ shows }: PastShowsProps) {
  const t = useTranslations("shows");
  const [isOpen, setIsOpen] = useState(false);

  if (shows.length === 0) {
    return null;
  }

  return (
    <div className="border-t border-smoke pt-12">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center justify-between w-full text-left mb-6 transition-colors hover:text-gold"
      >
        <h2 className="font-serif text-3xl md:text-4xl">{t("past")}</h2>
        <span
          className={`text-gold transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="animate-fadeIn">
          <ShowsList shows={shows} />
        </div>
      )}
    </div>
  );
}
