import { NextResponse } from "next/server";
import { db } from "@/db";
import { sectors, regions, annonces, users } from "@/db/schema";
import { SECTEURS, REGIONS_CAMEROUN } from "@/lib/constants";
import { count } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST() {
  try {
    // Check if already seeded
    const sectorCount = await db.select({ value: count() }).from(sectors);
    if (sectorCount[0]?.value && sectorCount[0].value > 0) {
      return NextResponse.json({ message: "Already seeded" });
    }

    // Seed sectors
    const sectorRows = await db
      .insert(sectors)
      .values(SECTEURS.map((s) => ({ name: s.name, slug: s.slug, icon: s.icon })))
      .returning();

    // Seed regions
    const regionRows = await db
      .insert(regions)
      .values(
        REGIONS_CAMEROUN.map((r) => ({
          name: r,
          slug: r.toLowerCase().replace(/[^a-z0-9]/g, "-"),
        }))
      )
      .returning();

    // Seed demo admin
    const passwordHash = await bcrypt.hash("admin123", 10);
    const [adminUser] = await db
      .insert(users)
      .values({
        email: "admin@transmissionpme.cm",
        passwordHash,
        role: "admin",
        firstName: "Admin",
        lastName: "Platform",
        phone: "+237 699 000 000",
        city: "Yaoundé",
        region: "Centre",
      })
      .returning();

    // Seed demo cedant
    const [cedant] = await db
      .insert(users)
      .values({
        email: "cedant@demo.cm",
        passwordHash: await bcrypt.hash("demo123", 10),
        role: "cedant",
        firstName: "Paul",
        lastName: "Biya",
        phone: "+237 677 000 001",
        company: "Boulangerie du Centre",
        city: "Yaoundé",
        region: "Centre",
      })
      .returning();

    // Seed demo annonces
    const demoAnnonces = [
      {
        userId: cedant.id,
        title: "Boulangerie-Pâtisserie florissante à Yaoundé",
        slug: "boulangerie-patisserie-yaounde",
        sectorId: sectorRows.find((s) => s.slug === "commerce")?.id,
        regionId: regionRows.find((r) => r.slug === "centre")?.id,
        city: "Yaoundé",
        activity: "Boulangerie artisanale et pâtisserie avec 3 points de vente",
        description:
          "Belle boulangerie-pâtisserie implantée depuis 15 ans dans le centre-ville de Yaoundé. Clientèle fidèle, équipement récent, excellent emplacement. Le cédant souhaite prendre sa retraite.",
        chiffreAffaires: "180000000",
        ebitda: "35000000",
        benefice: "25000000",
        effectif: 22,
        anciennete: 15,
        raisonVente: "Départ à la retraite",
        prixDemande: "120000000",
        status: "publiee" as const,
        financeReadiness: 82,
      },
      {
        userId: cedant.id,
        title: "Entreprise de transport interurbain - Douala/Yaoundé",
        slug: "transport-interurbain-douala-yaounde",
        sectorId: sectorRows.find((s) => s.slug === "transport")?.id,
        regionId: regionRows.find((r) => r.slug === "littoral")?.id,
        city: "Douala",
        activity: "Transport de passagers et de marchandises",
        description:
          "Société de transport disposant de 12 bus modernes reliant Douala et Yaoundé. Permis et agréments à jour. Forte demande sur la ligne.",
        chiffreAffaires: "450000000",
        ebitda: "80000000",
        benefice: "55000000",
        effectif: 45,
        anciennete: 8,
        raisonVente: "Reconversion professionnelle",
        prixDemande: "350000000",
        status: "publiee" as const,
        financeReadiness: 75,
      },
      {
        userId: cedant.id,
        title: "Hôtel 3 étoiles avec restaurant - Kribi",
        slug: "hotel-3-etoiles-kribi",
        sectorId: sectorRows.find((s) => s.slug === "hotellerie")?.id,
        regionId: regionRows.find((r) => r.slug === "sud")?.id,
        city: "Kribi",
        activity: "Hôtellerie et restauration balnéaire",
        description:
          "Hôtel de charme de 30 chambres avec restaurant panoramique face à la mer. Piscine, spa, et salle de conférence. Idéal pour le tourisme en plein essor.",
        chiffreAffaires: "280000000",
        ebitda: "65000000",
        benefice: "40000000",
        effectif: 35,
        anciennete: 12,
        raisonVente: "Raisons familiales",
        prixDemande: "500000000",
        status: "publiee" as const,
        financeReadiness: 88,
      },
      {
        userId: cedant.id,
        title: "Exploitation agricole de cacao - Sud-Ouest",
        slug: "exploitation-cacao-sud-ouest",
        sectorId: sectorRows.find((s) => s.slug === "agriculture")?.id,
        regionId: regionRows.find((r) => r.slug === "sud-ouest")?.id,
        city: "Kumba",
        activity: "Culture et transformation du cacao",
        description:
          "Plantation de 50 hectares de cacaoyers certifiés UTZ avec unité de séchage et fermentation. Contrats d'exportation en place.",
        chiffreAffaires: "320000000",
        ebitda: "90000000",
        benefice: "65000000",
        effectif: 60,
        anciennete: 20,
        raisonVente: "Succession",
        prixDemande: "400000000",
        status: "publiee" as const,
        financeReadiness: 70,
      },
      {
        userId: cedant.id,
        title: "Startup tech - Application de livraison à Douala",
        slug: "startup-livraison-douala",
        sectorId: sectorRows.find((s) => s.slug === "tech")?.id,
        regionId: regionRows.find((r) => r.slug === "littoral")?.id,
        city: "Douala",
        activity: "Plateforme de livraison de repas et courses",
        description:
          "Application mobile avec 15 000 utilisateurs actifs, 200 restaurants partenaires et une flotte de 80 livreurs. Croissance de 40% par an.",
        chiffreAffaires: "95000000",
        ebitda: "15000000",
        benefice: "8000000",
        effectif: 18,
        anciennete: 3,
        raisonVente: "Recherche d'investisseur stratégique",
        prixDemande: "250000000",
        status: "publiee" as const,
        financeReadiness: 65,
      },
      {
        userId: cedant.id,
        title: "Clinique médicale privée - Bafoussam",
        slug: "clinique-medicale-bafoussam",
        sectorId: sectorRows.find((s) => s.slug === "sante")?.id,
        regionId: regionRows.find((r) => r.slug === "ouest")?.id,
        city: "Bafoussam",
        activity: "Soins médicaux généralistes et spécialisés",
        description:
          "Clinique de 25 lits avec laboratoire, imagerie médicale et pharmacie intégrée. Agrément du Ministère de la Santé. Équipe médicale qualifiée.",
        chiffreAffaires: "220000000",
        ebitda: "50000000",
        benefice: "35000000",
        effectif: 40,
        anciennete: 10,
        raisonVente: "Départ à l'étranger",
        prixDemande: "300000000",
        status: "publiee" as const,
        financeReadiness: 85,
      },
    ];

    await db.insert(annonces).values(demoAnnonces);

    return NextResponse.json({
      message: "Seeded successfully",
      sectors: sectorRows.length,
      regions: regionRows.length,
      annonces: demoAnnonces.length,
      admin: adminUser.email,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Seed failed", details: String(error) }, { status: 500 });
  }
}
