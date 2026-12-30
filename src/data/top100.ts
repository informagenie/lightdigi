/**
 * Publication « Top 100 ». Toutes les données viennent du PDF de l'édition 2026.
 * Les titres acceptent la syntaxe *accent*.
 */

export const top100Document = {
  file: "/documents/light-digital-top-100-edition-2026.pdf",
  cover: "/top-100/page-01.webp",
  coverAlt:
    "Couverture du Top 100, édition 2026 : les 100 personnalités congolaises qui font bouger les lignes de la communication, du marketing et du digital",
  shareImage: "/top-100/og.jpg",
  details: ["PDF", "14 pages", "9,5 Mo"]
};

export const top100SectionContent = {
  label: "Publication, édition 2026",
  title: "Le Top 100 de ceux qui font bouger la communication en RDC.",
  body:
    "Porte-parole, directrices marketing, fondateurs d'agences, spécialistes du digital : nous avons réuni 100 personnalités congolaises dont le travail a marqué l'année 2026.",
  primary: "Découvrir le Top 100",
  download: "Télécharger le PDF"
};

export const top100PageContent = {
  metaTitle: "Top 100, édition 2026",
  metaDescription:
    "Les 100 personnalités congolaises qui font bouger les lignes de la communication, du marketing et du digital. Une sélection de Light Digital Consulting, à télécharger gratuitement.",
  label: "Top 100, édition 2026",
  title: "Les 100 personnalités congolaises qui font *bouger les lignes*.",
  lead:
    "La communication, le marketing et le digital congolais ont des visages. Ce document en réunit 100, avec leur fonction et leur organisation. La plupart des noms sont cliquables et mènent au profil LinkedIn de la personne.",
  download: "Télécharger le PDF",
  read: "Lire en ligne"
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
  pages: [
    { src: "/top-100/page-02.webp", number: 2, caption: "Secteur public" },
    { src: "/top-100/page-05.webp", number: 5, caption: "Secteur privé" },
    { src: "/top-100/page-12.webp", number: 12, caption: "Multilatéral et international" },
    { src: "/top-100/page-13.webp", number: 13, caption: "Associatif et société civile" }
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
  title: "Téléchargez le Top\u00a0100",
  body: "Édition 2026, République démocratique du Congo"
};
