import Link from "next/link";
import { db } from "@/db";
import { projetsReprise, regions, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function RepreneursPage() {
  let projets: Array<{
    id: string;
    title: string;
    experience: string | null;
    budgetMin: string | null;
    budgetMax: string | null;
    fondsPropres: string | null;
    disponibilite: string | null;
    description: string | null;
    regionName: string | null;
    ownerFirst: string | null;
    ownerLast: string | null;
    createdAt: Date;
  }> = [];

  try {
    projets = await db
      .select({
        id: projetsReprise.id,
        title: projetsReprise.title,
        experience: projetsReprise.experience,
        budgetMin: projetsReprise.budgetMin,
        budgetMax: projetsReprise.budgetMax,
        fondsPropres: projetsReprise.fondsPropres,
        disponibilite: projetsReprise.disponibilite,
        description: projetsReprise.description,
        regionName: regions.name,
        ownerFirst: users.firstName,
        ownerLast: users.lastName,
        createdAt: projetsReprise.createdAt,
      })
      .from(projetsReprise)
      .leftJoin(regions, eq(projetsReprise.regionId, regions.id))
      .leftJoin(users, eq(projetsReprise.userId, users.id))
      .where(eq(projetsReprise.status, "publiee"))
      .orderBy(desc(projetsReprise.createdAt))
      .limit(30);
  } catch {
    // tables may not exist
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-accent-600 to-accent-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Projets de reprise</h1>
          <p className="text-accent-100">
            Découvrez les profils de repreneurs à la recherche d&#39;entreprises au Cameroun
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* CTA for repreneurs */}
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 border border-primary-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Vous cherchez une entreprise à reprendre ?</h2>
            <p className="text-sm text-gray-600">Publiez votre projet pour être mis en relation avec des cédants</p>
          </div>
          <Link
            href="/inscription"
            className="px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Publier mon projet
          </Link>
        </div>

        {projets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projets.map((p) => (
              <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center text-xl">
                    👤
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{p.title}</h3>
                    <p className="text-sm text-gray-500">
                      {p.ownerFirst} {p.ownerLast?.[0]}.
                      {p.regionName && ` • ${p.regionName}`}
                    </p>
                  </div>
                </div>
                {p.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{p.description}</p>
                )}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Budget</span>
                    <div className="font-semibold text-gray-900">
                      {formatPrice(p.budgetMin)} - {formatPrice(p.budgetMax)}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Fonds propres</span>
                    <div className="font-semibold text-gray-900">{formatPrice(p.fondsPropres)}</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  {p.disponibilite && (
                    <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
                      ✓ {p.disponibilite}
                    </span>
                  )}
                  <Link
                    href="/connexion"
                    className="text-sm text-primary-600 font-semibold hover:text-primary-700"
                  >
                    Contacter →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun projet de reprise publié</h3>
            <p className="text-gray-500 mb-6">Soyez le premier repreneur à publier votre projet</p>
            <Link
              href="/inscription"
              className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
            >
              Créer mon profil repreneur
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
