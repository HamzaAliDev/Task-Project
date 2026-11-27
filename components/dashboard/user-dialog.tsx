// "use client";

// import { useState, type FormEvent } from "react";
// import { Modal } from "./modal";
// import { Button, Field, inputClass } from "./ui";
// import { useUsers } from "@/lib/users-store";
// import {
//   ROLES,
//   STATUSES,
//   type Role,
//   type Status,
//   type User,
//   type UserInput,
// } from "@/lib/data";

// type Errors = Partial<Record<"name" | "email", string>>;

// export function UserDialog({
//   user,
//   onSave,
//   onClose,
// }: {
//   user: User | null;
//   onSave: (input: UserInput) => void;
//   onClose: () => void;
// }) {
//   const { users } = useUsers();
//   const [form, setForm] = useState<UserInput>({
//     name: user?.name ?? "",
//     email: user?.email ?? "",
//     role: user?.role ?? "Viewer",
//     status: user?.status ?? "Pending",
//   });
//   const [errors, setErrors] = useState<Errors>({});

//   const set = <K extends keyof UserInput>(key: K, value: UserInput[K]) =>
//     setForm((prev) => ({ ...prev, [key]: value }));

//   function submit(e: FormEvent) {
//     e.preventDefault();
//     const name = form.name.trim();
//     const email = form.email.trim();
//     const next: Errors = {};

//     if (name.length < 2) next.name = "Enter a name with at least 2 characters.";
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       next.email = "Enter a valid email address.";
//     } else if (
//       users.some(
//         (u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== user?.id
//       )
//     ) {
//       next.email = "A user with this email already exists.";
//     }

//     setErrors(next);
//     if (Object.keys(next).length > 0) return;

//     onSave({ ...form, name, email });
//     onClose();
//   }

//   return (
//     <Modal title={user ? "Edit user" : "Add user"} onClose={onClose}>
//       <form onSubmit={submit} noValidate className="space-y-4">
//         <Field label="Full name" htmlFor="user-name" error={errors.name}>
//           <input
//             id="user-name"
//             autoFocus
//             value={form.name}
//             onChange={(e) => set("name", e.target.value)}
//             placeholder="Maya Chen"
//             className={inputClass}
//           />
//         </Field>
//         <Field label="Email" htmlFor="user-email" error={errors.email}>
//           <input
//             id="user-email"
//             type="email"
//             value={form.email}
//             onChange={(e) => set("email", e.target.value)}
//             placeholder="maya@company.com"
//             className={inputClass}
//           />
//         </Field>
//         <div className="grid grid-cols-2 gap-3">
//           <Field label="Role" htmlFor="user-role">
//             <select
//               id="user-role"
//               value={form.role}
//               onChange={(e) => set("role", e.target.value as Role)}
//               className={inputClass}
//             >
//               {ROLES.map((r) => (
//                 <option key={r}>{r}</option>
//               ))}
//             </select>
//           </Field>
//           <Field label="Status" htmlFor="user-status">
//             <select
//               id="user-status"
//               value={form.status}
//               onChange={(e) => set("status", e.target.value as Status)}
//               className={inputClass}
//             >
//               {STATUSES.map((s) => (
//                 <option key={s}>{s}</option>
//               ))}
//             </select>
//           </Field>
//         </div>
//         <div className="flex justify-end gap-2 pt-2">
//           <Button onClick={onClose}>Cancel</Button>
//           <Button type="submit" variant="primary">
//             {user ? "Save changes" : "Add user"}
//           </Button>
//         </div>
//       </form>
//     </Modal>
//   );
// }

"use client";

import { useState, type FormEvent } from "react";
import { Modal } from "./modal";
import { Select, type SelectOption } from "./select";
import { Button, Field, inputClass } from "./ui";
import { useUsers } from "@/lib/users-store";
import {
  ROLES,
  STATUSES,
  type Role,
  type Status,
  type User,
  type UserInput,
} from "@/lib/data";

const ROLE_OPTIONS: SelectOption<Role>[] = ROLES.map((r) => ({ value: r, label: r }));
const STATUS_OPTIONS: SelectOption<Status>[] = STATUSES.map((s) => ({ value: s, label: s }));

type Errors = Partial<Record<"name" | "email", string>>;

export function UserDialog({
  user,
  onSave,
  onClose,
}: {
  user: User | null;
  onSave: (input: UserInput) => void;
  onClose: () => void;
}) {
  const { users } = useUsers();
  const [form, setForm] = useState<UserInput>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    role: user?.role ?? "Viewer",
    status: user?.status ?? "Pending",
  });
  const [errors, setErrors] = useState<Errors>({});

  const set = <K extends keyof UserInput>(key: K, value: UserInput[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const next: Errors = {};

    if (name.length < 2) next.name = "Enter a name with at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    } else if (
      users.some(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== user?.id
      )
    ) {
      next.email = "A user with this email already exists.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSave({ ...form, name, email });
    onClose();
  }

  return (
    <Modal title={user ? "Edit user" : "Add user"} onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Full name" htmlFor="user-name" error={errors.name}>
          <input
            id="user-name"
            autoFocus
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Maya Chen"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="user-email" error={errors.email}>
          <input
            id="user-email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="maya@company.com"
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Role" htmlFor="user-role">
            <Select
              id="user-role"
              label="Role"
              value={form.role}
              options={ROLE_OPTIONS}
              onChange={(value) => set("role", value)}
            />
          </Field>
          <Field label="Status" htmlFor="user-status">
            <Select
              id="user-status"
              label="Status"
              value={form.status}
              options={STATUS_OPTIONS}
              onChange={(value) => set("status", value)}
            />
          </Field>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">
            {user ? "Save changes" : "Add user"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}