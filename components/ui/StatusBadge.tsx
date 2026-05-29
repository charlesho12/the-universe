export type BadgeVariant = "ready" | "inactive" | "awaiting" | "nominal" | "alert";

const styles: Record<BadgeVariant, string> = {
  ready:    "text-universe-green  bg-universe-green/10  border-universe-green/30",
  inactive: "text-universe-muted  bg-universe-muted/10  border-universe-muted/20",
  awaiting: "text-universe-amber  bg-universe-amber/10  border-universe-amber/30",
  nominal:  "text-universe-cyan   bg-universe-cyan/10   border-universe-cyan/30",
  alert:    "text-universe-red    bg-universe-red/10    border-universe-red/30",
};

const dots: Record<BadgeVariant, string> = {
  ready:    "bg-universe-green  animate-pulse-dot",
  inactive: "bg-universe-muted",
  awaiting: "bg-universe-amber  animate-pulse-dot",
  nominal:  "bg-universe-cyan",
  alert:    "bg-universe-red    animate-pulse-dot",
};

interface StatusBadgeProps {
  variant: BadgeVariant;
  label: string;
}

export default function StatusBadge({ variant, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[9px] font-medium tracking-widest ${styles[variant]}`}
    >
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${dots[variant]}`} />
      {label}
    </span>
  );
}
