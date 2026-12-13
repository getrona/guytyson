import { forwardRef, ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonBaseProps {
  variant?: "primary" | "ghost";
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonBaseProps> & {
    as?: "button";
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof ButtonBaseProps> & {
    as: "a";
  };

type ButtonAsCustom<T extends ElementType> = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<T>, keyof ButtonBaseProps> & {
    as: T;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsCustom<ElementType>;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ as, variant = "primary", className, children, ...props }, ref) => {
    const Component = (as || "button") as ElementType;

    return (
      <Component
        ref={ref}
        className={cn(
          "px-6 py-3 min-h-[44px] font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-300 inline-block text-center",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          variant === "primary" && [
            "bg-gold text-ink",
            "hover:bg-transparent hover:text-gold hover:outline hover:outline-1 hover:outline-gold",
          ],
          variant === "ghost" && [
            "border border-bone bg-transparent text-bone",
            "hover:bg-bone hover:text-ink",
          ],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Button.displayName = "Button";
