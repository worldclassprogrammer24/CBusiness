import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { annonces, sectors, regions } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function MesAnnoncesPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/mes-annonces");
  }

  const userAnnonces = await db
    .select({
      id: annonces.id,
      title: annonces.title,
      slug: annonces.slug,
      city: annonces.city,
      prixDemande: annonces.prixDemande,
      chiffreAffaires: annonces.chiffreAffaires,
      effectif: annonces.effectif,
      status: annonces.status,
      views: annonces.views,
      sectorName: sectors.name,
      regionName: regions.name,
      createdAt: annonces.createdAt,
    })
    .from(annonces)
    .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
    .leftJoin(regions, eq(annonces.regionId, regions.id))
    .where(eq(annonces.userId, session.id))
    .orderBy(desc(annonces.createdAt));

  const statusColors: Record<string, string> = {
    brouillon: "bg-gray-100 text-gray-700",
    en_attente: "bg-yellow-100 text-yellow-700",
    publiee: "bg-green-100 text-green-700",
    suspendue: "bg-orange-100 text-orange-700",
    vendue: "bg-blue-100 text-blue-700",
    archivee: "bg-gray-100 text-gray-600",
  };

  const statusLabels: Record<string, string> = {
    brouillon: "Brouillon",
    en_attente: "En attente de validation",
    publiee: "Publiée",
    suspendue: "Suspendue",
    vendue: "Vendue",
    archivee: "Archivée",
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mes annonces</h1>
              <p className="text-gray-500 text-sm mt-1">
                Gérez vos annonces de cession d&#39;entreprise
              </p>
            </div>
            <Link
              href="/nouvelle-annonce"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
            >
              <span>+</span> Nouvelle annonce
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userAnnonces.length > 0 ? (
          <div className="space-y-4">
            {userAnnonces.map((ann) => (
              <div
                key={ann.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[ann.status || "brouillon"]}`}>
                        {statusLabels[ann.status || "brouillon"]}
                      </span>
                      {ann.sectorName && (
                        <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full">
                          {ann.sectorName}
                        </span>
                      )}
                      {ann.regionName && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          📍 {ann.regionName}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/annonces/${ann.slug}`}
                      className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      {ann.title}
                    </Link>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                      <span>💰 {formatPrice(ann.prixDemande)}</span>
                      {ann.effectif && <span>👥 {ann.effectif} employés</span>}
                      <span>👁 {ann.views || 0} vues</span>
                      <span>📅 {ann.createdAt.toLocaleDateString("fr-FR")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/annonces/${ann.slug}`}
                      className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Voir
                    </Link>
                    <button className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      Modifier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
            <div className="text-5xl mb-4">📢</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune annonce</h3>
            <p className="text-gray-500 mb-6">
              Vous n&#39;avez pas encore publié d&#39;annonce de cession
            </p>
            <Link
              href="/nouvelle-annonce"
              className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
            >
              Créer ma première annonce
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
