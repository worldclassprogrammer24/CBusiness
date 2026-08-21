import Link from "next/link";

export default function GuidesPage() {
  const guides = [
    {
      category: "🎓 Formation",
      items: [
        { title: "Reprendre une entreprise au Cameroun : le guide complet", desc: "Toutes les étapes, de l'idée à la finalisation", tag: "Essentiel" },
        { title: "Évaluer une PME camerounaise", desc: "Méthodes d'évaluation adaptées au contexte local", tag: "Évaluation" },
        { title: "Financer une reprise d'entreprise", desc: "Tour d'horizon des solutions de financement disponibles", tag: "Financement" },
        { title: "Négocier la reprise d'une entreprise", desc: "Techniques et stratégies de négociation efficaces", tag: "Négociation" },
        { title: "L'intégration post-acquisition", desc: "Réussir les 100 premiers jours après la reprise", tag: "Intégration" },
      ],
    },
    {
      category: "📄 Modèles de documents",
      items: [
        { title: "Lettre d'intention (LOI)", desc: "Modèle de lettre d'intention pour l'acquisition d'une entreprise", tag: "Modèle" },
        { title: "Accord de confidentialité (NDA)", desc: "Protégez les informations sensibles lors des négociations", tag: "Modèle" },
        { title: "Business Plan de reprise", desc: "Structure type d'un business plan pour un projet de reprise", tag: "Modèle" },
        { title: "Protocole d'accord de cession", desc: "Modèle de protocole pour formaliser l'accord de vente", tag: "Modèle" },
        { title: "Pacte d'actionnaires", desc: "Clauses essentielles pour la gouvernance post-reprise", tag: "Modèle" },
      ],
    },
    {
      category: "📊 Audit & Due Diligence",
      items: [
        { title: "Check-list d'audit d'acquisition", desc: "Liste exhaustive des vérifications à effectuer", tag: "Audit" },
        { title: "Guide de due diligence financière", desc: "Analyser les comptes et la santé financière", tag: "Finance" },
        { title: "Due diligence juridique au Cameroun", desc: "Spécificités du droit OHADA et droit camerounais", tag: "Juridique" },
        { title: "Analyse des risques fiscaux", desc: "Identifier et évaluer les risques fiscaux potentiels", tag: "Fiscal" },
      ],
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            📚 Guides &amp; Ressources
          </h1>
          <p className="text-primary-200">
            Formations, modèles de documents et guides pratiques pour réussir votre projet
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {guides.map((section) => (
          <div key={section.category} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-primary-300 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                  <div className="mt-4 text-sm text-primary-600 font-medium group-hover:text-primary-700">
                    Consulter →
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Webinars / Formations */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 mt-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              🎥 Webinaires &amp; Formations
            </h2>
            <p className="text-primary-100 mb-6">
              Participez à nos sessions de formation en ligne animées par des experts
              de la transmission d&#39;entreprises au Cameroun.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-sm text-primary-200">Cours disponibles</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">Quiz</div>
                <div className="text-sm text-primary-200">Évaluations</div>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-white">Certif.</div>
                <div className="text-sm text-primary-200">Certificats</div>
              </div>
            </div>
            <Link
              href="/inscription"
              className="inline-flex px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-colors"
            >
              Accéder aux formations
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
