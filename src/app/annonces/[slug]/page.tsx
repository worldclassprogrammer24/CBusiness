import Link from "next/link";
import { db } from "@/db";
import { annonces, sectors, regions, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function AnnonceDetailPage({ params }: Props) {
  const { slug } = await params;

  let annonce: {
    id: string;
    title: string;
    slug: string;
    city: string | null;
    activity: string | null;
    description: string | null;
    prixDemande: string | null;
    chiffreAffaires: string | null;
    ebitda: string | null;
    benefice: string | null;
    effectif: number | null;
    anciennete: number | null;
    raisonVente: string | null;
    actifs: string | null;
    financeReadiness: number | null;
    confidential: boolean | null;
    views: number | null;
    sectorName: string | null;
    regionName: string | null;
    ownerFirst: string | null;
    ownerCompany: string | null;
    createdAt: Date;
  } | undefined;

  try {
    const results = await db
      .select({
        id: annonces.id,
        title: annonces.title,
        slug: annonces.slug,
        city: annonces.city,
        activity: annonces.activity,
        description: annonces.description,
        prixDemande: annonces.prixDemande,
        chiffreAffaires: annonces.chiffreAffaires,
        ebitda: annonces.ebitda,
        benefice: annonces.benefice,
        effectif: annonces.effectif,
        anciennete: annonces.anciennete,
        raisonVente: annonces.raisonVente,
        actifs: annonces.actifs,
        financeReadiness: annonces.financeReadiness,
        confidential: annonces.confidential,
        views: annonces.views,
        sectorName: sectors.name,
        regionName: regions.name,
        ownerFirst: users.firstName,
        ownerCompany: users.company,
        createdAt: annonces.createdAt,
      })
      .from(annonces)
      .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
      .leftJoin(regions, eq(annonces.regionId, regions.id))
      .leftJoin(users, eq(annonces.userId, users.id))
      .where(eq(annonces.slug, slug))
      .limit(1);

    annonce = results[0];
  } catch {
    notFound();
  }

  if (!annonce) notFound();

  const friScore = annonce.financeReadiness ?? 0;
  const friColor =
    friScore >= 80 ? "text-green-600" : friScore >= 60 ? "text-yellow-600" : "text-red-600";
  const friBg =
    friScore >= 80 ? "bg-green-50" : friScore >= 60 ? "bg-yellow-50" : "bg-red-50";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span>/</span>
            <Link href="/annonces" className="hover:text-primary-600">Annonces</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{annonce.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {annonce.sectorName && (
                    <span className="text-sm bg-primary-50 text-primary-700 px-3 py-1 rounded-full font-medium">
                      {annonce.sectorName}
                    </span>
                  )}
                  {annonce.regionName && (
                    <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      📍 {annonce.regionName}
                    </span>
                  )}
                  {annonce.city && (
                    <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      🏙️ {annonce.city}
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{annonce.title}</h1>
                {annonce.activity && (
                  <p className="text-gray-600 mb-4">{annonce.activity}</p>
                )}
              </div>
            </div>

            {/* Key Figures */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Chiffres clés</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { label: "Prix demandé", value: formatPrice(annonce.prixDemande), highlight: true },
                  { label: "Chiffre d'affaires", value: formatPrice(annonce.chiffreAffaires) },
                  { label: "EBITDA", value: formatPrice(annonce.ebitda) },
                  { label: "Bénéfice net", value: formatPrice(annonce.benefice) },
                  { label: "Effectif", value: annonce.effectif ? `${annonce.effectif} personnes` : "N/A" },
                  { label: "Ancienneté", value: annonce.anciennete ? `${annonce.anciennete} ans` : "N/A" },
                ].map((item) => (
                  <div key={item.label} className={`p-4 rounded-xl ${item.highlight ? "bg-primary-50 border border-primary-200" : "bg-gray-50"}`}>
                    <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                    <div className={`text-lg font-bold ${item.highlight ? "text-primary-700" : "text-gray-900"}`}>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {annonce.description && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{annonce.description}</p>
                </div>
              </div>
            )}

            {/* Raison de la vente */}
            {annonce.raisonVente && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Raison de la vente</h2>
                <p className="text-gray-700">{annonce.raisonVente}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Contacter le cédant</h3>
              {annonce.confidential ? (
                <p className="text-sm text-gray-500 mb-4">
                  🔒 Cette annonce est confidentielle. Connectez-vous pour accéder aux coordonnées.
                </p>
              ) : (
                <p className="text-sm text-gray-500 mb-4">
                  Intéressé par cette entreprise ? Envoyez un message au cédant.
                </p>
              )}
              <Link
                href="/connexion"
                className="block w-full text-center bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-600 transition-colors"
              >
                Se connecter pour contacter
              </Link>
              <Link
                href="/inscription"
                className="block w-full text-center border border-primary-200 text-primary-700 font-semibold px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors mt-3"
              >
                Créer un compte
              </Link>
            </div>

            {/* Finance Readiness Index */}
            {annonce.financeReadiness && (
              <div className={`rounded-xl shadow-sm border border-gray-200 p-6 ${friBg}`}>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Finance Readiness</h3>
                <div className="text-center py-4">
                  <div className={`text-5xl font-bold ${friColor}`}>{friScore}</div>
                  <div className="text-sm text-gray-500 mt-1">Score sur 100</div>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden mt-4">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                    style={{ width: `${friScore}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Indice de bancabilité évalué selon les critères financiers camerounais
                </p>
              </div>
            )}

            {/* Quick actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/evaluation"
                  className="flex items-center gap-3 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <span className="text-xl">📊</span> Évaluer cette entreprise
                </Link>
                <Link
                  href="/financement"
                  className="flex items-center gap-3 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <span className="text-xl">🏦</span> Simuler le financement
                </Link>
                <Link
                  href="/services"
                  className="flex items-center gap-3 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <span className="text-xl">👨‍⚖️</span> Trouver un expert
                </Link>
              </div>
            </div>

            {/* Owner info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Informations</h3>
              <div className="space-y-2 text-sm text-gray-600">
                {annonce.ownerCompany && (
                  <div className="flex justify-between">
                    <span>Entreprise</span>
                    <span className="font-medium text-gray-900">{annonce.ownerCompany}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Publié le</span>
                  <span className="font-medium text-gray-900">
                    {annonce.createdAt.toLocaleDateString("fr-FR")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Référence</span>
                  <span className="font-medium text-gray-900">
                    CMR-{annonce.id.slice(0, 8).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
