"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_PROFILE,
  SEED_USERS,
  type Profile,
  type User,
  type UserInput,
} from "@/lib/data";

interface Store {
  users: User[];
  profile: Profile;
  addUser: (input: UserInput) => void;
  updateUser: (id: string, input: UserInput) => void;
  removeUser: (id: string) => void;
  updateProfile: (patch: Partial<Pick<Profile, "name" | "email">>) => void;
}

const StoreContext = createContext<Store | null>(null);

/**
 * In-memory mock API. Swap the bodies of these callbacks for real
 * fetch() calls later; the components only depend on the Store shape.
 */
export function UsersProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(SEED_USERS);
  const [profile, setProfile] = useState<Profile>(INITIAL_PROFILE);

  const addUser = useCallback((input: UserInput) => {
    const user: User = {
      ...input,
      id: crypto.randomUUID(),
      joined: new Date().toISOString().slice(0, 10),
    };
    setUsers((prev) => [user, ...prev]);
  }, []);

  const updateUser = useCallback((id: string, input: UserInput) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...input } : u)));
  }, []);

  const removeUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<Pick<Profile, "name" | "email">>) =>
      setProfile((prev) => ({ ...prev, ...patch })),
    []
  );

  const value = useMemo(
    () => ({ users, profile, addUser, updateUser, removeUser, updateProfile }),
    [users, profile, addUser, updateUser, removeUser, updateProfile]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useUsers() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useUsers must be used inside <UsersProvider>");
  return ctx;
}
