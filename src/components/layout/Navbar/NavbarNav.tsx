"use client";

import { setView } from "@/store/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export function NavbarNav() {
  const dispatch = useAppDispatch();
  const activeView = useAppSelector((state) => state.ui.activeView);
  const user = useAppSelector((state) => state.auth.user);
  const isAccountView =
    activeView === "profile" || activeView === "loans" || activeView === "reviews";

  if (!user || user.role === "ADMIN" || !isAccountView) return null;

  return (
    <nav className="mx-auto mt-5 flex w-[min(520px,calc(100%-32px))] gap-2 rounded-2xl bg-slate-100 p-2">
      {[
        ["profile", "Profile"],
        ["loans", "Borrowed List"],
        ["reviews", "Reviews"],
      ].map(([view, label]) => (
        <button
          key={view}
          className={`h-10 flex-1 rounded-xl text-sm font-semibold ${activeView === view ? "bg-white shadow" : "text-slate-500"}`}
          onClick={() => dispatch(setView(view as "profile" | "loans" | "reviews"))}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
