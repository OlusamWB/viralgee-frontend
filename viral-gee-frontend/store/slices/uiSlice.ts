import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Toast = {
  id: string;
  type: "success" | "error" | "info";
  message: string;
};

type UIState = {
  toasts: Toast[];
};

const initialState: UIState = {
  toasts: [],
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    pushToast(state, action: PayloadAction<Omit<Toast, "id">>) {
      state.toasts.push({
        id: crypto.randomUUID(),
        ...action.payload,
      });
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    clearToasts(state) {
      state.toasts = [];
    },
  },
});

export const { pushToast, removeToast, clearToasts } = uiSlice.actions;
export default uiSlice.reducer;
