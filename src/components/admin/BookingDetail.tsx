"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import {
  sendDepositLinkAction,
  enableBalancePaymentAction,
  markBalancePaidOfflineAction,
  markBookingCompletedAction,
} from "@/app/actions/admin";
import type { BookingRequest } from "@/db/schema";

interface BookingDetailProps {
  booking: BookingRequest;
}

export function BookingDetail({ booking }: BookingDetailProps) {
  const router = useRouter();
  const [status, setStatus] = useState(booking.status);
  const [adminNotes, setAdminNotes] = useState(booking.adminNotes || "");
  const [agreedFeeCents, setAgreedFeeCents] = useState(
    booking.agreedFeeCents ? booking.agreedFeeCents / 100 : 0
  );
  const [currency, setCurrency] = useState(booking.currency || "USD");
  const [isSaving, setIsSaving] = useState(false);
  const [isSendingLink, setIsSendingLink] = useState(false);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offlineMethod, setOfflineMethod] = useState("cash");
  const [offlineReference, setOfflineReference] = useState("");
  const [paymentHistory, setPaymentHistory] = useState<any[]>([]);

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      const response = await fetch(`/api/admin/payments/${booking.id}`);
      const data = await response.json();
      setPaymentHistory(data.payments || []);
    } catch (error) {
      console.error("Failed to fetch payment history:", error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/admin/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          adminNotes,
          agreedFeeCents: Math.round(agreedFeeCents * 100),
          currency,
        }),
      });

      if (response.ok) {
        router.refresh();
        alert("Saved successfully");
      } else {
        alert("Failed to save");
      }
    } catch (error) {
      alert("Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendDepositLink = async () => {
    if (!agreedFeeCents || agreedFeeCents <= 0) {
      alert("Please set an agreed fee first");
      return;
    }

    if (!confirm("Send deposit payment link to client?")) {
      return;
    }

    setIsSendingLink(true);
    try {
      const result = await sendDepositLinkAction(booking.id);
      if (result.success) {
        alert("Deposit link sent successfully!");
        router.refresh();
      } else {
        alert(result.error || "Failed to send deposit link");
      }
    } catch (error) {
      alert("Failed to send deposit link");
    } finally {
      setIsSendingLink(false);
    }
  };

  const handleEnableBalancePayment = async () => {
    if (!confirm("Enable balance payment and send link to client?")) {
      return;
    }

    setIsSendingLink(true);
    try {
      const result = await enableBalancePaymentAction(booking.id);
      if (result.success) {
        alert("Balance payment enabled and link sent!");
        router.refresh();
      } else {
        alert(result.error || "Failed to enable balance payment");
      }
    } catch (error) {
      alert("Failed to enable balance payment");
    } finally {
      setIsSendingLink(false);
    }
  };

  const handleMarkBalancePaidOffline = async () => {
    if (!offlineMethod) {
      alert("Please select a payment method");
      return;
    }

    setIsSendingLink(true);
    try {
      const result = await markBalancePaidOfflineAction(
        booking.id,
        offlineMethod,
        offlineReference
      );
      if (result.success) {
        alert("Balance marked as paid!");
        setShowOfflineModal(false);
        setOfflineReference("");
        router.refresh();
        fetchPaymentHistory();
      } else {
        alert(result.error || "Failed to mark balance paid");
      }
    } catch (error) {
      alert("Failed to mark balance paid");
    } finally {
      setIsSendingLink(false);
    }
  };

  const handleMarkCompleted = async () => {
    if (!confirm("Mark booking as completed?")) {
      return;
    }

    setIsSaving(true);
    try {
      const result = await markBookingCompletedAction(booking.id);
      if (result.success) {
        alert("Booking marked as completed!");
        router.refresh();
      } else {
        alert(result.error || "Failed to mark completed");
      }
    } catch (error) {
      alert("Failed to mark completed");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/admin"
          className="text-gold hover:underline text-sm mb-4 inline-block"
        >
          ← Back to bookings
        </Link>
        <h1 className="font-serif text-3xl mb-2">
          Booking {booking.id.slice(0, 8)}
        </h1>
        <MonoLabel className="text-ash">
          Created {new Date(booking.createdAt).toLocaleString()}
        </MonoLabel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Event */}
          <section className="bg-night/50 border border-smoke p-6">
            <h2 className="font-serif text-2xl mb-4">Event</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-ash">Type</dt>
                <dd className="text-lg">{booking.eventType}</dd>
              </div>
              <div>
                <dt className="text-sm text-ash">Date & Time</dt>
                <dd className="text-lg">
                  {booking.eventDate} {booking.startTime && `at ${booking.startTime}`}
                </dd>
              </div>
              {booking.venueName && (
                <div>
                  <dt className="text-sm text-ash">Venue</dt>
                  <dd className="text-lg">{booking.venueName}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-ash">Location</dt>
                <dd className="text-lg">
                  {booking.city}, {booking.country}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ash">Expected attendance</dt>
                <dd className="text-lg">{booking.attendanceRange}</dd>
              </div>
              {booking.setting && (
                <div>
                  <dt className="text-sm text-ash">Setting</dt>
                  <dd className="text-lg">{booking.setting}</dd>
                </div>
              )}
            </dl>
          </section>

          {/* Performance & Budget */}
          <section className="bg-night/50 border border-smoke p-6">
            <h2 className="font-serif text-2xl mb-4">Performance & Budget</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-ash">Format</dt>
                <dd className="text-lg">{booking.performanceFormat}</dd>
              </div>
              <div>
                <dt className="text-sm text-ash">Set length</dt>
                <dd className="text-lg">{booking.setLengthMin} minutes</dd>
              </div>
              <div>
                <dt className="text-sm text-ash">Client budget</dt>
                <dd className="text-lg font-mono text-gold">
                  {booking.budgetAmount} {booking.budgetCurrency}
                </dd>
              </div>
              {booking.included && booking.included.length > 0 && (
                <div>
                  <dt className="text-sm text-ash">Included</dt>
                  <dd className="text-lg">{booking.included.join(", ")}</dd>
                </div>
              )}
              {booking.message && (
                <div>
                  <dt className="text-sm text-ash">Message</dt>
                  <dd className="text-lg whitespace-pre-wrap">{booking.message}</dd>
                </div>
              )}
            </dl>
          </section>

          {/* Contact */}
          <section className="bg-night/50 border border-smoke p-6">
            <h2 className="font-serif text-2xl mb-4">Contact</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-ash">Name</dt>
                <dd className="text-lg">{booking.contactName}</dd>
              </div>
              {booking.organization && (
                <div>
                  <dt className="text-sm text-ash">Organization</dt>
                  <dd className="text-lg">{booking.organization}</dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-ash">Email</dt>
                <dd className="text-lg">
                  <a href={`mailto:${booking.email}`} className="text-gold hover:underline">
                    {booking.email}
                  </a>
                </dd>
              </div>
              {booking.phone && (
                <div>
                  <dt className="text-sm text-ash">Phone / WhatsApp</dt>
                  <dd className="text-lg">
                    <a href={`tel:${booking.phone}`} className="text-gold hover:underline">
                      {booking.phone}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-sm text-ash">Preferred language</dt>
                <dd className="text-lg">{booking.locale}</dd>
              </div>
              {booking.referralSource && (
                <div>
                  <dt className="text-sm text-ash">How they heard about us</dt>
                  <dd className="text-lg">{booking.referralSource}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {/* Sidebar: Admin controls */}
        <div className="space-y-6">
          {/* Status */}
          <section className="bg-night/50 border border-smoke p-6">
            <h3 className="font-mono text-xs uppercase text-ash mb-4">Status</h3>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="form-select w-full mb-4"
            >
              <option value="new">New</option>
              <option value="in_review">In review</option>
              <option value="quoted">Quoted</option>
              <option value="deposit_paid">Deposit paid</option>
              <option value="balance_paid">Balance paid</option>
              <option value="completed">Completed</option>
              <option value="declined">Declined</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <h3 className="font-mono text-xs uppercase text-ash mb-4 mt-6">
              Agreed Fee
            </h3>
            <div className="flex gap-2 mb-4">
              <input
                type="number"
                value={agreedFeeCents || ""}
                onChange={(e) => setAgreedFeeCents(parseFloat(e.target.value) || 0)}
                className="form-input flex-1"
                placeholder="0"
                min="0"
                step="1"
              />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="form-select w-24"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="CAD">CAD</option>
                <option value="HTG">HTG</option>
                <option value="DOP">DOP</option>
              </select>
            </div>

            <h3 className="font-mono text-xs uppercase text-ash mb-4 mt-6">
              Admin Notes
            </h3>
            <textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              className="form-textarea w-full mb-4"
              rows={4}
              placeholder="Internal notes..."
            />

            <Button
              onClick={handleSave}
              variant="primary"
              disabled={isSaving}
              className="w-full"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </section>

          {/* Payment actions */}
          <section className="bg-night/50 border border-smoke p-6">
            <h3 className="font-mono text-xs uppercase text-ash mb-4">
              Payment Actions
            </h3>
            <div className="space-y-3">
              <Button
                variant="primary"
                onClick={handleSendDepositLink}
                disabled={isSendingLink || !agreedFeeCents || booking.status === "quoted"}
                className="w-full"
              >
                {isSendingLink
                  ? "Sending..."
                  : booking.status === "quoted"
                    ? "Deposit link sent"
                    : "Send deposit link"}
              </Button>
              <Button
                variant="ghost"
                onClick={handleEnableBalancePayment}
                disabled={
                  isSendingLink ||
                  booking.status !== "deposit_paid" ||
                  booking.balanceEnabled
                }
                className="w-full"
              >
                {booking.balanceEnabled
                  ? "Balance payment enabled"
                  : "Enable balance payment"}
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowOfflineModal(true)}
                disabled={
                  isSendingLink ||
                  booking.status === "balance_paid" ||
                  booking.status === "completed"
                }
                className="w-full"
              >
                Mark balance paid (offline)
              </Button>
              {booking.status === "balance_paid" && (
                <Button
                  variant="primary"
                  onClick={handleMarkCompleted}
                  disabled={isSaving}
                  className="w-full"
                >
                  Mark completed
                </Button>
              )}
            </div>
            {booking.status !== "quoted" && (
              <p className="text-xs text-ash mt-4">
                Set agreed fee and save, then click "Send deposit link"
              </p>
            )}
            {booking.quotedAt && (
              <p className="text-xs text-ash mt-4">
                Quoted: {new Date(booking.quotedAt).toLocaleString()}
              </p>
            )}
          </section>

          {/* Payment history */}
          {paymentHistory.length > 0 && (
            <section className="bg-night/50 border border-smoke p-6">
              <h3 className="font-mono text-xs uppercase text-ash mb-4">
                Payment History
              </h3>
              <div className="space-y-3">
                {paymentHistory.map((payment: any) => (
                  <div
                    key={payment.id}
                    className="border-b border-smoke pb-3 last:border-0"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-xs uppercase text-gold">
                        {payment.kind}
                      </span>
                      <span className="text-sm font-mono">
                        {(payment.amountCents / 100).toFixed(2)} {payment.currency}
                      </span>
                    </div>
                    <div className="text-xs text-ash">
                      Method: {payment.method}
                      {payment.offlineMethod && ` (${payment.offlineMethod})`}
                    </div>
                    {payment.reference && (
                      <div className="text-xs text-ash">Ref: {payment.reference}</div>
                    )}
                    <div className="text-xs text-ash">
                      {new Date(payment.paidAt).toLocaleString()}
                    </div>
                    {payment.stripeSessionId && (
                      <a
                        href={`https://dashboard.stripe.com/test/payments/${payment.stripePaymentIntent}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-gold hover:underline"
                      >
                        View in Stripe →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Offline payment modal */}
      {showOfflineModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-night border border-smoke max-w-md w-full p-6">
            <h3 className="font-serif text-2xl mb-4">Mark Balance Paid (Offline)</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Payment Method
                </label>
                <select
                  value={offlineMethod}
                  onChange={(e) => setOfflineMethod(e.target.value)}
                  className="form-select w-full"
                >
                  <option value="cash">Cash</option>
                  <option value="zelle">Zelle</option>
                  <option value="cashapp">CashApp</option>
                  <option value="moncash">MonCash</option>
                  <option value="wire">Wire transfer</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Reference / Transaction ID (optional)
                </label>
                <input
                  type="text"
                  value={offlineReference}
                  onChange={(e) => setOfflineReference(e.target.value)}
                  className="form-input w-full"
                  placeholder="TX12345..."
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => setShowOfflineModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleMarkBalancePaidOffline}
                disabled={isSendingLink}
                className="flex-1"
              >
                {isSendingLink ? "Saving..." : "Mark Paid"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
