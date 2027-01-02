/**
 * Publication « Top 100 ». Toutes les données viennent du PDF de l'édition 2026.
 * Les titres acceptent la syntaxe *accent*.
 */

export const top100Document = {
  cover: "/top-100/page-01.webp",
  coverAlt:
    "Couverture du Top 100, édition 2026 : les 100 personnalités congolaises qui font bouger les lignes de la communication, du marketing et du digital",
  shareImage: "/top-100/og.jpg",
  details: ["PDF", "14 pages"]
};

export const top100SectionContent = {
  label: "Publication, édition 2026",
  title: "Le Top 100 de ceux qui font bouger la communication en RDC.",
  body:
    "Porte-parole, directrices marketing, fondateurs d'agences, spécialistes du digital : nous avons réuni 100 personnalités congolaises dont le travail a marqué l'année 2026.",
  primary: "Découvrir le Top 100",
  request: "Recevoir le PDF"
};

export const top100PageContent = {
  metaTitle: "Top 100, édition 2026",
  metaDescription:
    "Les 100 personnalités congolaises qui font bouger les lignes de la communication, du marketing et du digital. Une sélection de Light Digital Consulting, à recevoir gratuitement par e-mail.",
  label: "Top 100, édition 2026",
  title: "Les 100 personnalités congolaises qui font *bouger les lignes*.",
  lead:
    "La communication, le marketing et le digital congolais ont des visages. Ce document en réunit 100, avec leur fonction et leur organisation. La plupart des noms sont cliquables et mènent au profil LinkedIn de la personne."
};

export const top100FormContent = {
  label: "Votre adresse e-mail",
  placeholder: "nom@entreprise.cd",
  submit: "Recevoir le PDF",
  sending: "Envoi en cours",
  news: "Je veux aussi recevoir les actualités de Light Digital.",
  note: "Le PDF arrive directement dans votre boîte mail. Nous gardons votre adresse avec votre demande.",
  successTitle: "C'est envoyé.",
  successBefore: "Le PDF arrive à l'adresse",
  successAfter: "S'il n'est pas là dans quelques minutes, regardez dans vos courriers indésirables.",
  again: "Utiliser une autre adresse",
  errors: {
    invalid: "Cette adresse semble incomplète. Vérifiez-la, par exemple nom@entreprise.cd.",
    tooMany: "Plusieurs demandes viennent d'être faites. Réessayez dans dix minutes.",
    failed: "L'envoi n'a pas abouti. Réessayez dans un instant, ou écrivez-nous :"
  }
};

/** E-mail reçu par la personne, avec le PDF en pièce jointe. */
export const top100Email = {
  subject: "Votre Top 100, édition 2026",
  heading: "Votre Top 100 est arrivé.",
  greeting: "Bonjour,",
  introAttached: "Merci pour votre intérêt. Vous trouverez le document en pièce jointe.",
  introLink: "Merci pour votre intérêt. Le document vous attend avec le bouton ci-dessous.",
  body: [
    "Le Top 100, édition 2026, présente les 100 personnalités congolaises qui font bouger les lignes de la communication, du marketing et du digital.",
    "La plupart des noms sont cliquables et mènent au profil LinkedIn de la personne. Le bouton ouvre la version haute définition."
  ],
  button: "Lire en ligne",
  signature: "L'équipe Light Digital Consulting"
};

export type Top100Sector = {
  id: "public" | "prive" | "international" | "associatif";
  name: string;
  count: number;
  description: string;
  pages: string;
};

export const top100SectorsContent = {
  label: "Dans le document",
  title: "Quatre univers professionnels, *100 parcours*.",
  countLabel: "personnalités"
};

/** Effectifs comptés dans le PDF : 21 + 66 + 8 + 5 = 100. */
export const top100Sectors: Top100Sector[] = [
  {
    id: "public",
    name: "Secteur public",
    count: 21,
    description: "Présidence, Primature, cabinets ministériels et établissements publics.",
    pages: "Pages 2 à 4"
  },
  {
    id: "prive",
    name: "Secteur privé",
    count: 66,
    description: "Télécoms, banques, assurances, mines, grande consommation et agences de communication.",
    pages: "Pages 5 à 11"
  },
  {
    id: "international",
    name: "Secteur multilatéral et international",
    count: 8,
    description: "Agences de coopération, organisations internationales, ONG et ambassade.",
    pages: "Page 12"
  },
  {
    id: "associatif",
    name: "Secteur associatif et société civile",
    count: 5,
    description: "Fédération des entreprises du Congo, fondation et société civile.",
    pages: "Page 13"
  }
];

export const top100PreviewContent = {
  label: "Aperçu",
  title: "Feuilletez *quelques pages*.",
  // Donner un nouveau nom aux images quand elles changent : sinon, les anciennes peuvent rester affichées.
  pages: [
    { src: "/top-100/page-02-photos.webp", number: 2, caption: "Secteur public" },
    { src: "/top-100/page-05-photos.webp", number: 5, caption: "Secteur privé" },
    { src: "/top-100/page-12-photos.webp", number: 12, caption: "Multilatéral et international" },
    { src: "/top-100/page-13-photos.webp", number: 13, caption: "Associatif et société civile" }
  ]
};

export const top100MethodContent = {
  label: "Méthode",
  title: "Comment *la liste* a été établie.",
  items: [
    {
      title: "Qui peut y figurer",
      body:
        "Des Congolais qui exercent dans la communication et le marketing, ainsi que des responsables d'agences. Les influenceurs et les journalistes sont volontairement exclus : la sélection porte sur les professionnels qui font évoluer ces métiers."
    },
    {
      title: "Notre principal critère",
      body:
        "L'influence et l'impact exercés tout au long de 2026, dans leur domaine, en République démocratique du Congo. Les réalisations, la contribution et l'empreinte professionnelle de l'année comptent plus que la notoriété."
    },
    {
      title: "Pas de classement",
      body: "Les 100 noms sont présentés par secteur. L'ordre ne reflète pas un rang."
    },
    {
      title: "Qui a choisi",
      body: "La sélection a été faite par Light Digital Consulting."
    }
  ]
};

export const top100FinalContent = {
  title: "Recevez le Top\u00a0100 par e-mail",
  body: "Édition 2026, République démocratique du Congo"
};
