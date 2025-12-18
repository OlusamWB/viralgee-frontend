import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Platform = "tiktok" | "instagram" | "x" | "youtube" | "linkedin";

type OnboardingState = {
  niche: string | null;
  platforms: Platform[];
  complete: boolean;
};

const initialState: OnboardingState = {
  niche: null,
  platforms: [],
  complete: false,
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    setNiche(state, action: PayloadAction<string>) {
      state.niche = action.payload;
    },
    setPlatforms(state, action: PayloadAction<Platform[]>) {
      state.platforms = action.payload;
    },
    setOnboardingComplete(state, action: PayloadAction<boolean>) {
      state.complete = action.payload;
    },
    resetOnboarding() {
      return initialState;
    },
  },
});

export const {
  setNiche,
  setPlatforms,
  setOnboardingComplete,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
