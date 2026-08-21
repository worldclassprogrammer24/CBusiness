import Link from "next/link";
import { db } from "@/db";
import { annonces, sectors, regions } from "@/db/schema";
import { eq, desc, ilike, and, or, type SQL } from "drizzle-orm";
import { formatPrice, SECTEURS, REGIONS_CAMEROUN } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function AnnoncesPage({ searchParams }: Props) {
  const params = await searchParams;
  const search = params.q ?? "";
  const secteur = params.secteur ?? "";
  const region = params.region ?? "";

  let annoncesList: Array<{
    id: string;
    title: string;
    slug: string;
    city: string | null;
    prixDemande: string | null;
    chiffreAffaires: string | null;
    ebitda: string | null;
    effectif: number | null;
    anciennete: number | null;
    financeReadiness: number | null;
    status: string | null;
    sectorName: string | null;
    sectorSlug: string | null;
    regionName: string | null;
    createdAt: Date;
  }> = [];

  let allSectors: Array<{ id: string; name: string; slug: string }> = [];
  let allRegions: Array<{ id: string; name: string; slug: string }> = [];

  try {
    allSectors = await db.select({ id: sectors.id, name: sectors.name, slug: sectors.slug }).from(sectors);
    allRegions = await db.select({ id: regions.id, name: regions.name, slug: regions.slug }).from(regions);

    const conditions: SQL[] = [eq(annonces.status, "publiee")];
    if (search) {
      const pattern = `%${search}%`;
      const searchCondition = or(
        ilike(annonces.title, pattern),
        ilike(annonces.city, pattern),
        ilike(annonces.activity, pattern),
        ilike(annonces.description, pattern),
      );
      if (searchCondition) {
        conditions.push(searchCondition);
      }
    }
    if (secteur) {
      const sec = allSectors.find((s) => s.slug === secteur);
      if (sec) conditions.push(eq(annonces.sectorId, sec.id));
    }
    if (region) {
      const reg = allRegions.find((r) => r.slug === region);
      if (reg) conditions.push(eq(annonces.regionId, reg.id));
    }

    annoncesList = await db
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
        status: annonces.status,
        sectorName: sectors.name,
        sectorSlug: sectors.slug,
        regionName: regions.name,
        createdAt: annonces.createdAt,
      })
      .from(annonces)
      .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
      .leftJoin(regions, eq(annonces.regionId, regions.id))
      .where(and(...conditions))
      .orderBy(desc(annonces.createdAt))
      .limit(50);
  } catch {
    // tables may not exist
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Entreprises à vendre
          </h1>
          <p className="text-primary-200">
            Trouvez l&#39;entreprise idéale à reprendre au Cameroun
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <form className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
              <input
                type="text"
                name="q"
                defaultValue={search}
                placeholder="Mot-clé…"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secteur</label>
              <select
                name="secteur"
                defaultValue={secteur}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">Tous les secteurs</option>
                {SECTEURS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.icon} {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Région</label>
              <select
                name="region"
                defaultValue={region}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">Toutes les régions</option>
                {REGIONS_CAMEROUN.map((r) => (
                  <option key={r} value={r.toLowerCase().replace(/[^a-z0-9]/g, "-")}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-primary-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                🔍 Filtrer
              </button>
            </div>
          </div>
        </form>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{annoncesList.length}</span> entreprises trouvées
          </p>
        </div>

        {/* Results */}
        {annoncesList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {annoncesList.map((a) => (
              <Link
                key={a.id}
                href={`/annonces/${a.slug}`}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all group"
              >
                <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    {a.sectorName && (
                      <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full font-medium">
                        {a.sectorName}
                      </span>
                    )}
                    {a.regionName && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        📍 {a.regionName}
                      </span>
                    )}
                    {a.financeReadiness && (
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        a.financeReadiness >= 80
                          ? "bg-green-50 text-green-700"
                          : a.financeReadiness >= 60
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-red-50 text-red-700"
                      }`}>
                        FRI: {a.financeReadiness}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary-700 mb-3 line-clamp-2">
                    {a.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-gray-500">Prix demandé</div>
                      <div className="font-bold text-primary-700">{formatPrice(a.prixDemande)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">CA</div>
                      <div className="font-semibold text-gray-900">{formatPrice(a.chiffreAffaires)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">EBITDA</div>
                      <div className="font-semibold text-gray-900">{formatPrice(a.ebitda)}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Effectif</div>
                      <div className="font-semibold text-gray-900">{a.effectif ?? "N/A"} pers.</div>
                    </div>
                  </div>
                  {a.city && (
                    <div className="mt-3 text-xs text-gray-500">
                      📍 {a.city} • {a.anciennete ? `${a.anciennete} ans` : ""}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune annonce trouvée</h3>
            <p className="text-gray-500 mb-6">Essayez de modifier vos critères de recherche</p>
            <Link
              href="/annonces"
              className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
            >
              Réinitialiser les filtres
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
