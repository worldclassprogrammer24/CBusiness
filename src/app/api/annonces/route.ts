import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { annonces, sectors, regions } from "@/db/schema";
import { eq, desc, ilike, and, type SQL } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("q") ?? "";
    const secteur = searchParams.get("secteur") ?? "";
    const region = searchParams.get("region") ?? "";
    const limit = parseInt(searchParams.get("limit") ?? "20");

    const conditions: SQL[] = [eq(annonces.status, "publiee")];

    if (search) {
      conditions.push(ilike(annonces.title, `%${search}%`));
    }

    if (secteur) {
      const sec = await db
        .select({ id: sectors.id })
        .from(sectors)
        .where(eq(sectors.slug, secteur))
        .limit(1);
      if (sec[0]) conditions.push(eq(annonces.sectorId, sec[0].id));
    }

    if (region) {
      const reg = await db
        .select({ id: regions.id })
        .from(regions)
        .where(eq(regions.slug, region))
        .limit(1);
      if (reg[0]) conditions.push(eq(annonces.regionId, reg[0].id));
    }

    const result = await db
      .select({
        id: annonces.id,
        title: annonces.title,
        slug: annonces.slug,
        city: annonces.city,
        prixDemande: annonces.prixDemande,
        chiffreAffaires: annonces.chiffreAffaires,
        ebitda: annonces.ebitda,
        effectif: annonces.effectif,
        anciennete: annonces.anciennete,
        financeReadiness: annonces.financeReadiness,
        sectorName: sectors.name,
        regionName: regions.name,
        createdAt: annonces.createdAt,
      })
      .from(annonces)
      .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
      .leftJoin(regions, eq(annonces.regionId, regions.id))
      .where(and(...conditions))
      .orderBy(desc(annonces.createdAt))
      .limit(limit);

    return NextResponse.json({ annonces: result });
  } catch (error) {
    console.error("Annonces GET error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
