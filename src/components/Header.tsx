"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

const navLinks = [
  { href: "/annonces", label: "Entreprises à vendre" },
  { href: "/repreneurs", label: "Projets de reprise" },
  { href: "/services", label: "Marketplace" },
  { href: "/evaluation", label: "Évaluation" },
  { href: "/financement", label: "Financement" },
  { href: "/guides", label: "Guides" },
];

const roleLabels: Record<string, string> = {
  admin: "Administrateur",
  cedant: "Cédant",
  repreneur: "Repreneur",
  banque: "Banque",
  cabinet: "Cabinet",
  notaire: "Notaire",
  expert_comptable: "Expert-comptable",
  investisseur: "Investisseur",
};

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setDropdownOpen(false);
    router.push("/");
    router.refresh();
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top accent bar - Cameroon flag colors */}
      <div className="h-1 flex">
        <div className="flex-1 bg-cameroon-green" />
        <div className="flex-1 bg-cameroon-red" />
        <div className="flex-1 bg-cameroon-yellow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/images/logo.png"
              alt="TransmissionPME Cameroun"
              width={44}
              height={44}
              className="rounded-lg"
            />
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-primary-700 leading-tight">
                TransmissionPME
              </div>
              <div className="text-xs text-accent-600 font-semibold -mt-0.5">
                CAMEROUN
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  pathname === l.href || pathname.startsWith(l.href + "/")
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* User section */}
          <div className="hidden md:flex items-center gap-3">
            {loading ? (
              <div className="w-32 h-10 bg-gray-100 rounded-lg animate-pulse" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-9 h-9 bg-primary-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                    {getInitials(user.firstName, user.lastName)}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-900">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {roleLabels[user.role] || user.role}
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-20">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <div className="text-sm font-medium text-gray-900">{user.email}</div>
                        <div className="text-xs text-primary-600">{roleLabels[user.role]}</div>
                      </div>
                      <Link
                        href="/tableau-de-bord"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <span>📊</span> Tableau de bord
                      </Link>
                      <Link
                        href="/mes-annonces"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <span>📢</span> Mes annonces
                      </Link>
                      <Link
                        href="/favoris"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <span>❤️</span> Mes favoris
                      </Link>
                      <Link
                        href="/messages"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <span>💬</span> Messages
                      </Link>
                      <Link
                        href="/profil"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <span>👤</span> Mon profil
                      </Link>
                      {user.role === "admin" && (
                        <Link
                          href="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-primary-700 hover:bg-primary-50"
                        >
                          <span>⚙️</span> Administration
                        </Link>
                      )}
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
                        >
                          <span>🚪</span> Se déconnecter
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
                >
                  Se connecter
                </Link>
                <Link
                  href="/inscription"
                  className="px-4 py-2 text-sm font-semibold text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors shadow-sm"
                >
                  Déposer une annonce
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            aria-label="Menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                  pathname === l.href
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-700 hover:bg-primary-50"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-200">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-semibold">
                      {getInitials(user.firstName, user.lastName)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{user.firstName} {user.lastName}</div>
                      <div className="text-xs text-gray-500">{roleLabels[user.role]}</div>
                    </div>
                  </div>
                  <Link
                    href="/tableau-de-bord"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    📊 Tableau de bord
                  </Link>
                  <Link
                    href="/mes-annonces"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    📢 Mes annonces
                  </Link>
                  <Link
                    href="/profil"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    👤 Mon profil
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg mt-2"
                  >
                    🚪 Se déconnecter
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/connexion"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium text-primary-700 text-center rounded-lg border border-primary-200"
                  >
                    Se connecter
                  </Link>
                  <Link
                    href="/inscription"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-semibold text-white text-center bg-primary-500 rounded-lg"
                  >
                    Déposer une annonce
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
