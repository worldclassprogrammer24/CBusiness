import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { projetsReprise, regions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      experience,
      secteurs,
      budgetMin,
      budgetMax,
      fondsPropres,
      besoinFinancement,
      region,
      disponibilite,
      description,
    } = body;

    if (!title) {
      return NextResponse.json({ error: "Le titre est requis" }, { status: 400 });
    }

    // Get region ID if provided
    let regionId = null;
    if (region) {
      const [regionRow] = await db
        .select({ id: regions.id })
        .from(regions)
        .where(eq(regions.name, region))
        .limit(1);
      regionId = regionRow?.id || null;
    }

    const [projet] = await db
      .insert(projetsReprise)
      .values({
        userId: session.id,
        title,
        experience: experience || null,
        secteursRecherches: secteurs || [],
        budgetMin: budgetMin || null,
        budgetMax: budgetMax || null,
        fondsPropres: fondsPropres || null,
        besoinFinancement: besoinFinancement || null,
        regionId,
        disponibilite: disponibilite || null,
        description: description || null,
        status: "en_attente",
      })
      .returning();

    return NextResponse.json({ projet }, { status: 201 });
  } catch (error) {
    console.error("Create projet error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
