import { apolloClient } from "@/lib/apollo";
import { REFRESH_TOKEN } from "@/lib/graphql/mutations/Auth";
import { LOGIN } from "@/lib/graphql/mutations/Login";
import { REGISTER } from "@/lib/graphql/mutations/Register";
import { UPDATE_USER } from "@/lib/graphql/mutations/User";
import {
  type LoginInput,
  type RegisterInput,
  type UpdateUserInput,
  type User,
} from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type RegisterMutationData = {
  register: {
    token: string;
    refreshToken: string;
    user: User;
  };
};

type LoginMutationData = {
  login: {
    token: string;
    refreshToken: string;
    user: User;
  };
};

type UpdateUserMutationData = {
  updateUser: User;
};

type RefreshTokenMutationData = {
  refreshToken: {
    token: string;
    refreshToken: string;
    user: User;
  };
};

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  signup: (data: RegisterInput) => Promise<boolean>;
  login: (data: LoginInput) => Promise<boolean>;
  logout: () => void;
  refresh: () => Promise<boolean>;
  updateUser: (data: UpdateUserInput) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,

      signup: async (data: RegisterInput) => {
        try {
          const { data: mutationData } = await apolloClient.mutate<
            RegisterMutationData,
            { data: RegisterInput }
          >({
            mutation: REGISTER,
            variables: {
              data: {
                name: data.name,
                email: data.email,
                password: data.password,
              },
            },
          });
          if (mutationData?.register) {
            const { token, refreshToken, user } = mutationData.register;

            set({
              user,
              token,
              refreshToken,
              isAuthenticated: true,
            });
            return true;
          }
          return false;
        } catch (error) {
          console.log("erro ao registrar");
          throw error;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
        });
        apolloClient.clearStore();
      },

      refresh: async () => {
        const current = get().refreshToken;
        if (!current) return false;

        try {
          const { data } = await apolloClient.mutate<
            RefreshTokenMutationData,
            { data: { refreshToken: string } }
          >({
            mutation: REFRESH_TOKEN,
            variables: { data: { refreshToken: current } },
            fetchPolicy: "no-cache",
          });

          if (!data?.refreshToken) {
            set({
              user: null,
              token: null,
              refreshToken: null,
              isAuthenticated: false,
            });
            return false;
          }

          set({
            token: data.refreshToken.token,
            refreshToken: data.refreshToken.refreshToken,
            user: data.refreshToken.user,
            isAuthenticated: true,
          });
          return true;
        } catch {
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
          });
          return false;
        }
      },

      login: async (data: LoginInput) => {
        try {
          const { data: loginMutation } = await apolloClient.mutate<
            LoginMutationData,
            { data: LoginInput }
          >({
            mutation: LOGIN,
            variables: {
              data: { email: data.email, password: data.password },
            },
          });

          if (loginMutation.login) {
            const { token, refreshToken, user } = loginMutation.login;
            set({
              user,
              token,
              refreshToken,
              isAuthenticated: true,
            });
            return true;
          }
          return false;
        } catch (error) {
          console.log("Erro ao fazer o login");
          throw error;
        }
      },

      updateUser: async (data: UpdateUserInput) => {
        try {
          const { data: updateUserMutation } = await apolloClient.mutate<
            UpdateUserMutationData,
            { data: UpdateUserInput }
          >({
            mutation: UPDATE_USER,
            variables: {
              data: {
                name: data.name,
              },
            },
          });

          if (updateUserMutation.updateUser) {
            set({ user: { ...updateUserMutation.updateUser } });
            return true;
          }
          return false;
        } catch (error) {
          console.log("Erro ao atualizar o usuário");
          throw error;
        }
      },
    }),

    { name: "auth-storage" },
  ),
);
