"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Circle,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useUsers } from "@/lib/users-store";
import { initials } from "@/lib/data";
import { cx } from "./ui";

const NAV: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Overview", Icon: LayoutDashboard },
  { href: "/dashboard/users", label: "Users", Icon: Users },
  { href: "/dashboard/settings", label: "Settings", Icon: Settings },
];

function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 px-2 text-base font-medium tracking-tight"
    >
      {/* <span className="aurora-eyebrow-dot h-2 w-2 rounded-full" /> */}
      <Circle size={14} className="text-white fill-white" />
      {/* <a href="#" className="flex items-center gap-2"> */}
          {/* <Circle size={18} className="text-white fill-white" /> */}
          {/* <span className="text-lg font-semibold tracking-tight">Aurora</span> */}
        {/* </a> */}
      Aurora
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {NAV.map(({ href, label, Icon }) => {
        const active =
          href === "/dashboard" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cx(
              "group flex h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50",
              active
                ? "aurora-tab-active-bg font-medium text-white"
                : "border border-transparent text-white/55 hover:bg-white/[0.04] hover:text-white"
            )}
          >
            <Icon
              size={16}
              className={
                active ? "text-[#a78bfa]" : "text-white/40 group-hover:text-white/70"
              }
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { profile } = useUsers();
  return (
    <>
      <div className="space-y-8">
        <Brand />
        <NavList onNavigate={onNavigate} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-white/10 bg-[oklch(0.13_0.005_240)] text-xs font-medium">
            {initials(profile.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{profile.name}</p>
            <p className="truncate text-xs text-white/40">{profile.email}</p>
          </div>
        </div>
        <Link
          href="/"
          className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50"
        >
          <LogOut size={16} className="text-white/40" />
          Back to site
        </Link>
      </div>
    </>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { profile } = useUsers();

  return (
    <div className="min-h-screen bg-[oklch(0.04_0.004_240)] text-white lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col justify-between border-r border-white/[0.06] p-4 lg:flex">
        <SidebarBody />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col justify-between border-r border-white/[0.06] bg-[oklch(0.06_0.004_240)] p-4">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/[0.06] bg-[oklch(0.04_0.004_240)]/80 px-4 backdrop-blur-xl lg:px-8">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <Menu size={18} />
          </button>
          <div className="lg:hidden">
            <Brand />
          </div>
          <Link
            href="/dashboard/settings"
            className="ml-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-sm transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[rgba(124,58,237,0.2)] text-[11px] font-medium">
              {initials(profile.name)}
            </span>
            <span className="hidden text-white/80 sm:inline">{profile.name}</span>
          </Link>
        </header>

        <main className="flex-1 px-4 py-8 lg:px-8 lg:py-10">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
