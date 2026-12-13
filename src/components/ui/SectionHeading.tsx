import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  children,
  className,
  as: Component = "h2",
}: SectionHeadingProps) {
  return (
    <Component
      className={cn(
        "font-serif text-4xl md:text-6xl lg:text-7xl font-normal text-bone",
        className
      )}
    >
      {children}
    </Component>
  );
}
