import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from "react-hook-form";
import { useTranslations } from "next-intl";
import { type BookingFormData } from "@/lib/validation/booking";
import { FormField } from "./FormField";

interface Step2BudgetProps {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
  watch: UseFormWatch<BookingFormData>;
  setValue: UseFormSetValue<BookingFormData>;
}

export function Step2Budget({ register, errors, watch, setValue }: Step2BudgetProps) {
  const t = useTranslations("booking");
  const tFields = useTranslations("booking.fields");
  const tFormats = useTranslations("booking.formats");
  const tLengths = useTranslations("booking.setLengths");
  const tIncluded = useTranslations("booking.includedOptions");

  const included = watch("included") || [];

  const toggleIncluded = (value: "travel" | "hotel" | "ground" | "sound" | "backline") => {
    const current = included as ("travel" | "hotel" | "ground" | "sound" | "backline")[];
    if (current.includes(value)) {
      setValue("included", current.filter((v) => v !== value));
    } else {
      setValue("included", [...current, value]);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl md:text-4xl mb-8">{t("stepBudget")}</h2>

      {/* Performance format */}
      <FormField label={tFields("format")} required error={errors.performanceFormat}>
        <div className="space-y-3">
          <label className="flex items-start gap-3 cursor-pointer p-4 border border-smoke hover:border-gold/30 transition-colors">
            <input
              type="radio"
              {...register("performanceFormat")}
              value="solo_tracks"
              className="form-radio mt-1"
            />
            <span>{tFormats("solo_tracks")}</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer p-4 border border-smoke hover:border-gold/30 transition-colors">
            <input
              type="radio"
              {...register("performanceFormat")}
              value="acoustic"
              className="form-radio mt-1"
            />
            <span>{tFormats("acoustic")}</span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer p-4 border border-smoke hover:border-gold/30 transition-colors">
            <input
              type="radio"
              {...register("performanceFormat")}
              value="full_band"
              className="form-radio mt-1"
            />
            <span>{tFormats("full_band")}</span>
          </label>
        </div>
      </FormField>

      {/* Set length */}
      <FormField label={tFields("setLength")} required error={errors.setLengthMin}>
        <select
          {...register("setLengthMin")}
          className="form-select w-full"
        >
          <option value="">—</option>
          <option value="30">{tLengths("30")}</option>
          <option value="45">{tLengths("45")}</option>
          <option value="60">{tLengths("60")}</option>
          <option value="90">{tLengths("90")}</option>
        </select>
      </FormField>

      {/* Budget */}
      <FormField label={tFields("budget")} required error={errors.budgetAmount}>
        <div className="flex gap-4">
          <input
            type="number"
            {...register("budgetAmount", { valueAsNumber: true })}
            className="form-input flex-1"
            placeholder="5000"
            min="0"
            step="1"
          />
          <select
            {...register("budgetCurrency")}
            className="form-select w-32"
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="CAD">CAD</option>
            <option value="HTG">HTG</option>
            <option value="DOP">DOP</option>
          </select>
        </div>
      </FormField>

      {/* What's included */}
      <FormField label={tFields("included")}>
        <div className="space-y-2">
          {(["travel", "hotel", "ground", "sound", "backline"] as const).map((option) => (
            <label key={option} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={included.includes(option)}
                onChange={() => toggleIncluded(option)}
                className="form-checkbox"
              />
              <span>{tIncluded(option)}</span>
            </label>
          ))}
        </div>
      </FormField>

      {/* Message */}
      <FormField label={tFields("message")} error={errors.message}>
        <textarea
          {...register("message")}
          className="form-textarea w-full"
          rows={4}
          placeholder="Détails supplémentaires, demandes spécifiques..."
        />
      </FormField>
    </div>
  );
}
