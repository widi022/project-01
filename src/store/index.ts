"use client";

import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "@/store/authSlice";
import { cartSlice } from "@/store/cartSlice";
import { uiSlice } from "@/store/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    ui: uiSlice.reducer,
    cart: cartSlice.reducer,
  },
});

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

