import { NextResponse } from "next/server";
import { db } from "@/db";
import { annonces, users, sectors, regions } from "@/db/schema";
import { count, eq, sum } from "drizzle-orm";

export async function GET() {
  try {
    const [annonceCount] = await db
      .select({ value: count() })
      .from(annonces)
      .where(eq(annonces.status, "publiee"));

    const [userCount] = await db.select({ value: count() }).from(users);
    const [sectorCount] = await db.select({ value: count() }).from(sectors);
    const [regionCount] = await db.select({ value: count() }).from(regions);

    const [totalValue] = await db
      .select({ value: sum(annonces.prixDemande) })
      .from(annonces)
      .where(eq(annonces.status, "publiee"));

    return NextResponse.json({
      annonces: annonceCount?.value ?? 0,
      users: userCount?.value ?? 0,
      sectors: sectorCount?.value ?? 0,
      regions: regionCount?.value ?? 0,
      totalValue: totalValue?.value ?? "0",
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
