"use client";

import { Search } from "lucide-react";
import { setSearch, setView } from "@/store/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { NavbarActions } from "./NavbarActions";
import { NavbarBrand } from "./NavbarBrand";
import { NavbarNav } from "./NavbarNav";

export function Navbar({ compact = false }: { compact?: boolean }) {
  const dispatch = useAppDispatch();
  const search = useAppSelector((state) => state.ui.search);
  const user = useAppSelector((state) => state.auth.user);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
      <div className="mx-auto grid h-20 w-[min(1352px,calc(100%-32px))] grid-cols-[auto_1fr_auto] items-center gap-5 lg:w-[min(1352px,calc(100%-96px))]">
        <NavbarBrand compact={compact} />
        {user ? (
          <label className="mx-auto hidden h-10 w-full max-w-[560px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 sm:flex">
            <Search className="size-4 text-slate-500" />
            <input
              value={search}
              onChange={(event) => dispatch(setSearch(event.target.value))}
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              placeholder="Search book"
            />
          </label>
        ) : (
          <span />
        )}
        <NavbarActions />
      </div>
      {!user && (
        <div className="mx-auto flex w-[min(520px,calc(100%-32px))] gap-3 pb-4 sm:hidden">
          <button
            className="h-12 flex-1 rounded-full border border-slate-200 bg-white text-sm font-bold text-[#080b13]"
            onClick={() => dispatch(setView("login"))}
          >
            Login
          </button>
          <button
            className="h-12 flex-1 rounded-full bg-[#1C65DA] text-sm font-bold text-white"
            onClick={() => dispatch(setView("register"))}
          >
            Register
          </button>
        </div>
      )}
      <NavbarNav />
    </header>
  );
}
