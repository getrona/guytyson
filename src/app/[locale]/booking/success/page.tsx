import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";

export const metadata = {
  title: "Payment Successful",
};

export default function BookingSuccessPage() {
  const t = useTranslations("pay");

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <FadeUp>
          <div className="text-6xl mb-6">✓</div>
          <h1 className="font-serif text-4xl md:text-5xl text-gold mb-6">
            Payment received!
          </h1>
          <p className="text-xl text-bone/80 mb-8">
            Thank you. We've sent you a receipt by email. We'll be in touch closer
            to your event date.
          </p>
          <Button as={Link} href="/" variant="primary">
            Back to home
          </Button>
        </FadeUp>
      </div>
    </div>
  );
}
