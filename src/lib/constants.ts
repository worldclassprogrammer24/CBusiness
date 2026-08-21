export const REGIONS_CAMEROUN = [
  "Adamaoua",
  "Centre",
  "Est",
  "Extrême-Nord",
  "Littoral",
  "Nord",
  "Nord-Ouest",
  "Ouest",
  "Sud",
  "Sud-Ouest",
];

export const SECTEURS = [
  { name: "Agriculture & Agroalimentaire", slug: "agriculture", icon: "🌾" },
  { name: "Commerce & Distribution", slug: "commerce", icon: "🏪" },
  { name: "BTP & Immobilier", slug: "btp", icon: "🏗️" },
  { name: "Industries & Manufacturing", slug: "industrie", icon: "🏭" },
  { name: "Technologies & Digital", slug: "tech", icon: "💻" },
  { name: "Santé & Pharmacie", slug: "sante", icon: "🏥" },
  { name: "Transport & Logistique", slug: "transport", icon: "🚛" },
  { name: "Hôtellerie & Restauration", slug: "hotellerie", icon: "🏨" },
  { name: "Services aux entreprises", slug: "services", icon: "💼" },
  { name: "Education & Formation", slug: "education", icon: "🎓" },
  { name: "Énergie & Mines", slug: "energie", icon: "⚡" },
  { name: "Finance & Assurance", slug: "finance", icon: "🏦" },
];

export const formatPrice = (value: number | string | null | undefined): string => {
  if (!value) return "N/A";
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "N/A";
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)} Mds FCFA`;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(0)} M FCFA`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)} K FCFA`;
  return `${num.toLocaleString("fr-FR")} FCFA`;
};

export const SITE_NAME = "TransmissionPME Cameroun";
export const SITE_DESCRIPTION =
  "Plateforme nationale camerounaise de reprise et transmission d'entreprises – Achetez ou vendez une entreprise au Cameroun";
