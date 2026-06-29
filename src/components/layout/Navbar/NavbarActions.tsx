"use client";

import { ChevronDown, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/store/authSlice";
import { setView } from "@/store/uiSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useState } from "react";

export function NavbarActions() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const cartItems = useAppSelector((state) => state.cart.items);
  const [open, setOpen] = useState(false);

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <button
          className="grid size-10 place-items-center rounded-full text-[#080b13] sm:hidden"
          aria-label="Search book"
        >
          <Search className="size-6" />
        </button>
        <button
          className="relative grid size-10 place-items-center rounded-full text-[#080b13] sm:hidden"
          aria-label="Open cart"
          onClick={() => dispatch(setView("cart"))}
        >
          <img src="/assets/icons/Bag.png" alt="" className="size-6" />
          {cartItems.length > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-[#D9206E] text-xs font-bold text-white">
              {cartItems.length}
            </span>
          )}
        </button>
        <button
          className="grid size-10 place-items-center rounded-full text-[#080b13] sm:hidden"
          aria-label="Close menu"
        >
          <X className="size-7" />
        </button>
        <Button
          variant="outline"
          className="hidden h-10 min-w-[128px] rounded-full border-slate-200 bg-white px-8 text-sm font-semibold text-[#080b13] sm:inline-flex"
          onClick={() => dispatch(setView("login"))}
        >
          Login
        </Button>
        <Button
          className="hidden h-10 min-w-[128px] rounded-full bg-[#1C65DA] px-8 text-sm font-semibold text-white hover:bg-[#1556C0] sm:inline-flex"
          onClick={() => dispatch(setView("register"))}
        >
          Register
        </Button>
      </div>
    );
  }

  return (
    <div className="relative flex items-center gap-3 sm:gap-4">
      <button
        className="grid size-10 place-items-center rounded-full text-[#080b13] sm:hidden"
        aria-label="Search book"
      >
        <Search className="size-6" />
      </button>
      <button
        className="relative grid size-10 place-items-center rounded-full text-[#080b13]"
        onClick={() => dispatch(setView("cart"))}
        aria-label="Open cart"
      >
        <img src="/assets/icons/Bag.png" alt="" className="size-6" />
        {cartItems.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-[#D9206E] text-xs font-bold text-white">
            {cartItems.length}
          </span>
        )}
      </button>
      <button
        className="flex items-center gap-3 rounded-full font-semibold text-[#080b13]"
        onClick={() => setOpen((value) => !value)}
      >
        <img
          src={user.profilePhoto || "/image1.png"}
          alt={user.name}
          className="size-10 rounded-full object-cover sm:size-11"
        />
        <span className="hidden text-[17px] sm:inline">{user.name}</span>
        <ChevronDown className="hidden size-5 sm:block" />
      </button>
      {open && (
        <div className="fixed left-4 right-4 top-[86px] z-30 rounded-[18px] bg-white p-5 text-[15px] shadow-[0_18px_40px_rgba(15,23,42,0.12)] ring-1 ring-black/5 sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[176px] sm:p-3 sm:text-sm">
          <button
            className="block w-full rounded-lg px-1 py-3 text-left font-medium hover:text-[#1C65DA] sm:py-2.5"
            onClick={() => {
              dispatch(setView(user.role === "ADMIN" ? "admin" : "profile"));
              setOpen(false);
            }}
          >
            Profile
          </button>
          <button
            className="block w-full rounded-lg px-1 py-3 text-left font-medium hover:text-[#1C65DA] sm:py-2.5"
            onClick={() => {
              dispatch(setView("loans"));
              setOpen(false);
            }}
          >
            Borrowed List
          </button>
          <button
            className="block w-full rounded-lg px-1 py-3 text-left font-medium hover:text-[#1C65DA] sm:py-2.5"
            onClick={() => {
              dispatch(setView("reviews"));
              setOpen(false);
            }}
          >
            Reviews
          </button>
          <button
            className="block w-full rounded-lg px-1 py-3 text-left font-medium text-[#D9206E] sm:py-2.5"
            onClick={() => {
              dispatch(logout());
              setOpen(false);
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
