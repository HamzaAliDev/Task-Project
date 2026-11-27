"use client";

import Link from "next/link";
import { Clock, DollarSign, UserCheck, Users, type LucideIcon } from "lucide-react";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Badge, Button, PageHeader, Panel, PanelHeader } from "@/components/dashboard/ui";
import { useUsers } from "@/lib/users-store";
import { REVENUE, fmtDate, initials, usd } from "@/lib/data";

function StatCard({
  label,
  value,
  note,
  up,
  Icon,
}: {
  label: string;
  value: string;
  note: string;
  up?: boolean;
  Icon: LucideIcon;
}) {
  return (
    <Panel className="aurora-card-accent p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/55">{label}</p>
        <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/50">
          <Icon size={15} />
        </span>
      </div>
      <p className="mt-4 text-3xl font-medium tracking-tight tabular-nums">{value}</p>
      <p className={up ? "mt-1 text-xs text-emerald-400" : "mt-1 text-xs text-white/40"}>
        {note}
      </p>
    </Panel>
  );
}

const STATUS_TONE = { Active: "green", Pending: "amber", Suspended: "red" } as const;

export default function OverviewPage() {
  const { users, profile } = useUsers();
  const active = users.filter((u) => u.status === "Active").length;
  const pending = users.filter((u) => u.status === "Pending").length;
  const share = users.length ? Math.round((active / users.length) * 100) : 0;

  const [previous, current] = REVENUE.slice(-2).map((r) => r.value);
  const monthly = ((current - previous) / previous) * 100;

  return (
    <>
      <PageHeader
        title={`Welcome back, ${profile.name.split(" ")[0]}`}
        subtitle="Here is how your workspace is performing this month."
        action={
          <Link href="/dashboard/users">
            <Button variant="primary">Manage users</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Monthly revenue" value={usd(current)} note={`+${monthly.toFixed(1)}% from last month`} up Icon={DollarSign} />
        <StatCard label="Total users" value={String(users.length)} note="Across all roles" Icon={Users} />
        <StatCard label="Active users" value={String(active)} note={`${share}% of all users`} Icon={UserCheck} />
        <StatCard label="Pending invites" value={String(pending)} note="Waiting to accept" Icon={Clock} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <RevenueChart />
        </div>

        <Panel className="p-5">
          <PanelHeader title="Recent signups" subtitle="The newest people in your workspace" />
          <ul className="mt-5 space-y-4">
            {users.slice(0, 5).map((u) => (
              <li key={u.id} className="flex items-center gap-3">
                <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-white/10 bg-[oklch(0.13_0.005_240)] text-xs font-medium">
                  {initials(u.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{u.name}</p>
                  <p className="text-xs text-white/40">{fmtDate(u.joined)}</p>
                </div>
                <Badge tone={STATUS_TONE[u.status]}>{u.status}</Badge>
              </li>
            ))}
            {users.length === 0 && (
              <li className="text-sm text-white/50">No users yet. Add your first user to get started.</li>
            )}
          </ul>
        </Panel>
      </div>
    </>
  );
}
