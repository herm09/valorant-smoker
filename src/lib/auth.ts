import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "./db";
import { findOrCreateGoogleUser } from "./google-user";

declare module "next-auth" {
    interface Session {
        user: { id: string; email: string; name?: string | null; image?: string | null };
    }
    interface Profile {
        email_verified?: boolean;
    }
}

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            credentials: {
                email:    { label: "Email",    type: "email"    },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                const email    = credentials?.email?.trim().toLowerCase();
                const password = credentials?.password;
                if (!email || !password) return null;

                const user = await prisma.user.findUnique({ where: { email } });
                if (!user?.password) return null; // compte Google sans mot de passe

                const valid = await bcrypt.compare(password, user.password);
                if (!valid) return null;

                return { id: user.id, email: user.email };
            },
        }),
        GoogleProvider({
            clientId:     process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        }),
    ],
    session: { strategy: "jwt" },
    callbacks: {
        signIn({ account, profile }) {
            if (account?.provider !== "google") return true;
            // On n'accepte que les adresses Google vérifiées.
            return profile?.email_verified === true && Boolean(profile.email);
        },
        async jwt({ token, user, account }) {
            if (account?.provider === "google" && token.email) {
                const dbUser = await findOrCreateGoogleUser(token.email);
                token.id    = dbUser.id;
                token.email = dbUser.email;
            } else if (user) {
                token.id = user.id;
            }
            return token;
        },
        session({ session, token }) {
            if (token?.id) session.user.id = token.id as string;
            return session;
        },
    },
    pages: { signIn: "/login" },
};
