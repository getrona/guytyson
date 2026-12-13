import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { useTranslations } from "next-intl";
import { type BookingFormData } from "@/lib/validation/booking";
import { FormField } from "./FormField";

interface Step3ContactProps {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
  watch: UseFormWatch<BookingFormData>;
}

export function Step3Contact({ register, errors, watch }: Step3ContactProps) {
  const t = useTranslations("booking");
  const tFields = useTranslations("booking.fields");

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl md:text-4xl mb-8">{t("stepContact")}</h2>

      {/* Name */}
      <FormField label={tFields("name")} required error={errors.contactName}>
        <input
          type="text"
          {...register("contactName")}
          className="form-input w-full"
        />
      </FormField>

      {/* Organization */}
      <FormField label={tFields("organization")} error={errors.organization}>
        <input
          type="text"
          {...register("organization")}
          className="form-input w-full"
          placeholder="Nom de votre entreprise, association..."
        />
      </FormField>

      {/* Email & phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label={tFields("email")} required error={errors.email}>
          <input
            type="email"
            {...register("email")}
            className="form-input w-full"
            autoComplete="email"
          />
        </FormField>

        <FormField label={tFields("phone")} error={errors.phone}>
          <input
            type="tel"
            {...register("phone")}
            className="form-input w-full"
            placeholder="+1 305 123 4567"
            autoComplete="tel"
          />
        </FormField>
      </div>

      {/* Preferred language */}
      <FormField label={tFields("language")} required error={errors.preferredLanguage}>
        <select
          {...register("preferredLanguage")}
          className="form-select w-full"
        >
          <option value="fr">Français</option>
          <option value="ht">Kreyòl</option>
          <option value="en">English</option>
          <option value="es">Español</option>
        </select>
      </FormField>

      {/* How did you hear about us */}
      <FormField label={tFields("referral")} error={errors.referralSource}>
        <input
          type="text"
          {...register("referralSource")}
          className="form-input w-full"
          placeholder="Instagram, ami, radio..."
        />
      </FormField>

      {/* Consent */}
      <FormField label="" required error={errors.consent}>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("consent")}
            className="form-checkbox mt-1"
          />
          <span className="text-sm">{tFields("consent")}</span>
        </label>
      </FormField>
    </div>
  );
}
