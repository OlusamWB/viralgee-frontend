import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type AuthUser = {
  id?: string;
  email?: string;
  name?: string;
};

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  status: "idle" | "loading" | "authenticated" | "error";
  error: string | null;
};

const initialState: AuthState = {
  token: null,
  user: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart(state) {
      state.status = "loading";
      state.error = null;
    },
    authSuccess(state, action: PayloadAction<{ token: string; user?: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user ?? null;
      state.status = "authenticated";
      state.error = null;
    },
    authError(state, action: PayloadAction<string>) {
      state.status = "error";
      state.error = action.payload;
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
});

export const { authStart, authSuccess, authError, logout } = authSlice.actions;
export default authSlice.reducer;
