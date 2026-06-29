import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ActiveView =
  | "home"
  | "login"
  | "register"
  | "detail"
  | "loans"
  | "profile"
  | "reviews"
  | "cart"
  | "checkout"
  | "admin";

export type UiState = {
  search: string;
  categoryId: string;
  minRating: string;
  activeView: ActiveView;
  selectedBookId: number | null;
};

const initialState: UiState = {
  search: "",
  categoryId: "",
  minRating: "",
  activeView: "home",
  selectedBookId: null,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.categoryId = action.payload;
    },
    setRating(state, action: PayloadAction<string>) {
      state.minRating = action.payload;
    },
    setView(state, action: PayloadAction<ActiveView>) {
      state.activeView = action.payload;
    },
    openBook(state, action: PayloadAction<number>) {
      state.selectedBookId = action.payload;
      state.activeView = "detail";
    },
  },
});

export const { setSearch, setCategory, setRating, setView, openBook } = uiSlice.actions;
