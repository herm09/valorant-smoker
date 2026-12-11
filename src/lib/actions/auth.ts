"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "../db";
import { isValidEmail, isValidPasswordLength } from "../validation/user-input";

export async function registerAction(formData: FormData): Promise<{ error: string } | never> {
    const email = (formData.get("email") as string | null)?.trim().toLowerCase() ?? "";
    const password = (formData.get("password") as string | null) ?? "";

    if (!isValidEmail(email)) {
        return { error: "Invalid email address" };
    }
    if (!isValidPasswordLength(password)) {
        return { error: "Password must be 8 to 72 characters" };
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        return { error: "This email is already in use" };
    }

    try {
        const hashed = await bcrypt.hash(password, 12);
        await prisma.user.create({ data: { email, password: hashed } });
    } catch (err) {
        console.error("[registerAction]", err);
        return { error: "An unexpected error occurred. Please try again." };
    }

    redirect("/login?registered=1");
}
