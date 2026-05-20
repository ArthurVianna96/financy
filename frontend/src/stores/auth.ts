import { apolloClient } from "@/lib/apollo";
import { LOGIN } from "@/lib/graphql/mutations/Login";
import { REGISTER } from "@/lib/graphql/mutations/Register";
import type { LoginInput, RegisterInput, User } from "@/types";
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

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  signup: (data: RegisterInput) => Promise<boolean>;
  login: (data: LoginInput) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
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
            const { token, user } = mutationData.register;

            set({
              user,
              token,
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
            const { token, user } = loginMutation.login;
            set({
              user,
              token,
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
    }),
    { name: "auth-storage" },
  ),
);
