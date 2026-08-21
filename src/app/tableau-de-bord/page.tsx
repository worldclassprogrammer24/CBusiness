import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { annonces, favoris, messages, projetsReprise } from "@/db/schema";
import { eq, count, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function TableauDeBordPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/tableau-de-bord");
  }

  // Fetch user stats
  let userAnnonces = 0;
  let userFavoris = 0;
  let userMessages = 0;
  let userProjets = 0;
  let recentAnnonces: Array<{ id: string; title: string; slug: string; status: string | null; createdAt: Date }> = [];

  try {
    const [annCount] = await db.select({ value: count() }).from(annonces).where(eq(annonces.userId, session.id));
    userAnnonces = annCount?.value ?? 0;

    const [favCount] = await db.select({ value: count() }).from(favoris).where(eq(favoris.userId, session.id));
    userFavoris = favCount?.value ?? 0;

    const [msgCount] = await db.select({ value: count() }).from(messages).where(eq(messages.receiverId, session.id));
    userMessages = msgCount?.value ?? 0;

    const [projCount] = await db.select({ value: count() }).from(projetsReprise).where(eq(projetsReprise.userId, session.id));
    userProjets = projCount?.value ?? 0;

    recentAnnonces = await db
      .select({
        id: annonces.id,
        title: annonces.title,
        slug: annonces.slug,
        status: annonces.status,
        createdAt: annonces.createdAt,
      })
      .from(annonces)
      .where(eq(annonces.userId, session.id))
      .orderBy(desc(annonces.createdAt))
      .limit(5);
  } catch {
    // tables may not exist
  }

  const stats = [
    { label: "Mes annonces", value: userAnnonces.toString(), icon: "📢", href: "/mes-annonces", color: "bg-primary-50 text-primary-700" },
    { label: "Projets de reprise", value: userProjets.toString(), icon: "🎯", href: "/mes-projets", color: "bg-accent-50 text-accent-700" },
    { label: "Messages", value: userMessages.toString(), icon: "💬", href: "/messages", color: "bg-blue-50 text-blue-700" },
    { label: "Favoris", value: userFavoris.toString(), icon: "❤️", href: "/favoris", color: "bg-red-50 text-red-700" },
  ];

  const quickActions = [
    { label: "Déposer une annonce", icon: "📝", href: "/nouvelle-annonce", color: "bg-primary-500" },
    { label: "Publier un projet de reprise", icon: "🎯", href: "/nouveau-projet", color: "bg-accent-500" },
    { label: "Évaluer une entreprise", icon: "📊", href: "/evaluation", color: "bg-primary-700" },
    { label: "Simuler un financement", icon: "🏦", href: "/financement", color: "bg-accent-700" },
  ];

  const statusColors: Record<string, string> = {
    brouillon: "bg-gray-100 text-gray-700",
    en_attente: "bg-yellow-100 text-yellow-700",
    publiee: "bg-green-100 text-green-700",
    suspendue: "bg-orange-100 text-orange-700",
    vendue: "bg-blue-100 text-blue-700",
    archivee: "bg-gray-100 text-gray-600",
  };

  const statusLabels: Record<string, string> = {
    brouillon: "Brouillon",
    en_attente: "En attente",
    publiee: "Publiée",
    suspendue: "Suspendue",
    vendue: "Vendue",
    archivee: "Archivée",
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Bonjour, {session.firstName} 👋
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Bienvenue sur votre tableau de bord TransmissionPME
              </p>
            </div>
            <Link
              href="/nouvelle-annonce"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
            >
              <span>+</span> Nouvelle annonce
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow group"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3 ${s.color}`}>
                <span className="text-xl">{s.icon}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500 group-hover:text-primary-600 transition-colors">{s.label}</div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick actions */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Actions rapides</h2>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((a) => (
                  <Link
                    key={a.label}
                    href={a.href}
                    className={`${a.color} text-white rounded-xl p-4 hover:opacity-90 transition-opacity`}
                  >
                    <div className="text-2xl mb-2">{a.icon}</div>
                    <div className="font-semibold text-sm">{a.label}</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent annonces */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Mes dernières annonces</h2>
                <Link href="/mes-annonces" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Voir tout →
                </Link>
              </div>
              {recentAnnonces.length > 0 ? (
                <div className="space-y-3">
                  {recentAnnonces.map((ann) => (
                    <Link
                      key={ann.id}
                      href={`/annonces/${ann.slug}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div>
                        <div className="font-medium text-gray-900 line-clamp-1">{ann.title}</div>
                        <div className="text-xs text-gray-500">
                          {ann.createdAt.toLocaleDateString("fr-FR")}
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[ann.status || "brouillon"]}`}>
                        {statusLabels[ann.status || "brouillon"]}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <div className="text-3xl mb-2">📢</div>
                  <p className="text-sm">Aucune annonce pour le moment</p>
                  <Link
                    href="/nouvelle-annonce"
                    className="inline-flex mt-3 text-sm text-primary-600 font-medium hover:text-primary-700"
                  >
                    Créer ma première annonce →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-primary-500 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  {session.firstName.charAt(0)}{session.lastName.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{session.firstName} {session.lastName}</div>
                  <div className="text-sm text-gray-500">{session.email}</div>
                </div>
              </div>
              <Link
                href="/profil"
                className="block w-full text-center py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Modifier mon profil
              </Link>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border border-primary-100 p-6">
              <h3 className="font-bold text-gray-900 mb-2">💡 Conseils</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Complétez votre profil pour inspirer confiance</li>
                <li>• Ajoutez des photos à vos annonces</li>
                <li>• Répondez rapidement aux messages</li>
                <li>• Utilisez le calculateur d&#39;évaluation</li>
              </ul>
            </div>

            {/* Help */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-3">Besoin d&#39;aide ?</h3>
              <div className="space-y-2">
                <Link
                  href="/guides"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <span>📚</span> Consulter les guides
                </Link>
                <Link
                  href="/services"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <span>👨‍⚖️</span> Trouver un expert
                </Link>
                <a
                  href="mailto:contact@baliviergroup.cm"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <span>📧</span> Nous contacter
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
