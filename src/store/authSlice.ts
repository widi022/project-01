"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Session, User } from "@/lib/api";

export type AuthState = {
  token: string | null;
  user: User | null;
};

const initialState: AuthState = {
  token: null,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Session>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("library-session", JSON.stringify(action.payload));
    },
    hydrateSession(state) {
      const raw = localStorage.getItem("library-session");
      if (!raw) return;
      const session = JSON.parse(raw) as Session;
      state.token = session.token;
      state.user = session.user;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem("library-session");
    },
  },
});

export const { setSession, hydrateSession, logout } = authSlice.actions;

