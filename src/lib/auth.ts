import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { db } from "@/src/prisma/db";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS_PER_ACCOUNT = 10;
const MAX_ATTEMPTS_PER_IP = 20;
const PROGRESSIVE_DELAY_AFTER = 3;
const MAX_DELAY_MS = 10_000;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function requestIp(headers: Record<string, unknown> | undefined): string {
  const forwarded = headers?.["x-forwarded-for"];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return String(raw ?? "unknown").split(",")[0].trim();
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        const username = credentials.username.trim();
        const ip = requestIp(req?.headers);

        // Distributed throttle per IP and per normalized account name.
        const ipBucket = await rateLimit(
          `login:ip:${clientKey(ip, null)}`,
          MAX_ATTEMPTS_PER_IP,
          LOGIN_WINDOW_MS
        );
        const accountBucket = await rateLimit(
          `login:account:${clientKey(username.toLowerCase(), null)}`,
          MAX_ATTEMPTS_PER_ACCOUNT,
          LOGIN_WINDOW_MS
        );
        if (!ipBucket.ok || !accountBucket.ok) {
          await sleep(2000);
          return null;
        }

        const admin = await db.orm.public.Admin.where({ username }).first();

        if (!admin) {
          return null;
        }

        const isPasswordValid = await compare(credentials.password, admin.password);

        if (!isPasswordValid) {
          // Progressive delay after repeated failures instead of a hard lockout.
          const attempts = MAX_ATTEMPTS_PER_ACCOUNT - accountBucket.remaining;
          if (attempts >= PROGRESSIVE_DELAY_AFTER) {
            const delay = Math.min(
              MAX_DELAY_MS,
              500 * Math.pow(2, attempts - PROGRESSIVE_DELAY_AFTER)
            );
            await sleep(delay);
          }
          return null;
        }

        return {
          id: admin.id.toString(),
          name: admin.username,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
};
