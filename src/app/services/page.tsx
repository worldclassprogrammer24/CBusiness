import Link from "next/link";

export const dynamic = "force-dynamic";

const categories = [
  {
    icon: "👨‍⚖️",
    title: "Avocats d'affaires",
    desc: "Accompagnement juridique pour la cession et l'acquisition",
    count: 25,
  },
  {
    icon: "⚖️",
    title: "Notaires",
    desc: "Validation documentaire et authentification des actes",
    count: 18,
  },
  {
    icon: "📊",
    title: "Experts-comptables",
    desc: "Audit financier, évaluation et assistance comptable",
    count: 32,
  },
  {
    icon: "🏦",
    title: "Banques & Finance",
    desc: "Solutions de financement pour la reprise",
    count: 12,
  },
  {
    icon: "📋",
    title: "Cabinets de conseil",
    desc: "Stratégie, management et intégration post-acquisition",
    count: 20,
  },
  {
    icon: "💼",
    title: "Évaluateurs agréés",
    desc: "Évaluation certifiée de la valeur des entreprises",
    count: 15,
  },
  {
    icon: "🛡️",
    title: "Assureurs",
    desc: "Garanties et couverture des risques liés à la transmission",
    count: 8,
  },
  {
    icon: "👥",
    title: "Cabinets RH",
    desc: "Gestion du capital humain lors de la transmission",
    count: 10,
  },
  {
    icon: "💰",
    title: "Fiscalistes",
    desc: "Optimisation fiscale et conformité",
    count: 14,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-800 to-accent-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            🏪 Marketplace de services
          </h1>
          <p className="text-primary-100">
            Trouvez les professionnels qualifiés pour accompagner votre projet de reprise
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Professional CTA */}
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 border border-primary-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Vous êtes un professionnel ?</h2>
            <p className="text-sm text-gray-600">
              Référencez vos services sur la plateforme et accédez à de nouvelles opportunités
            </p>
          </div>
          <Link
            href="/inscription"
            className="px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Créer mon profil pro
          </Link>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-primary-300 transition-all group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-3xl group-hover:bg-primary-100 transition-colors shrink-0">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{cat.desc}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full font-medium">
                      {cat.count} professionnels
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Due Diligence section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">📋 Check-list Due Diligence</h2>
          <p className="text-gray-500 mb-8">
            Vérifications essentielles avant toute opération de reprise
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Due Diligence Juridique", items: ["Statuts et pactes", "Contrats en cours", "Litiges", "Propriété intellectuelle", "Autorisations"] },
              { title: "Due Diligence Fiscale", items: ["Déclarations fiscales", "Contrôles fiscaux", "Créances fiscales", "Optimisation fiscale", "TVA"] },
              { title: "Due Diligence Financière", items: ["Comptes annuels", "Trésorerie", "Endettement", "BFR", "Prévisions"] },
              { title: "Due Diligence Sociale", items: ["Contrats de travail", "CNPS", "Litiges prud'homaux", "Convention collective", "Organigramme"] },
              { title: "Due Diligence Environnementale", items: ["Conformité", "Risques pollution", "Certifications", "Déchets", "Impact"] },
              { title: "Due Diligence Commerciale", items: ["Clients majeurs", "Fournisseurs", "Concurrence", "Parts de marché", "Contrats commerciaux"] },
            ].map((dd) => (
              <div key={dd.title} className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-bold text-gray-900 mb-3">{dd.title}</h3>
                <ul className="space-y-2">
                  {dd.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center text-xs">
                        ☐
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
