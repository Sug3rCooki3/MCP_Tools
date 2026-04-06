import type { UserRole } from "@finance-chatbot/auth";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      roles: UserRole[];
      financeOwnerId: string;
    };
  }

  interface User {
    id: string;
    roles: UserRole[];
    financeOwnerId: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    roles?: UserRole[];
    financeOwnerId?: string;
  }
}
