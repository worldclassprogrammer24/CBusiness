export default function ConfidentialitePage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Politique de confidentialité</h1>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 prose prose-gray max-w-none">
          <h2>Collecte des données</h2>
          <p>TransmissionPME Cameroun collecte uniquement les données nécessaires au fonctionnement de la plateforme : nom, prénom, email, téléphone, et informations professionnelles.</p>

          <h2>Utilisation des données</h2>
          <p>Vos données sont utilisées pour :</p>
          <ul>
            <li>Gérer votre compte utilisateur</li>
            <li>Faciliter la mise en relation entre cédants et repreneurs</li>
            <li>Vous envoyer des notifications et alertes</li>
            <li>Améliorer nos services</li>
          </ul>

          <h2>Protection des données</h2>
          <p>Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos données : chiffrement, contrôle d&#39;accès, sauvegardes régulières.</p>

          <h2>Confidentialité des annonces</h2>
          <p>Les annonces marquées comme confidentielles ne sont accessibles qu&#39;aux utilisateurs vérifiés ayant signé un accord de non-divulgation (NDA).</p>

          <h2>Vos droits</h2>
          <p>Conformément à la réglementation applicable au Cameroun, vous disposez d&#39;un droit d&#39;accès, de rectification et de suppression de vos données personnelles.</p>

          <h2>Contact</h2>
          <p>Pour toute question relative à vos données : contact@baliviergroup.cm ou +237 696 987 143</p>
        </div>
      </div>
    </div>
  );
}
