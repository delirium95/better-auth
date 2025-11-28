import {betterAuth} from "better-auth";
import {prismaAdapter} from "better-auth/adapters/prisma";
import {prisma} from "../prisma.ts";


export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "sqlite",

    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            accessType: "offline",
            prompt: "select_account consent",
        },
    },
    trustedOrigins: ["http://localhost:5173"],
});