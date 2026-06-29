"use client";

import { useAppSelector } from "@/store/hooks";

export function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: "ADMIN" | "USER" }) {
  const user = useAppSelector((state) => state.auth.user);
  const token = useAppSelector((state) => state.auth.token);

  if (!token || !user) return <div className="mx-auto my-12 w-[min(560px,calc(100%-32px))] rounded-xl border p-6">Silakan login dulu.</div>;
  if (role && user.role !== role) return <div className="mx-auto my-12 w-[min(560px,calc(100%-32px))] rounded-xl border p-6">Akses tidak tersedia.</div>;
  return children;
}
