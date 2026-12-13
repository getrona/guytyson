"use client";

import { useState } from "react";
import { BookingsTab } from "./BookingsTab";
import { ReleasesTab } from "./ReleasesTab";
import { ShowsTab } from "./ShowsTab";

type Tab = "bookings" | "releases" | "shows";

export function AdminTabs() {
  const [activeTab, setActiveTab] = useState<Tab>("bookings");

  const tabs: { id: Tab; label: string }[] = [
    { id: "bookings", label: "Bookings" },
    { id: "releases", label: "Releases" },
    { id: "shows", label: "Shows" },
  ];

  return (
    <div>
      {/* Tabs navigation */}
      <div className="flex gap-2 border-b border-smoke mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-mono text-sm uppercase tracking-wider transition-colors ${
              activeTab === tab.id
                ? "text-gold border-b-2 border-gold"
                : "text-ash hover:text-bone"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "bookings" && <BookingsTab />}
      {activeTab === "releases" && <ReleasesTab />}
      {activeTab === "shows" && <ShowsTab />}
    </div>
  );
}
