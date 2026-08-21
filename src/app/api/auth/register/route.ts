import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, password, phone, company, city, region, role } = body;

    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }

    // Check existing user
    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ error: "Cet email est déjà utilisé" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const validRoles = ["cedant", "repreneur", "banque", "cabinet", "notaire", "expert_comptable", "investisseur"] as const;
    type ValidRole = (typeof validRoles)[number];
    const userRole: ValidRole = validRoles.includes(role as ValidRole) ? (role as ValidRole) : "repreneur";

    const [user] = await db
      .insert(users)
      .values({
        firstName,
        lastName,
        email,
        passwordHash,
        phone: phone || null,
        company: company || null,
        city: city || null,
        region: region || null,
        role: userRole,
      })
      .returning();

    // Create session and auto-login
    const token = await createSession({
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    }, { status: 201 });

    response.cookies.set("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
