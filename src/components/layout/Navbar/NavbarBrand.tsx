"use client";

import { setView } from "@/store/uiSlice";
import { useAppDispatch } from "@/store/hooks";

export function NavbarBrand({ compact = false }: { compact?: boolean }) {
  const dispatch = useAppDispatch();

  return (
    <button
      className="flex items-center gap-3 text-[26px] font-bold leading-none"
      onClick={() => dispatch(setView("home"))}
    >
      <img src="/assets/icons/Logo.png" width={44} height={44} alt="" />
      <span className={compact ? "hidden sm:inline" : "hidden sm:inline"}>
        Booky
      </span>
    </button>
  );
}
