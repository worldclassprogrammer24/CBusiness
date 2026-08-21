import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function MesProjetsPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/mes-projets");
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mes projets de reprise</h1>
              <p className="text-gray-500 text-sm mt-1">
                Gérez vos projets de reprise d&#39;entreprise
              </p>
            </div>
            <Link
              href="/nouveau-projet"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-600 transition-colors"
            >
              <span>+</span> Nouveau projet
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
          <div className="text-5xl mb-4">🎯</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun projet de reprise</h3>
          <p className="text-gray-500 mb-6">
            Publiez votre projet pour être mis en relation avec des cédants
          </p>
          <Link
            href="/nouveau-projet"
            className="inline-flex px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-colors"
          >
            Créer mon projet de reprise
          </Link>
        </div>
      </div>
    </div>
  );
}
