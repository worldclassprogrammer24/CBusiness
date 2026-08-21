import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image src="/images/logo.png" alt="Logo" width={40} height={40} className="rounded-lg" />
              <div>
                <div className="text-lg font-bold text-white">TransmissionPME</div>
                <div className="text-xs text-accent-400 font-semibold">CAMEROUN</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-4">
              Plateforme nationale de reprise et transmission d&#39;entreprises au Cameroun.
              Facilitez la cession et l&#39;acquisition de PME.
            </p>
            <div className="flex gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-cameroon-green" />
              <div className="w-6 h-6 rounded-full bg-cameroon-red" />
              <div className="w-6 h-6 rounded-full bg-cameroon-yellow" />
            </div>
            <p className="text-xs text-gray-500">
              Une plateforme éditée par <span className="text-white font-medium">Balivier Group</span>
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-white font-semibold mb-4">Plateforme</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/annonces" className="hover:text-white transition-colors">Entreprises à vendre</Link></li>
              <li><Link href="/repreneurs" className="hover:text-white transition-colors">Projets de reprise</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Marketplace de services</Link></li>
              <li><Link href="/evaluation" className="hover:text-white transition-colors">Évaluation d&#39;entreprise</Link></li>
              <li><Link href="/financement" className="hover:text-white transition-colors">Solutions de financement</Link></li>
            </ul>
          </div>

          {/* Mon Compte */}
          <div>
            <h4 className="text-white font-semibold mb-4">Mon compte</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tableau-de-bord" className="hover:text-white transition-colors">Tableau de bord</Link></li>
              <li><Link href="/mes-annonces" className="hover:text-white transition-colors">Mes annonces</Link></li>
              <li><Link href="/favoris" className="hover:text-white transition-colors">Mes favoris</Link></li>
              <li><Link href="/messages" className="hover:text-white transition-colors">Messages</Link></li>
              <li><Link href="/profil" className="hover:text-white transition-colors">Mon profil</Link></li>
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm mb-6">
              <li><Link href="/guides" className="hover:text-white transition-colors">Guides pratiques</Link></li>
              <li><Link href="/guides" className="hover:text-white transition-colors">Formations</Link></li>
              <li><Link href="/guides" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📍 Douala, Cameroun</li>
              <li>📧 contact@baliviergroup.cm</li>
              <li>📞 +237 696 987 143</li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="text-white font-semibold mb-1">Restez informé</h4>
              <p className="text-sm text-gray-400">Recevez les nouvelles opportunités par email</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 md:w-64 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none"
              />
              <button className="px-6 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors text-sm">
                S&#39;inscrire
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} TransmissionPME Cameroun — Édité par Balivier Group. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
            <Link href="/mentions-legales" className="hover:text-gray-300">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-gray-300">Confidentialité</Link>
            <Link href="/cgu" className="hover:text-gray-300">CGU</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
