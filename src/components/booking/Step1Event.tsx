import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { useTranslations } from "next-intl";
import { type BookingFormData } from "@/lib/validation/booking";
import { FormField } from "./FormField";

interface Step1EventProps {
  register: UseFormRegister<BookingFormData>;
  errors: FieldErrors<BookingFormData>;
  watch: UseFormWatch<BookingFormData>;
}

export function Step1Event({ register, errors, watch }: Step1EventProps) {
  const t = useTranslations("booking");
  const tFields = useTranslations("booking.fields");
  const tTypes = useTranslations("booking.eventTypes");
  const tRanges = useTranslations("booking.attendanceRanges");
  const tSettings = useTranslations("booking.settings");

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl md:text-4xl mb-8">{t("stepEvent")}</h2>

      {/* Event type */}
      <FormField label={tFields("eventType")} required error={errors.eventType}>
        <select
          {...register("eventType")}
          className="form-select w-full"
        >
          <option value="">—</option>
          <option value="concert">{tTypes("concert")}</option>
          <option value="club">{tTypes("club")}</option>
          <option value="wedding">{tTypes("wedding")}</option>
          <option value="private">{tTypes("private")}</option>
          <option value="corporate">{tTypes("corporate")}</option>
          <option value="church">{tTypes("church")}</option>
          <option value="other">{tTypes("other")}</option>
        </select>
      </FormField>

      {/* Date & time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label={tFields("eventDate")} required error={errors.eventDate}>
          <input
            type="date"
            {...register("eventDate")}
            className="form-input w-full"
          />
        </FormField>

        <FormField label={tFields("startTime")} error={errors.startTime}>
          <input
            type="time"
            {...register("startTime")}
            className="form-input w-full"
          />
        </FormField>
      </div>

      {/* Venue */}
      <FormField label={tFields("venue")} error={errors.venueName}>
        <input
          type="text"
          {...register("venueName")}
          className="form-input w-full"
          placeholder="Le nom de la salle, du club, de l'église..."
        />
      </FormField>

      {/* City & country */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label={tFields("city")} required error={errors.city}>
          <input
            type="text"
            {...register("city")}
            className="form-input w-full"
          />
        </FormField>

        <FormField label={tFields("country")} required error={errors.country}>
          <input
            type="text"
            {...register("country")}
            className="form-input w-full"
            placeholder="Haiti, USA, France..."
          />
        </FormField>
      </div>

      {/* Attendance */}
      <FormField label={tFields("attendance")} required error={errors.attendanceRange}>
        <select
          {...register("attendanceRange")}
          className="form-select w-full"
        >
          <option value="">—</option>
          <option value="under_100">{tRanges("under_100")}</option>
          <option value="100_300">{tRanges("100_300")}</option>
          <option value="300_1000">{tRanges("300_1000")}</option>
          <option value="1000_5000">{tRanges("1000_5000")}</option>
          <option value="5000_plus">{tRanges("5000_plus")}</option>
        </select>
      </FormField>

      {/* Setting */}
      <FormField label={tFields("setting")} error={errors.setting}>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              {...register("setting")}
              value="indoor"
              className="form-radio"
            />
            <span>{tSettings("indoor")}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              {...register("setting")}
              value="outdoor"
              className="form-radio"
            />
            <span>{tSettings("outdoor")}</span>
          </label>
        </div>
      </FormField>
    </div>
  );
}
