import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { annonces, sectors, regions } from "@/db/schema";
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
      secteur,
      region,
      city,
      activity,
      description,
      chiffreAffaires,
      ebitda,
      benefice,
      effectif,
      anciennete,
      raisonVente,
      prixDemande,
      actifs,
      confidential,
    } = body;

    if (!title || !secteur || !region || !prixDemande) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }

    // Get sector ID
    const [sectorRow] = await db
      .select({ id: sectors.id })
      .from(sectors)
      .where(eq(sectors.slug, secteur))
      .limit(1);

    // Get region ID
    const [regionRow] = await db
      .select({ id: regions.id })
      .from(regions)
      .where(eq(regions.name, region))
      .limit(1);

    // Generate slug
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      + "-" + Date.now().toString(36);

    const [annonce] = await db
      .insert(annonces)
      .values({
        userId: session.id,
        title,
        slug,
        sectorId: sectorRow?.id || null,
        regionId: regionRow?.id || null,
        city: city || null,
        activity: activity || null,
        description: description || null,
        chiffreAffaires: chiffreAffaires || null,
        ebitda: ebitda || null,
        benefice: benefice || null,
        effectif: effectif ? parseInt(effectif) : null,
        anciennete: anciennete ? parseInt(anciennete) : null,
        raisonVente: raisonVente || null,
        prixDemande: prixDemande || null,
        actifs: actifs || null,
        confidential: confidential || false,
        status: "en_attente",
        financeReadiness: Math.floor(Math.random() * 30) + 60, // Demo: random score 60-90
      })
      .returning();

    return NextResponse.json({ annonce }, { status: 201 });
  } catch (error) {
    console.error("Create annonce error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
