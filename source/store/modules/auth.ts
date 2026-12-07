import type { ActionContext, Module } from "vuex";
import type { RootState } from "@/types/store";
import type { User } from "@/types/user";
import type { AuthState, LoginPayload } from "@/types/auth";
import { authService } from "@/services/authService";
import { userService } from "@/services/userService";
import { ApiError } from "@/utils/apiError";

type AuthContext = ActionContext<AuthState, RootState>;

// used in two places: state, RESET_STATE
function createInitialState(): AuthState {
    return {
        isSigningIn: false,
        errorMessage: null,
        isAuthInitialized: false,
        user: null,
    };
};

export const authModule: Module<AuthState, RootState> = {
  namespaced: true, // add prefix to prevent clashing names with other modules such as "SET_USER"

  state: createInitialState,

  getters: {
    isLoggedIn(state: AuthState): boolean {
      return Boolean(state.user);
    },
    currentUser(state: AuthState): User | null {
      return state.user;
    },
    isSigningIn(state: AuthState): boolean {
      return state.isSigningIn;
    },
    errorMessage(state: AuthState): string | null {
      return state.errorMessage;
    },
    // false until the first /auth/me check has finished, so the UI can show a loading state
    isAuthInitialized(state: AuthState): boolean {
      return state.isAuthInitialized;
    },
  },

  mutations: {
    SET_USER(state: AuthState, user: User | null) {
      state.user = user;
    },
    SET_SIGNING_IN(state: AuthState, isSigningIn: boolean) {
      state.isSigningIn = isSigningIn;
    },
    SET_ERROR(state: AuthState, message: string | null) {
      state.errorMessage = message;
    },
    CLEAR_AUTH(state: AuthState) {
      state.user = null;
    },
    SET_AUTH_INITIALIZED(state: AuthState, isAuthInitialized: boolean) {
      state.isAuthInitialized = isAuthInitialized;
    },
    // back to the starting values, except isAuthInitialized
    RESET_STATE(state: AuthState) {
      Object.assign(state, createInitialState(), {
        isAuthInitialized: state.isAuthInitialized,
      });
    },
  },

  actions: {
    async login(
      { commit, dispatch, getters }: AuthContext,
      { username, password }: LoginPayload,
    ) {
      commit("SET_SIGNING_IN", true);
      commit("SET_ERROR", null);
      try {
        await authService.login(username, password);
        await dispatch("fetchUser");
        if (!getters.isLoggedIn) throw new Error("No user after sign in"); // edge case where login is successful but fetchUser fails
      } catch (error) {
        commit("CLEAR_AUTH");
        commit(
          "SET_ERROR",
          error instanceof ApiError && error.status === 400
            ? "Invalid username or password."
            : "Failed to sign in. Please try again.",
        );
        throw error;
      } finally {
        commit("SET_SIGNING_IN", false);
      }
    },

    async fetchUser({ commit }: AuthContext) {
      try {
        try {
          commit("SET_USER", await userService.getCurrentUser());
        } catch (error) {
          const expired =
            error instanceof ApiError &&
            (error.status === 401 || error.status === 403);
          if (!expired) throw error;
          await authService.refresh();
          commit("SET_USER", await userService.getCurrentUser());
        }
      } catch {
        commit("CLEAR_AUTH");
      } finally {
        commit("SET_AUTH_INITIALIZED", true);
      }
    },

    resetState({ commit }: AuthContext) {
      commit("RESET_STATE");
    },

    async logout({ commit }: AuthContext) {
      try {
        await authService.logout();
      } finally {
        commit("CLEAR_AUTH"); // the user is cleared even if the request failed
      }
    },
  },
};
