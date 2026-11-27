"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, UserX } from "lucide-react";
import {
  Badge,
  Button,
  IconButton,
  PageHeader,
  Panel,
  cx,
  inputClass,
} from "@/components/dashboard/ui";
import { Modal } from "@/components/dashboard/modal";
import { Select, type SelectOption } from "@/components/dashboard/select";
import { UserDialog } from "@/components/dashboard/user-dialog";
import { useUsers } from "@/lib/users-store";
import {
  ROLES,
  STATUSES,
  fmtDate,
  initials,
  type Role,
  type Status,
  type User,
  type UserInput,
} from "@/lib/data";

const ROLE_OPTIONS: SelectOption<Role | "All">[] = [
  { value: "All", label: "All roles" },
  ...ROLES.map((r) => ({ value: r, label: r })),
];

const STATUS_OPTIONS: SelectOption<Status | "All">[] = [
  { value: "All", label: "All statuses" },
  ...STATUSES.map((s) => ({ value: s, label: s })),
];

const STATUS_TONE = { Active: "green", Pending: "amber", Suspended: "red" } as const;

export default function UsersPage() {
  const { users, addUser, updateUser, removeUser } = useUsers();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<Role | "All">("All");
  const [status, setStatus] = useState<Status | "All">("All");
  const [dialog, setDialog] = useState<{ user: User | null } | null>(null);
  const [deleting, setDeleting] = useState<User | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (role === "All" || u.role === role) &&
        (status === "All" || u.status === status) &&
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    );
  }, [users, query, role, status]);

  const hasFilters = query !== "" || role !== "All" || status !== "All";
  const reset = () => {
    setQuery("");
    setRole("All");
    setStatus("All");
  };

  const save = (input: UserInput) =>
    dialog?.user ? updateUser(dialog.user.id, input) : addUser(input);

  return (
    <>
      <PageHeader
        title="Users"
        subtitle="Invite people, change their roles, and remove access when it is no longer needed."
        action={
          <Button variant="primary" onClick={() => setDialog({ user: null })}>
            <Plus size={16} /> Add user
          </Button>
        }
      />

      <Panel>
        <div className="flex flex-col gap-3 border-b border-white/[0.06] p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
            />
            <input
              type="search"
              aria-label="Search users"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or email"
              className={cx(inputClass, "pl-9")}
            />
          </div>
          <Select
            label="Filter by role"
            value={role}
            options={ROLE_OPTIONS}
            onChange={setRole}
            className="sm:w-40"
          />
          <Select
            label="Filter by status"
            value={status}
            options={STATUS_OPTIONS}
            onChange={setStatus}
            className="sm:w-44"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/40">
              <UserX size={18} />
            </span>
            <div>
              <p className="font-medium">No users found</p>
              <p className="mt-1 text-sm text-white/50">
                {hasFilters
                  ? "Try a different search or clear your filters."
                  : "Add your first user to get started."}
              </p>
            </div>
            {hasFilters && <Button onClick={reset}>Clear filters</Button>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs text-white/40">
                  <th scope="col" className="px-5 py-3 font-normal">User</th>
                  <th scope="col" className="hidden px-5 py-3 font-normal sm:table-cell">Role</th>
                  <th scope="col" className="px-5 py-3 font-normal">Status</th>
                  <th scope="col" className="hidden px-5 py-3 font-normal lg:table-cell">Joined</th>
                  <th scope="col" className="px-5 py-3 text-right font-normal">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-white/[0.06] transition-colors last:border-b-0 hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-white/10 bg-[oklch(0.13_0.005_240)] text-xs font-medium">
                          {initials(u.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium">{u.name}</p>
                          <p className="truncate text-xs text-white/40">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-5 py-3.5 sm:table-cell">
                      <Badge tone={u.role === "Admin" ? "violet" : "neutral"}>{u.role}</Badge>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={STATUS_TONE[u.status]}>{u.status}</Badge>
                    </td>
                    <td className="hidden px-5 py-3.5 text-white/55 tabular-nums lg:table-cell">
                      {fmtDate(u.joined)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1">
                        <IconButton label={`Edit ${u.name}`} onClick={() => setDialog({ user: u })}>
                          <Pencil size={15} />
                        </IconButton>
                        <IconButton label={`Delete ${u.name}`} danger onClick={() => setDeleting(u)}>
                          <Trash2 size={15} />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-white/[0.06] px-5 py-3 text-xs text-white/40" aria-live="polite">
          Showing {filtered.length} of {users.length} users
        </div>
      </Panel>

      {dialog && (
        <UserDialog
          key={dialog.user?.id ?? "new"}
          user={dialog.user}
          onSave={save}
          onClose={() => setDialog(null)}
        />
      )}

      {deleting && (
        <Modal title="Delete user?" onClose={() => setDeleting(null)}>
          <p className="text-sm leading-relaxed text-white/55">
            This removes <span className="text-white">{deleting.name}</span> and
            their access to the workspace. You can’t undo this.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Button onClick={() => setDeleting(null)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                removeUser(deleting.id);
                setDeleting(null);
              }}
            >
              Delete user
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}