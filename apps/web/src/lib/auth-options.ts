import {
  createApplicationSession,
  verifyPassword
} from "@finance-chatbot/auth";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { getConfiguredDemoIdentity } from "./demo-auth-config";

export const authOptions: NextAuthOptions = {
  ...(process.env.AUTH_SECRET ? { secret: process.env.AUTH_SECRET } : {}),
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8
  },
  pages: {
    signIn: "/login"
  },
  providers: [
    CredentialsProvider({
      name: "Finance Demo Login",
      credentials: {
        email: {
          label: "Email",
          type: "email"
        },
        password: {
          label: "Password",
          type: "password"
        }
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string"
            ? credentials.email.trim().toLowerCase()
            : "";
        const password =
          typeof credentials?.password === "string" ? credentials.password : "";
        const configuredDemoIdentity = getConfiguredDemoIdentity();

        if (!email || !password || !configuredDemoIdentity) {
          return null;
        }

        if (email !== configuredDemoIdentity.email) {
          return null;
        }

        if (!verifyPassword(password, configuredDemoIdentity.passwordHash)) {
          return null;
        }

        return {
          id: configuredDemoIdentity.userId,
          email: configuredDemoIdentity.email,
          name: configuredDemoIdentity.name,
          roles: configuredDemoIdentity.roles,
          financeOwnerId: configuredDemoIdentity.financeOwnerId
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.roles = user.roles;
        token.financeOwnerId = user.financeOwnerId;
      }

      return token;
    },
    async session({ session, token }) {
      if (!session.user?.email || !token.sub || !token.financeOwnerId) {
        return session;
      }

      const normalizedSession = createApplicationSession({
        userId: token.sub,
        email: session.user.email,
        name: session.user.name,
        roles: token.roles,
        financeOwnerId: token.financeOwnerId
      });

      session.user = {
        ...session.user,
        id: normalizedSession.userId,
        email: normalizedSession.email,
        name: normalizedSession.name,
        roles: normalizedSession.roles,
        financeOwnerId: normalizedSession.financeOwnerId
      };

      return session;
    }
  }
};
