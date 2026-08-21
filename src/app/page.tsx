import Link from "next/link";
import Image from "next/image";
import { db } from "@/db";
import { annonces, sectors, regions } from "@/db/schema";
import { eq, desc, count } from "drizzle-orm";
import { SECTEURS, formatPrice } from "@/lib/constants";
import HeroSearchBar from "@/components/HeroSearchBar";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let annoncesList: Array<{
    id: string;
    title: string;
    slug: string;
    city: string | null;
    prixDemande: string | null;
    chiffreAffaires: string | null;
    effectif: number | null;
    status: string | null;
    sectorName: string | null;
    regionName: string | null;
    createdAt: Date;
  }> = [];
  let totalAnnonces = 0;
  let totalRegions = 0;

  try {
    const result = await db
      .select({
        id: annonces.id,
        title: annonces.title,
        slug: annonces.slug,
        city: annonces.city,
        prixDemande: annonces.prixDemande,
        chiffreAffaires: annonces.chiffreAffaires,
        effectif: annonces.effectif,
        status: annonces.status,
        sectorName: sectors.name,
        regionName: regions.name,
        createdAt: annonces.createdAt,
      })
      .from(annonces)
      .leftJoin(sectors, eq(annonces.sectorId, sectors.id))
      .leftJoin(regions, eq(annonces.regionId, regions.id))
      .where(eq(annonces.status, "publiee"))
      .orderBy(desc(annonces.createdAt))
      .limit(6);
    annoncesList = result;

    const countResult = await db.select({ value: count() }).from(annonces).where(eq(annonces.status, "publiee"));
    totalAnnonces = countResult[0]?.value ?? 0;

    const regionCount = await db.select({ value: count() }).from(regions);
    totalRegions = regionCount[0]?.value ?? 0;
  } catch {
    // tables may not exist yet
  }

  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Cameroun Business"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/80 to-primary-700/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent-500/20 backdrop-blur-sm border border-accent-400/30 text-accent-200 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              🇨🇲 Plateforme nationale du Cameroun
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Reprise &amp; Transmission
              <span className="block text-accent-400">d&#39;Entreprises</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Trouvez l&#39;entreprise à reprendre ou le repreneur idéal. La première plateforme
              camerounaise dédiée à la cession et acquisition de PME.
            </p>

            {/* Search bar */}
            <HeroSearchBar />

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 mt-10 text-white">
              <div>
                <div className="text-3xl font-bold">{totalAnnonces || "150"}+</div>
                <div className="text-sm text-gray-300">Entreprises à vendre</div>
              </div>
              <div>
                <div className="text-3xl font-bold">{totalRegions || "10"}</div>
                <div className="text-sm text-gray-300">Régions couvertes</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-sm text-gray-300">Partenaires</div>
              </div>
              <div>
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm text-gray-300">Confidentialité</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comment ça fonctionne ?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Une démarche simplifiée en 4 étapes pour réussir votre projet de reprise ou de cession
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Inscrivez-vous", desc: "Créez votre profil de cédant ou de repreneur en quelques minutes", icon: "👤" },
              { step: "02", title: "Publiez ou Cherchez", desc: "Déposez votre annonce de cession ou recherchez parmi les entreprises disponibles", icon: "🔍" },
              { step: "03", title: "Entrez en contact", desc: "La plateforme facilite la mise en relation confidentielle entre les parties", icon: "🤝" },
              { step: "04", title: "Concrétisez", desc: "Bénéficiez de l'accompagnement de nos experts pour finaliser la transaction", icon: "✅" },
            ].map((item) => (
              <div key={item.step} className="relative text-center group">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-accent-500 mb-1">ÉTAPE {item.step}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTORS ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Parcourez par secteur d&#39;activité
            </h2>
            <p className="text-gray-500">
              Explorez les entreprises disponibles dans chaque secteur
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SECTEURS.map((s) => (
              <Link
                key={s.slug}
                href={`/annonces?secteur=${s.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-300 hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="font-semibold text-gray-900 group-hover:text-primary-700 text-sm">
                  {s.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LATEST LISTINGS ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Dernières annonces</h2>
              <p className="text-gray-500 mt-1">Entreprises récemment mises en vente</p>
            </div>
            <Link
              href="/annonces"
              className="hidden md:inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
            >
              Voir toutes les annonces →
            </Link>
          </div>

          {annoncesList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {annoncesList.map((a) => (
                <Link
                  key={a.id}
                  href={`/annonces/${a.slug}`}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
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
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-primary-700 mb-2 line-clamp-2">
                      {a.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                      <div>
                        <div className="text-gray-500">Prix demandé</div>
                        <div className="font-bold text-primary-700">{formatPrice(a.prixDemande)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Chiffre d&#39;affaires</div>
                        <div className="font-semibold text-gray-900">{formatPrice(a.chiffreAffaires)}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Effectif</div>
                        <div className="font-semibold text-gray-900">{a.effectif ?? "N/A"} pers.</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Ville</div>
                        <div className="font-semibold text-gray-900">{a.city ?? "N/A"}</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-2xl">
              <div className="text-5xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune annonce pour le moment</h3>
              <p className="text-gray-500 mb-6">Soyez le premier à déposer une annonce de cession</p>
              <Link
                href="/inscription"
                className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
              >
                Déposer une annonce
              </Link>
            </div>
          )}

          <div className="text-center mt-8 md:hidden">
            <Link href="/annonces" className="text-primary-600 font-semibold">
              Voir toutes les annonces →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── KEY FEATURES ─── */}
      <section className="py-20 bg-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Pourquoi TransmissionPME ?
            </h2>
            <p className="text-primary-200 max-w-2xl mx-auto">
              Des outils puissants pour accompagner chaque étape de la transmission
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🎯", title: "Matching Automatique", desc: "Algorithme de rapprochement intelligent entre cédants et repreneurs basé sur le secteur, la localisation et le budget" },
              { icon: "📊", title: "Évaluation d'entreprise", desc: "Calculateur intégré : EBITDA, multiples sectoriels, DCF, actif net. Générez un rapport PDF" },
              { icon: "🔒", title: "Confidentialité Totale", desc: "Les informations sensibles ne sont partagées qu'après accord mutuel et signature de NDA" },
              { icon: "🏦", title: "Guichet Financement", desc: "Connexion directe avec banques, microfinances, fonds d'investissement et business angels" },
              { icon: "📋", title: "Due Diligence Guidée", desc: "Check-lists complètes : juridique, fiscale, sociale, financière, environnementale" },
              { icon: "🌍", title: "Espace Diaspora", desc: "Un espace dédié aux Camerounais de l'étranger pour investir dans des PME locales" },
            ].map((f) => (
              <div key={f.title} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/20 transition-colors">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-primary-100">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINANCE READINESS (Cameroon-specific) ─── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-accent-50 text-accent-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                🇨🇲 Spécifique Cameroun
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Indice de Finance Readiness
              </h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Un diagnostic innovant de bancabilité pour les PME camerounaises.
                Évaluez la préparation financière de chaque entreprise et facilitez
                l&#39;accès au financement bancaire.
              </p>
              <ul className="space-y-3">
                {["Diagnostic complet de la santé financière", "Score de bancabilité sur 100", "Recommandations personnalisées", "Connexion directe avec les partenaires financiers"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-primary-500 font-bold mt-0.5">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/evaluation"
                className="inline-flex mt-8 px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-colors"
              >
                Évaluer une entreprise
              </Link>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="text-center mb-6">
                  <div className="text-6xl font-bold text-primary-500">78</div>
                  <div className="text-sm text-gray-500 mt-1">Score Finance Readiness</div>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Documentation financière", value: 85 },
                    { label: "Gouvernance", value: 72 },
                    { label: "Conformité fiscale", value: 90 },
                    { label: "Historique bancaire", value: 65 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.label}</span>
                        <span className="font-semibold text-gray-900">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OBSERVATOIRE ─── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Observatoire de la Transmission
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Statistiques nationales sur la transmission des PME au Cameroun
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "10", label: "Régions couvertes", color: "bg-primary-500" },
              { value: "12", label: "Secteurs d'activité", color: "bg-accent-500" },
              { value: "500M+", label: "Valeur totale FCFA", color: "bg-cameroon-red" },
              { value: "85%", label: "Taux de confidentialité", color: "bg-primary-700" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <div className={`inline-flex w-12 h-12 ${stat.color} rounded-xl mb-3`} />
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-primary-100 mb-8 text-lg max-w-2xl mx-auto">
            Que vous soyez cédant, repreneur ou investisseur, créez votre compte
            gratuitement et accédez à toutes les opportunités.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/inscription"
              className="px-8 py-4 bg-accent-500 text-white font-bold rounded-xl hover:bg-accent-600 transition-colors text-lg shadow-lg"
            >
              Je vends mon entreprise
            </Link>
            <Link
              href="/inscription"
              className="px-8 py-4 bg-white text-primary-700 font-bold rounded-xl hover:bg-gray-50 transition-colors text-lg shadow-lg"
            >
              Je cherche une entreprise
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
