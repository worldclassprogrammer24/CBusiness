import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { favoris } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { annonceId } = await req.json();

    if (!annonceId) {
      return NextResponse.json({ error: "ID annonce requis" }, { status: 400 });
    }

    // Check if already favorited
    const existing = await db
      .select({ id: favoris.id })
      .from(favoris)
      .where(and(eq(favoris.userId, session.id), eq(favoris.annonceId, annonceId)))
      .limit(1);

    if (existing.length > 0) {
      // Remove from favorites
      await db.delete(favoris).where(eq(favoris.id, existing[0].id));
      return NextResponse.json({ added: false, message: "Retiré des favoris" });
    }

    // Add to favorites
    await db.insert(favoris).values({
      userId: session.id,
      annonceId,
    });

    return NextResponse.json({ added: true, message: "Ajouté aux favoris" });
  } catch (error) {
    console.error("Favoris error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const annonceId = searchParams.get("annonceId");

    if (annonceId) {
      const existing = await db
        .select({ id: favoris.id })
        .from(favoris)
        .where(and(eq(favoris.userId, session.id), eq(favoris.annonceId, annonceId)))
        .limit(1);

      return NextResponse.json({ isFavorite: existing.length > 0 });
    }

    const userFavoris = await db
      .select({ annonceId: favoris.annonceId })
      .from(favoris)
      .where(eq(favoris.userId, session.id));

    return NextResponse.json({ favoris: userFavoris.map((f) => f.annonceId) });
  } catch (error) {
    console.error("Favoris GET error:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
