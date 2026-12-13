import { FieldError } from "react-hook-form";
import { useTranslations } from "next-intl";
import { ReactElement, cloneElement, isValidElement, HTMLAttributes } from "react";

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: FieldError;
  children: React.ReactNode;
  htmlFor?: string;
}

export function FormField({
  label,
  required,
  error,
  children,
  htmlFor,
}: FormFieldProps) {
  const tErrors = useTranslations("booking.errors");
  
  // Generate a unique ID if not provided
  const fieldId = htmlFor || `field-${label.toLowerCase().replace(/\s+/g, "-")}`;

  // Clone the child and add the ID if it's a valid element
  const childWithId = isValidElement(children)
    ? cloneElement(children as ReactElement<HTMLAttributes<HTMLElement>>, { id: fieldId } as any)
    : children;

  return (
    <div className="form-field">
      {label && (
        <label htmlFor={fieldId} className="block text-sm font-medium mb-2">
          {label}
          {required && <span className="text-gold ml-1" aria-label="required">*</span>}
        </label>
      )}
      {childWithId}
      {error && (
        <p className="text-ember text-sm mt-2" role="alert">
          {tErrors(error.message as any)}
        </p>
      )}
    </div>
  );
}
