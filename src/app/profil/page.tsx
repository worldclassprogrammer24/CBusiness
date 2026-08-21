import { redirect } from "next/navigation";
import { getSession, getRoleLabel } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProfileForm from "./ProfileForm";

export const dynamic = "force-dynamic";

export default async function ProfilPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/profil");
  }

  // Fetch full user data
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.id))
    .limit(1);

  if (!user) {
    redirect("/connexion");
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Mon profil</h1>
          <p className="text-gray-500 text-sm mt-1">
            Gérez vos informations personnelles
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
                <h2 className="font-bold text-gray-900 text-lg">{user.firstName} {user.lastName}</h2>
                <p className="text-sm text-gray-500">{user.email}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                  {getRoleLabel(user.role)}
                </span>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3 text-sm">
                {user.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>📞</span> {user.phone}
                  </div>
                )}
                {user.company && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>🏢</span> {user.company}
                  </div>
                )}
                {user.city && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>📍</span> {user.city}{user.region ? `, ${user.region}` : ""}
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-500 text-xs">
                  <span>📅</span> Membre depuis {user.createdAt.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ProfileForm user={user} />
          </div>
        </div>
      </div>
    </div>
  );
}
