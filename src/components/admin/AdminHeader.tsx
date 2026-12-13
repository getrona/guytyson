"use client";

import { logoutAdmin } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";

export function AdminHeader() {
  const handleLogout = async () => {
    await logoutAdmin();
  };

  return (
    <header className="border-b border-smoke bg-night/50 backdrop-blur">
      <div className="max-w-[1600px] mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="font-serif text-2xl">Guy Tyson Admin</h1>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          Log out
        </Button>
      </div>
    </header>
  );
}
