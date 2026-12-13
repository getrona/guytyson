import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { AdminTabs } from "@/components/admin/AdminTabs";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-ink">
      <AdminHeader />
      <main className="max-w-[1600px] mx-auto px-4 py-8">
        <AdminTabs />
      </main>
    </div>
  );
}
