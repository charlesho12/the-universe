import type { ReactNode } from "react";
import type { BadgeVariant } from "./StatusBadge";
import StatusBadge from "./StatusBadge";
import type { LucideIcon } from "lucide-react";

interface PanelProps {
  title: string;
  icon?: LucideIcon;
  badge?: { variant: BadgeVariant; label: string };
  children: ReactNode;
  className?: string;
  /** Stagger index 1–8 for the CSS panel-N animation class */
  stagger?: number;
}

export default function Panel({
  title,
  icon: Icon,
  badge,
  children,
  className = "",
  stagger,
}: PanelProps) {
  const staggerClass = stagger ? `panel-${Math.min(stagger, 8)}` : "";

  return (
    <div
      className={`
        group relative flex flex-col border border-universe-border bg-universe-panel
        transition-all duration-200
        hover:border-universe-border/80 hover:shadow-[0_0_16px_rgba(245,158,11,0.05)]
        ${staggerClass}
        ${className}
      `}
    >
      {/* Corner accent */}
      <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-universe-amber/20 group-hover:border-universe-amber/40 transition-colors duration-200" />

      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-universe-border px-3 py-2">
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon size={11} className="text-universe-muted group-hover:text-universe-amber/70 transition-colors duration-200" />
          )}
          <span className="text-[10px] font-semibold tracking-[0.18em] text-universe-muted group-hover:text-universe-text transition-colors duration-200">
            {title}
          </span>
        </div>
        {badge && <StatusBadge variant={badge.variant} label={badge.label} />}
      </div>

      {/* Body */}
      <div className="flex-1 p-3">{children}</div>
    </div>
  );
}
