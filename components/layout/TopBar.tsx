"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Activity, Cpu, ChevronLeft } from "lucide-react";

function buildBreadcrumb(pathname: string): { label: string; href: string }[] {
  const crumbs: { label: string; href: string }[] = [
    { label: "UNIVERSE", href: "/" },
  ];
  if (pathname.startsWith("/spaces/finance")) {
    crumbs.push({ label: "FINANCE", href: "/spaces/finance" });
  }
  if (pathname.startsWith("/spaces/news")) {
    crumbs.push({ label: "NEWS", href: "/spaces/news" });
  }
  return crumbs;
}

export default function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [time, setTime] = useState<string>("");
  const crumbs = buildBreadcrumb(pathname);
  const isHome = pathname === "/";

  useEffect(() => {
    function tick() {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZoneName: "short",
        })
      );
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-universe-border bg-universe-navy/95 backdrop-blur-sm">
      <div className="flex h-10 items-center justify-between px-4">
        {/* Left — logo + breadcrumb */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 group">
            <Cpu size={13} className="text-universe-amber animate-pulse-dot" />
            <span className="text-[11px] font-bold tracking-[0.2em] text-universe-amber glow-amber group-hover:opacity-70 transition-opacity duration-150">
              THE UNIVERSE
            </span>
          </Link>

          {crumbs.length > 1 && (
            <>
              <span className="text-universe-muted text-[10px]">/</span>
              {crumbs.slice(1).map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="text-[10px] tracking-[0.15em] text-universe-muted hover:text-universe-text transition-colors duration-150"
                >
                  {c.label}
                </Link>
              ))}
            </>
          )}
        </div>

        {/* Right — back button + status + clock */}
        <div className="flex items-center gap-4">
          {!isHome && (
            <>
              <button
                onClick={() => router.back()}
                className="flex items-center gap-1 text-[10px] tracking-widest text-universe-muted hover:text-universe-amber transition-colors duration-150 group"
              >
                <ChevronLeft size={11} className="group-hover:-translate-x-0.5 transition-transform duration-150" />
                BACK
              </button>
              <div className="h-3 w-px bg-universe-border" />
            </>
          )}
          <div className="flex items-center gap-1.5">
            <Activity size={11} className="text-universe-green" />
            <span className="text-[10px] text-universe-muted tracking-widest">NOMINAL</span>
          </div>
          <div className="h-3 w-px bg-universe-border" />
          <span className="text-[10px] text-universe-muted tabular-nums tracking-widest">
            {time || "──:──:── ───"}
          </span>
        </div>
      </div>
    </header>
  );
}
