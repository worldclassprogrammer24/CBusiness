"use client";

import { useState } from "react";

type Method = "ebitda" | "actif_net" | "dcf" | "goodwill";

export default function EvaluationPage() {
  const [ca, setCa] = useState("");
  const [ebitda, setEbitda] = useState("");
  const [actifNet, setActifNet] = useState("");
  const [benefice, setBenefice] = useState("");
  const [multiple, setMultiple] = useState("5");
  const [tauxActual, setTauxActual] = useState("12");
  const [annees, setAnnees] = useState("5");
  const [method, setMethod] = useState<Method>("ebitda");

  const ebitdaNum = parseFloat(ebitda) || 0;
  const actifNetNum = parseFloat(actifNet) || 0;
  const beneficeNum = parseFloat(benefice) || 0;
  const multipleNum = parseFloat(multiple) || 5;
  const tauxNum = parseFloat(tauxActual) / 100 || 0.12;
  const anneesNum = parseInt(annees) || 5;

  const calcEbitda = ebitdaNum * multipleNum;
  const calcActifNet = actifNetNum;
  const calcDCF = (() => {
    let total = 0;
    for (let i = 1; i <= anneesNum; i++) {
      total += beneficeNum / Math.pow(1 + tauxNum, i);
    }
    return total;
  })();
  const calcGoodwill = (() => {
    const surprofit = beneficeNum - actifNetNum * 0.08;
    return actifNetNum + (surprofit > 0 ? surprofit * multipleNum : 0);
  })();

  const getResult = () => {
    switch (method) {
      case "ebitda": return calcEbitda;
      case "actif_net": return calcActifNet;
      case "dcf": return calcDCF;
      case "goodwill": return calcGoodwill;
    }
  };

  const result = getResult();

  const formatFCFA = (v: number) => {
    if (v >= 1_000_000_000) return `${(v / 1_000_000_000).toFixed(2)} Mds FCFA`;
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)} M FCFA`;
    return `${v.toLocaleString("fr-FR")} FCFA`;
  };

  const methods: { key: Method; label: string; desc: string }[] = [
    { key: "ebitda", label: "Multiple d'EBITDA", desc: "Valeur = EBITDA × Multiple sectoriel" },
    { key: "actif_net", label: "Actif Net Comptable", desc: "Valeur = Total actifs - Total passifs" },
    { key: "dcf", label: "DCF (Flux actualisés)", desc: "Valeur actuelle des flux futurs" },
    { key: "goodwill", label: "Goodwill", desc: "Actif net + surprofit capitalisé" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-primary-700 to-accent-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            📊 Évaluation d&#39;entreprise
          </h1>
          <p className="text-primary-100">
            Estimez la valeur d&#39;une entreprise selon différentes méthodes d&#39;évaluation
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-2 space-y-6">
            {/* Method selector */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Méthode d&#39;évaluation</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {methods.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setMethod(m.key)}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${
                      method === m.key
                        ? "border-primary-500 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-semibold text-gray-900">{m.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Données financières</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Chiffre d&#39;affaires annuel (FCFA)
                  </label>
                  <input
                    type="number"
                    value={ca}
                    onChange={(e) => setCa(e.target.value)}
                    placeholder="ex: 180000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    EBITDA annuel (FCFA)
                  </label>
                  <input
                    type="number"
                    value={ebitda}
                    onChange={(e) => setEbitda(e.target.value)}
                    placeholder="ex: 35000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Actif net comptable (FCFA)
                  </label>
                  <input
                    type="number"
                    value={actifNet}
                    onChange={(e) => setActifNet(e.target.value)}
                    placeholder="ex: 50000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bénéfice net annuel (FCFA)
                  </label>
                  <input
                    type="number"
                    value={benefice}
                    onChange={(e) => setBenefice(e.target.value)}
                    placeholder="ex: 25000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Multiple sectoriel
                  </label>
                  <input
                    type="number"
                    value={multiple}
                    onChange={(e) => setMultiple(e.target.value)}
                    step="0.5"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Taux d&#39;actualisation (%)
                  </label>
                  <input
                    type="number"
                    value={tauxActual}
                    onChange={(e) => setTauxActual(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Horizon (années)
                  </label>
                  <input
                    type="number"
                    value={annees}
                    onChange={(e) => setAnnees(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Result sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6 text-white shadow-lg sticky top-24">
              <h3 className="font-bold text-lg mb-2">Estimation de la valeur</h3>
              <p className="text-primary-200 text-sm mb-6">
                Méthode : {methods.find((m) => m.key === method)?.label}
              </p>
              <div className="text-center py-6">
                <div className="text-4xl md:text-5xl font-bold">
                  {result > 0 ? formatFCFA(result) : "—"}
                </div>
                <div className="text-primary-200 text-sm mt-2">Valeur estimée</div>
              </div>

              <div className="border-t border-white/20 pt-4 mt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-primary-200">Multiple EBITDA</span>
                  <span className="font-semibold">{calcEbitda > 0 ? formatFCFA(calcEbitda) : "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-200">Actif Net</span>
                  <span className="font-semibold">{calcActifNet > 0 ? formatFCFA(calcActifNet) : "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-200">DCF</span>
                  <span className="font-semibold">{calcDCF > 0 ? formatFCFA(calcDCF) : "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary-200">Goodwill</span>
                  <span className="font-semibold">{calcGoodwill > 0 ? formatFCFA(calcGoodwill) : "—"}</span>
                </div>
              </div>

              <p className="text-xs text-primary-200 mt-6">
                ⚠️ Cette estimation est indicative. Consultez un expert pour une évaluation détaillée.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
