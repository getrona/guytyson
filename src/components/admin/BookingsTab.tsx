"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MonoLabel } from "@/components/ui/MonoLabel";

interface Booking {
  id: string;
  status: string;
  eventDate: string;
  city: string;
  country: string;
  contactName: string;
  budgetAmount: string;
  budgetCurrency: string;
  createdAt: Date;
}

export function BookingsTab() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);

      const response = await fetch(`/api/admin/bookings?${params}`);
      const data = await response.json();
      setBookings(data.bookings || []);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "text-ember";
      case "quoted":
        return "text-gold";
      case "deposit_paid":
        return "text-blue-400";
      case "balance_paid":
      case "completed":
        return "text-green-400";
      case "declined":
      case "cancelled":
        return "text-ash";
      default:
        return "text-bone";
    }
  };

  return (
    <div>
      {/* Filter */}
      <div className="mb-6 flex items-center gap-4">
        <MonoLabel>Filter:</MonoLabel>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="form-select"
        >
          <option value="all">All</option>
          <option value="new">New</option>
          <option value="in_review">In review</option>
          <option value="quoted">Quoted</option>
          <option value="deposit_paid">Deposit paid</option>
          <option value="balance_paid">Balance paid</option>
          <option value="completed">Completed</option>
          <option value="declined">Declined</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="text-center py-12 text-ash">Loading...</div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-12 text-ash">No bookings found</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-smoke">
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  Created
                </th>
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  Event Date
                </th>
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  City
                </th>
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  Contact
                </th>
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  Budget
                </th>
                <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  onClick={() => router.push(`/admin/bookings/${booking.id}`)}
                  className="border-b border-smoke hover:bg-night/50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm">
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-sm">{booking.eventDate}</td>
                  <td className="py-3 px-4 text-sm">
                    {booking.city}, {booking.country}
                  </td>
                  <td className="py-3 px-4 text-sm">{booking.contactName}</td>
                  <td className="py-3 px-4 text-sm font-mono">
                    {booking.budgetAmount} {booking.budgetCurrency}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-mono text-xs uppercase ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {booking.status.replace(/_/g, " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
