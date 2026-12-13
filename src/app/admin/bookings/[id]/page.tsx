import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { BookingDetail } from "@/components/admin/BookingDetail";

export default async function BookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  const { id } = await params;

  const booking = await db
    .select()
    .from(bookingRequests)
    .where(eq(bookingRequests.id, id))
    .limit(1)
    .then((res) => res[0]);

  if (!booking) {
    return (
      <div className="min-h-screen bg-ink">
        <AdminHeader />
        <main className="max-w-[1600px] mx-auto px-4 py-8">
          <div className="text-center py-12">
            <p className="text-xl text-ash">Booking not found</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink">
      <AdminHeader />
      <main className="max-w-[1600px] mx-auto px-4 py-8">
        <BookingDetail booking={booking} />
      </main>
    </div>
  );
}
