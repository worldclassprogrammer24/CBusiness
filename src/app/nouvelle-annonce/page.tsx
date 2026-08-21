"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SECTEURS, REGIONS_CAMEROUN } from "@/lib/constants";

export default function NouvelleAnnoncePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    secteur: "",
    region: "",
    city: "",
    activity: "",
    description: "",
    chiffreAffaires: "",
    ebitda: "",
    benefice: "",
    effectif: "",
    anciennete: "",
    raisonVente: "",
    prixDemande: "",
    actifs: "",
    confidential: false,
  });

  useEffect(() => {
    const checkAuth = async () => {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (!data.user) {
        router.push("/connexion?redirect=/nouvelle-annonce");
      } else {
        setCheckingAuth(false);
      }
    };
    checkAuth();
  }, [router]);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/annonces/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erreur lors de la création");
        setLoading(false);
        return;
      }

      router.push("/mes-annonces?created=true");
    } catch {
      setError("Erreur de connexion");
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Déposer une annonce</h1>
          <p className="text-gray-500 text-sm mt-1">
            Vendez votre entreprise sur TransmissionPME Cameroun
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  step >= s ? "bg-primary-500 text-white" : "bg-gray-200 text-gray-500"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`w-12 h-1 mx-2 rounded ${step > s ? "bg-primary-500" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          {error && (
            <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">{error}</div>
          )}

          {/* Step 1: Basic info */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Informations générales</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titre de l&#39;annonce *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="ex: Boulangerie-Pâtisserie rentable à Douala"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Secteur d&#39;activité *</label>
                    <select
                      value={formData.secteur}
                      onChange={(e) => setFormData({ ...formData, secteur: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                      required
                    >
                      <option value="">Sélectionner</option>
                      {SECTEURS.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.icon} {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Région *</label>
                    <select
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                      required
                    >
                      <option value="">Sélectionner</option>
                      {REGIONS_CAMEROUN.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Activité principale</label>
                  <input
                    type="text"
                    value={formData.activity}
                    onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                    placeholder="ex: Production et vente de pain, viennoiseries et pâtisseries"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description détaillée</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={5}
                    placeholder="Décrivez votre entreprise, son historique, ses atouts, sa clientèle..."
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setStep(2)}
                  disabled={!formData.title || !formData.secteur || !formData.region}
                  className="px-6 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
                >
                  Continuer →
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Financial info */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Informations financières</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Chiffre d&#39;affaires annuel (FCFA)
                  </label>
                  <input
                    type="number"
                    value={formData.chiffreAffaires}
                    onChange={(e) => setFormData({ ...formData, chiffreAffaires: e.target.value })}
                    placeholder="ex: 180000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">EBITDA (FCFA)</label>
                  <input
                    type="number"
                    value={formData.ebitda}
                    onChange={(e) => setFormData({ ...formData, ebitda: e.target.value })}
                    placeholder="ex: 35000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bénéfice net (FCFA)</label>
                  <input
                    type="number"
                    value={formData.benefice}
                    onChange={(e) => setFormData({ ...formData, benefice: e.target.value })}
                    placeholder="ex: 25000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prix demandé (FCFA) *</label>
                  <input
                    type="number"
                    value={formData.prixDemande}
                    onChange={(e) => setFormData({ ...formData, prixDemande: e.target.value })}
                    placeholder="ex: 120000000"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Effectif (nombre d&#39;employés)</label>
                  <input
                    type="number"
                    value={formData.effectif}
                    onChange={(e) => setFormData({ ...formData, effectif: e.target.value })}
                    placeholder="ex: 15"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ancienneté (années)</label>
                  <input
                    type="number"
                    value={formData.anciennete}
                    onChange={(e) => setFormData({ ...formData, anciennete: e.target.value })}
                    placeholder="ex: 10"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Principaux actifs inclus</label>
                <textarea
                  value={formData.actifs}
                  onChange={(e) => setFormData({ ...formData, actifs: e.target.value })}
                  rows={3}
                  placeholder="ex: Fonds de commerce, matériel de production, véhicules, stock..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 border border-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ← Retour
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!formData.prixDemande}
                  className="flex-1 bg-primary-500 text-white font-semibold py-2 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
                >
                  Continuer →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Final details */}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Finalisation</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Raison de la vente</label>
                  <select
                    value={formData.raisonVente}
                    onChange={(e) => setFormData({ ...formData, raisonVente: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  >
                    <option value="">Sélectionner</option>
                    <option value="Départ à la retraite">Départ à la retraite</option>
                    <option value="Reconversion professionnelle">Reconversion professionnelle</option>
                    <option value="Raisons de santé">Raisons de santé</option>
                    <option value="Raisons familiales">Raisons familiales</option>
                    <option value="Départ à l'étranger">Départ à l&#39;étranger</option>
                    <option value="Nouveaux projets">Nouveaux projets</option>
                    <option value="Succession">Succession</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={formData.confidential}
                      onChange={(e) => setFormData({ ...formData, confidential: e.target.checked })}
                      className="mt-1 rounded border-gray-300"
                    />
                    <div>
                      <span className="font-medium text-gray-900">Annonce confidentielle</span>
                      <p className="text-sm text-gray-500 mt-1">
                        Les informations sensibles (nom de l&#39;entreprise, localisation exacte) ne seront
                        révélées qu&#39;aux repreneurs qualifiés ayant signé un accord de confidentialité.
                      </p>
                    </div>
                  </label>
                </div>

                <div className="bg-primary-50 rounded-lg p-4 border border-primary-100">
                  <h4 className="font-medium text-primary-900 mb-2">📋 Récapitulatif</h4>
                  <ul className="text-sm text-primary-800 space-y-1">
                    <li><strong>Titre :</strong> {formData.title}</li>
                    <li><strong>Secteur :</strong> {SECTEURS.find(s => s.slug === formData.secteur)?.name}</li>
                    <li><strong>Région :</strong> {formData.region}</li>
                    <li><strong>Prix :</strong> {parseInt(formData.prixDemande).toLocaleString("fr-FR")} FCFA</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 border border-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ← Retour
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 bg-primary-500 text-white font-semibold py-2 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
                >
                  {loading ? "Publication..." : "Publier l'annonce"}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          <Link href="/tableau-de-bord" className="text-primary-600 hover:text-primary-700">
            ← Retour au tableau de bord
          </Link>
        </p>
      </div>
    </div>
  );
}
