import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { favoris, annonces, sectors, regions } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function FavorisPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/favoris");
  }

  const userFavoris = await db
    .select({
      id: favoris.id,
      annonceId: annonces.id,
      title: annonces.title,
      slug: annonces.slug,
      city: annonces.city,
      prixDemande: annonces.prixDemande,
      chiffreAffaires: annonces.chiffreAffaires,
      effectif: annonces.effectif,
      sectorName: sectors.name,
      regionName: regions.name,
      createdAt: favoris.createdAt,
    })
    .from(favoris)
    .innerJoin(annonces, eq(favoris.annonceId, annonces.id))
    .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
    .leftJoin(regions, eq(annonces.regionId, regions.id))
    .where(eq(favoris.userId, session.id))
    .orderBy(desc(favoris.createdAt));

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Mes favoris</h1>
          <p className="text-gray-500 text-sm mt-1">
            Les entreprises que vous avez sauvegardées
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userFavoris.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userFavoris.map((fav) => (
              <Link
                key={fav.id}
                href={`/annonces/${fav.slug}`}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    {fav.sectorName && (
                      <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full font-medium">
                        {fav.sectorName}
                      </span>
                    )}
                    {fav.regionName && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        📍 {fav.regionName}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary-700 mb-3 line-clamp-2">
                    {fav.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-gray-500">Prix</div>
                      <div className="font-bold text-primary-700">{formatPrice(fav.prixDemande)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">CA</div>
                      <div className="font-semibold text-gray-900">{formatPrice(fav.chiffreAffaires)}</div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
            <div className="text-5xl mb-4">❤️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun favori</h3>
            <p className="text-gray-500 mb-6">
              Vous n&#39;avez pas encore ajouté d&#39;entreprise à vos favoris
            </p>
            <Link
              href="/annonces"
              className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
            >
              Parcourir les entreprises
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
