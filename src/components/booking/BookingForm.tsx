"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations, useLocale } from "next-intl";
import { bookingSchema, step1Schema, step2Schema, step3Schema, type BookingFormData } from "@/lib/validation/booking";
import { submitBooking } from "@/app/actions/booking";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "./ProgressBar";
import { Step1Event } from "./Step1Event";
import { Step2Budget } from "./Step2Budget";
import { Step3Contact } from "./Step3Contact";

export function BookingForm() {
  const t = useTranslations("booking");
  const tErrors = useTranslations("booking.errors");
  const locale = useLocale();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: "onBlur",
    defaultValues: {
      budgetCurrency: "USD",
      preferredLanguage: locale as "fr" | "ht" | "en" | "es",
      included: [],
      consent: false,
      website: "", // honeypot
    },
  });

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

  /**
   * Validate current step before advancing
   */
  const validateStep = async (step: number): Promise<boolean> => {
    let fields: (keyof BookingFormData)[] = [];

    if (step === 1) {
      fields = Object.keys(step1Schema.shape) as (keyof BookingFormData)[];
    } else if (step === 2) {
      fields = Object.keys(step2Schema.shape) as (keyof BookingFormData)[];
    } else if (step === 3) {
      fields = Object.keys(step3Schema.shape) as (keyof BookingFormData)[];
    }

    return await trigger(fields);
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep((prev) => prev + 1);
      setSubmitError(null);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev - 1);
    setSubmitError(null);
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitBooking(locale, data);

      if (result.success) {
        setIsSuccess(true);
      } else {
        setSubmitError(result.error || "generic");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError("generic");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="text-6xl mb-6">✓</div>
        <h2 className="font-serif text-4xl md:text-5xl text-gold mb-6">
          {t("success.title")}
        </h2>
        <p className="text-xl text-bone/80 mb-8 max-w-lg mx-auto">
          {t("success.text")}
        </p>
        {whatsappNumber && (
          <Button
            as="a"
            href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
          >
            {t("success.whatsapp")}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <ProgressBar currentStep={currentStep} totalSteps={3} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Honeypot field (hidden) */}
        <input
          type="text"
          {...register("website")}
          style={{ position: "absolute", left: "-9999px" }}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Step 1: Event */}
        {currentStep === 1 && (
          <Step1Event register={register} errors={errors} watch={watch} />
        )}

        {/* Step 2: Performance & budget */}
        {currentStep === 2 && (
          <Step2Budget
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
          />
        )}

        {/* Step 3: Contact */}
        {currentStep === 3 && (
          <Step3Contact register={register} errors={errors} watch={watch} />
        )}

        {/* Error message */}
        {submitError && (
          <div
            className="p-4 bg-ember/10 border border-ember/30 text-ember rounded"
            role="alert"
          >
            {tErrors(submitError as any)}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between pt-8 border-t border-smoke">
          {currentStep > 1 ? (
            <Button type="button" onClick={handlePrev} variant="ghost">
              {t("prev")}
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 3 ? (
            <Button type="button" onClick={handleNext} variant="primary">
              {t("next")}
            </Button>
          ) : (
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "..." : t("submit")}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
