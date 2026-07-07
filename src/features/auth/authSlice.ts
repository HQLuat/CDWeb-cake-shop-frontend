import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "./authType";
import {
  loginUser,
  registerUser,
  loginWithGoogle,
  resendVerificationEmail,
} from "./authThunk";

// Auth state
const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
  successMessage: null,
  resendStatus: "idle",
};

// Slice
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    },
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
      state.resendStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      // --- LOGIN ---
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.user = action.payload.data;
          state.successMessage = action.payload.message;
        } else {
          state.error = action.payload.message;
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // --- REGISTER ---
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.successMessage = action.payload.message;
        } else {
          state.error = action.payload.message;
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // --- LOGIN GOOGLE ---
      .addCase(loginWithGoogle.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.success) {
          state.user = action.payload.data;
          state.successMessage = action.payload.message;
        } else {
          state.error = action.payload.message;
        }
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })

      // --- RESEND VERIFICATION EMAIL ---
      .addCase(resendVerificationEmail.pending, (state) => {
        state.resendStatus = "loading";
        state.error = null;
        state.successMessage = null;
      })
      .addCase(resendVerificationEmail.fulfilled, (state, action) => {
        if (action.payload.success) {
          state.resendStatus = "success";
          state.successMessage = action.payload.message;
        } else {
          state.resendStatus = "error";
          state.error = action.payload.message;
        }
      })
      .addCase(resendVerificationEmail.rejected, (state, action) => {
        state.resendStatus = "error";
        state.error = action.payload as string;
      });
  },
});

export const { logout, clearMessages } = authSlice.actions;

export default authSlice.reducer;
