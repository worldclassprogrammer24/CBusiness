import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { users, annonces, projetsReprise, messages } from "@/db/schema";
import { count, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/admin");
  }

  if (session.role !== "admin") {
    redirect("/tableau-de-bord");
  }

  // Fetch stats
  const [userCount] = await db.select({ value: count() }).from(users);
  const [annonceCount] = await db.select({ value: count() }).from(annonces);
  const [annonceEnAttente] = await db.select({ value: count() }).from(annonces).where(eq(annonces.status, "en_attente"));
  const [projetCount] = await db.select({ value: count() }).from(projetsReprise);
  const [messageCount] = await db.select({ value: count() }).from(messages);

  const stats = [
    { label: "Utilisateurs", value: userCount?.value || 0, icon: "👥", color: "bg-blue-50 text-blue-700" },
    { label: "Annonces totales", value: annonceCount?.value || 0, icon: "📢", color: "bg-primary-50 text-primary-700" },
    { label: "En attente", value: annonceEnAttente?.value || 0, icon: "⏳", color: "bg-yellow-50 text-yellow-700" },
    { label: "Projets reprise", value: projetCount?.value || 0, icon: "🎯", color: "bg-accent-50 text-accent-700" },
    { label: "Messages", value: messageCount?.value || 0, icon: "💬", color: "bg-purple-50 text-purple-700" },
  ];

  // Fetch recent annonces pending approval
  const pendingAnnonces = await db
    .select({
      id: annonces.id,
      title: annonces.title,
      slug: annonces.slug,
      createdAt: annonces.createdAt,
    })
    .from(annonces)
    .where(eq(annonces.status, "en_attente"))
    .limit(10);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Administration</h1>
              <p className="text-gray-500 text-sm mt-1">
                Gérez la plateforme TransmissionPME Cameroun
              </p>
            </div>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
              ⚙️ Admin
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3 ${s.color}`}>
                <span className="text-xl">{s.icon}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pending annonces */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Annonces en attente de validation</h2>
            {pendingAnnonces.length > 0 ? (
              <div className="space-y-3">
                {pendingAnnonces.map((ann) => (
                  <div key={ann.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{ann.title}</div>
                      <div className="text-xs text-gray-500">
                        {ann.createdAt.toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600">
                        Valider
                      </button>
                      <button className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600">
                        Refuser
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Aucune annonce en attente</p>
            )}
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Actions rapides</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/admin/utilisateurs"
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">👥</span>
                <div className="font-medium text-gray-900 mt-2">Utilisateurs</div>
                <div className="text-xs text-gray-500">Gérer les comptes</div>
              </Link>
              <Link
                href="/admin/annonces"
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">📢</span>
                <div className="font-medium text-gray-900 mt-2">Annonces</div>
                <div className="text-xs text-gray-500">Modérer les annonces</div>
              </Link>
              <Link
                href="/admin/secteurs"
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">🏷️</span>
                <div className="font-medium text-gray-900 mt-2">Secteurs</div>
                <div className="text-xs text-gray-500">Gérer les catégories</div>
              </Link>
              <Link
                href="/admin/statistiques"
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl">📊</span>
                <div className="font-medium text-gray-900 mt-2">Statistiques</div>
                <div className="text-xs text-gray-500">Tableau de bord</div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
