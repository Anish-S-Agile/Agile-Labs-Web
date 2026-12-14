import { cn } from "../../client/utils";

export function AxpertDocsMark({
  size = "sm",
  className,
}: {
  size?: "sm" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "bg-card-subtle inline-flex items-baseline gap-1.5 rounded-md",
        size === "sm" ? "px-2 py-1" : "px-4 py-2",
        className,
      )}
    >
      <span
        className={cn(
          "text-foreground font-bold tracking-tight",
          size === "sm" ? "text-sm" : "text-2xl sm:text-3xl",
        )}
      >
        Axpert
      </span>
      <span
        className={cn(
          "font-extrabold tracking-widest text-[#F47920] uppercase",
          size === "sm" ? "text-[10px]" : "text-sm sm:text-base",
        )}
      >
        Docs
      </span>
    </span>
  );
}
