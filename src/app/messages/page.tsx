import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { messages, users, annonces } from "@/db/schema";
import { eq, or, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await getSession();

  if (!session) {
    redirect("/connexion?redirect=/messages");
  }

  const userMessages = await db
    .select({
      id: messages.id,
      content: messages.content,
      status: messages.status,
      createdAt: messages.createdAt,
      senderId: messages.senderId,
      receiverId: messages.receiverId,
      senderFirst: users.firstName,
      senderLast: users.lastName,
      annonceTitle: annonces.title,
      annonceSlug: annonces.slug,
    })
    .from(messages)
    .leftJoin(users, eq(messages.senderId, users.id))
    .leftJoin(annonces, eq(messages.annonceId, annonces.id))
    .where(or(eq(messages.senderId, session.id), eq(messages.receiverId, session.id)))
    .orderBy(desc(messages.createdAt))
    .limit(50);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Messagerie</h1>
          <p className="text-gray-500 text-sm mt-1">
            Vos conversations avec les autres utilisateurs
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userMessages.length > 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
            {userMessages.map((msg) => {
              const isReceived = msg.receiverId === session.id;
              return (
                <div
                  key={msg.id}
                  className={`p-4 hover:bg-gray-50 transition-colors ${
                    isReceived && msg.status === "envoye" ? "bg-primary-50/50" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-semibold text-gray-600 shrink-0">
                      {msg.senderFirst?.charAt(0)}{msg.senderLast?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">
                          {isReceived ? `${msg.senderFirst} ${msg.senderLast}` : "Vous"}
                        </span>
                        {isReceived && msg.status === "envoye" && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full" />
                        )}
                        <span className="text-xs text-gray-400">
                          {msg.createdAt.toLocaleDateString("fr-FR")} à {msg.createdAt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      {msg.annonceTitle && (
                        <Link
                          href={`/annonces/${msg.annonceSlug}`}
                          className="text-xs text-primary-600 hover:underline mb-1 block"
                        >
                          Re: {msg.annonceTitle}
                        </Link>
                      )}
                      <p className="text-sm text-gray-600 line-clamp-2">{msg.content}</p>
                    </div>
                    <button className="text-sm text-primary-600 hover:text-primary-700 font-medium shrink-0">
                      Répondre
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun message</h3>
            <p className="text-gray-500 mb-6">
              Vous n&#39;avez pas encore de conversation
            </p>
            <Link
              href="/annonces"
              className="inline-flex px-6 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors"
            >
              Parcourir les entreprises
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
