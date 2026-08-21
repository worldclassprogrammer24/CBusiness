"use client";

import { useState } from "react";
import Link from "next/link";

export default function FinancementPage() {
  const [montant, setMontant] = useState("100000000");
  const [apport, setApport] = useState("30000000");
  const [taux, setTaux] = useState("8");
  const [duree, setDuree] = useState("7");

  const montantNum = parseFloat(montant) || 0;
  const apportNum = parseFloat(apport) || 0;
  const tauxMensuel = (parseFloat(taux) || 0) / 100 / 12;
  const nbMois = (parseInt(duree) || 1) * 12;
  const emprunt = montantNum - apportNum;

  const mensualite =
    tauxMensuel > 0 && nbMois > 0
      ? (emprunt * tauxMensuel) / (1 - Math.pow(1 + tauxMensuel, -nbMois))
      : emprunt / nbMois;

  const coutTotal = mensualite * nbMois;
  const interetsTotal = coutTotal - emprunt;
  const ratioEndettement = montantNum > 0 ? ((emprunt / montantNum) * 100).toFixed(0) : "0";

  const formatFCFA = (v: number) => {
    if (isNaN(v) || !isFinite(v)) return "—";
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)} M FCFA`;
    return `${Math.round(v).toLocaleString("fr-FR")} FCFA`;
  };

  const partenaires = [
    { name: "Afriland First Bank", type: "Banque commerciale", desc: "Financement PME et crédit acquisition" },
    { name: "Société Générale Cameroun", type: "Banque commerciale", desc: "Solutions de reprise d'entreprise" },
    { name: "Ecobank Cameroun", type: "Banque panafricaine", desc: "Crédit d'investissement PME" },
    { name: "BICEC", type: "Banque commerciale", desc: "Prêts à moyen et long terme" },
    { name: "CCA Bank", type: "Microfinance", desc: "Financement des micro-entreprises" },
    { name: "Advans Cameroun", type: "Microfinance", desc: "Crédit PME et TPE" },
    { name: "Orange Money", type: "Mobile Money", desc: "Paiements et transferts" },
    { name: "MTN MoMo", type: "Mobile Money", desc: "Paiements et transferts" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-primary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            🏦 Solutions de financement
          </h1>
          <p className="text-primary-200">
            Simulez votre financement et connectez-vous avec nos partenaires bancaires
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Simulator */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Simulateur de financement</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prix d&#39;acquisition (FCFA)
                  </label>
                  <input
                    type="number"
                    value={montant}
                    onChange={(e) => setMontant(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Apport personnel (FCFA)
                  </label>
                  <input
                    type="number"
                    value={apport}
                    onChange={(e) => setApport(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Taux d&#39;intérêt annuel (%)
                  </label>
                  <input
                    type="number"
                    value={taux}
                    onChange={(e) => setTaux(e.target.value)}
                    step="0.5"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Durée (années)
                  </label>
                  <input
                    type="number"
                    value={duree}
                    onChange={(e) => setDuree(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
              </div>

              {/* Results */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-primary-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Mensualité</div>
                  <div className="text-lg font-bold text-primary-700">{formatFCFA(mensualite)}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Montant emprunté</div>
                  <div className="text-lg font-bold text-gray-900">{formatFCFA(emprunt)}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Coût total crédit</div>
                  <div className="text-lg font-bold text-gray-900">{formatFCFA(interetsTotal)}</div>
                </div>
                <div className="bg-accent-50 rounded-xl p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Ratio endettement</div>
                  <div className="text-lg font-bold text-accent-700">{ratioEndettement}%</div>
                </div>
              </div>
            </div>

            {/* Funding types */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Types de financement disponibles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: "🏦", title: "Crédit bancaire classique", desc: "Prêt à moyen/long terme auprès de banques commerciales" },
                  { icon: "💰", title: "Capital-investissement", desc: "Fonds d'investissement prenant une participation au capital" },
                  { icon: "🤝", title: "Crédit-vendeur", desc: "Le cédant accorde un différé de paiement au repreneur" },
                  { icon: "👼", title: "Business Angels", desc: "Investisseurs privés accompagnant les repreneurs" },
                  { icon: "🏛️", title: "Fonds publics", desc: "Financements de l'État et organismes publics" },
                  { icon: "📱", title: "Mobile Money", desc: "Solutions de paiement Orange Money et MTN MoMo" },
                ].map((item) => (
                  <div key={item.title} className="border border-gray-200 rounded-xl p-4 hover:border-primary-300 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Partners sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Partenaires financiers</h3>
              <div className="space-y-4">
                {partenaires.map((p) => (
                  <div key={p.name} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-lg shrink-0">
                      🏦
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-gray-900">{p.name}</div>
                      <div className="text-xs text-primary-600">{p.type}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl p-6 border border-accent-200">
              <h3 className="font-bold text-gray-900 mb-2">🌍 Espace Diaspora</h3>
              <p className="text-sm text-gray-600 mb-4">
                Camerounais de l&#39;étranger ? Des solutions de financement adaptées pour vos investissements au Cameroun.
              </p>
              <Link
                href="/inscription"
                className="inline-flex px-4 py-2 bg-accent-500 text-white font-semibold rounded-lg text-sm hover:bg-accent-600 transition-colors"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
