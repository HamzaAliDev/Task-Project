"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import {
  Badge,
  Button,
  Field,
  PageHeader,
  Panel,
  PanelHeader,
  cx,
  inputClass,
} from "@/components/dashboard/ui";
import { useUsers } from "@/lib/users-store";
import { initials } from "@/lib/data";

const PREFERENCES = [
  { id: "product", label: "Product updates", hint: "News about new features and releases." },
  { id: "security", label: "Security alerts", hint: "Sign-ins from new devices and key changes." },
  { id: "digest", label: "Weekly digest", hint: "A summary of activity across your workspace." },
] as const;

function Toggle({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx(
        "relative h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50",
        checked ? "bg-[#7c3aed]" : "bg-white/15"
      )}
    >
      <span
        className={cx(
          "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
          checked && "translate-x-5"
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const { profile, updateProfile } = useUsers();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    product: true,
    security: true,
    digest: false,
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saved, setSaved] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Enter a name with at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    setSaved(false);
    if (Object.keys(next).length > 0) return;

    updateProfile({ name: name.trim(), email: email.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your profile and choose which emails you want to receive."
      />

      <form onSubmit={submit} noValidate className="max-w-3xl space-y-3">
        <Panel className="p-5 lg:p-6">
          <PanelHeader title="Profile" subtitle="Your name and email appear across the workspace." />
          <div className="mt-6 flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full border border-[rgba(124,58,237,0.3)] bg-[rgba(124,58,237,0.15)] text-base font-medium">
              {initials(name) || "?"}
            </div>
            <div>
              <p className="font-medium">{profile.name}</p>
              <div className="mt-1">
                <Badge >{profile.role}</Badge>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="profile-name" error={errors.name}>
              <input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Email" htmlFor="profile-email" error={errors.email}>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        </Panel>

        <Panel className="p-5 lg:p-6">
          <PanelHeader title="Email notifications" subtitle="Choose what lands in your inbox." />
          <ul className="mt-2 divide-y divide-white/[0.06]">
            {PREFERENCES.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-6 py-4">
                <div>
                  <p className="text-sm font-medium">{p.label}</p>
                  <p className="mt-0.5 text-xs text-white/40">{p.hint}</p>
                </div>
                <Toggle
                  label={p.label}
                  checked={prefs[p.id]}
                  onChange={(next) => setPrefs((prev) => ({ ...prev, [p.id]: next }))}
                />
              </li>
            ))}
          </ul>
        </Panel>

        <div className="flex items-center justify-end gap-4" aria-live="polite">
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-emerald-400">
              <Check size={15} /> Changes saved
            </span>
          )}
          <Button type="submit" variant="primary">
            Save changes
          </Button>
        </div>
      </form>
    </>
  );
}
