export type Role = "Admin" | "Editor" | "Viewer";
export type Status = "Active" | "Pending" | "Suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joined: string; // ISO date (YYYY-MM-DD)
}

export type UserInput = Omit<User, "id" | "joined">;

export interface Profile {
  name: string;
  email: string;
  role: Role;
}

export const ROLES: Role[] = ["Admin", "Editor", "Viewer"];
export const STATUSES: Status[] = ["Active", "Pending", "Suspended"];

export const SEED_USERS: User[] = [
  { id: "u1", name: "Maya Chen", email: "maya@halcyon.dev", role: "Admin", status: "Active", joined: "2026-11-18" },
  { id: "u2", name: "Idris Rao", email: "idris@northwind.io", role: "Editor", status: "Active", joined: "2026-11-09" },
  { id: "u3", name: "Sofie Lindqvist", email: "sofie@lattice.app", role: "Editor", status: "Pending", joined: "2026-11-02" },
  { id: "u4", name: "Daniel Okafor", email: "daniel@quartz.co", role: "Viewer", status: "Active", joined: "2026-10-21" },
  { id: "u5", name: "Priya Nair", email: "priya@summit.dev", role: "Admin", status: "Active", joined: "2026-10-14" },
  { id: "u6", name: "Lucas Moreau", email: "lucas@parallax.fr", role: "Viewer", status: "Suspended", joined: "2026-09-30" },
  { id: "u7", name: "Hana Sato", email: "hana@prism.jp", role: "Editor", status: "Active", joined: "2026-09-17" },
  { id: "u8", name: "Tomás Rivera", email: "tomas@atlas.co", role: "Viewer", status: "Pending", joined: "2026-09-05" },
  { id: "u9", name: "Amara Bello", email: "amara@aether.ng", role: "Viewer", status: "Active", joined: "2026-08-22" },
  { id: "u10", name: "Erik Johansson", email: "erik@obsidian.se", role: "Editor", status: "Active", joined: "2026-08-11" },
];

export const REVENUE = [
  { month: "Dec", value: 28400 },
  { month: "Jan", value: 30100 },
  { month: "Feb", value: 29500 },
  { month: "Mar", value: 33800 },
  { month: "Apr", value: 36200 },
  { month: "May", value: 35100 },
  { month: "Jun", value: 39400 },
  { month: "Jul", value: 41800 },
  { month: "Aug", value: 40900 },
  { month: "Sep", value: 44600 },
  { month: "Oct", value: 46100 },
  { month: "Nov", value: 48290 },
];

export const INITIAL_PROFILE: Profile = {
  name: "Jordan Miles",
  email: "jordan@acme.inc",
  role: "Admin",
};

export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
