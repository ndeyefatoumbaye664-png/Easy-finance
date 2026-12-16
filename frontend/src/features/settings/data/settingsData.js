import {
  Building2,
  Layers3,
  Users,
  Shield,
  SlidersHorizontal,
} from "lucide-react";

export const tabs = [
  { id: "companies", label: "Entreprises & activités", icon: Building2 },
  { id: "categories", label: "Catégories financières", icon: Layers3 },
  { id: "users", label: "Utilisateurs & permissions", icon: Users },
  { id: "audit", label: "Journal d’audit", icon: Shield },
  { id: "prototype", label: "Prototype & États UX", icon: SlidersHorizontal },
];

export const companies = [
  {
    name: "Volkeno",
    legal: "SAS",
    ninea: "NINEA 006548219 2G3",
    centers: "CC-TECH (Ingénierie & Cloud) · CC-ADM-V (Administration & Siège)",
    activities: [
      { name: "Level Up", responsible: "Moussa Diop", details: ["Projet (PRJ-LUP-02) : Incubation Startups Dakar"] },
      { name: "RED Team", responsible: "Cheikh Ndiaye", details: ["Projet (PRJ-RED-04) : Audit Cybersécurité BOA"] },
      { name: "Volkeno Studio", responsible: "Awa Fall", details: ["Projet (PRJ-VLK-01) : Portail Client Teranga Telecom"] },
      {
        name: "Easy Suite",
        responsible: "Abdoulaye Kane",
        details: [
          "Produit : Easy Finance SaaS",
          "Produit : Easy Facture",
          "Projet (PRJ-ESY-01) : Déploiement Easy Suite V1",
        ],
      },
    ],
  },
  {
    name: "Bakeli",
    legal: "SARL",
    ninea: "NINEA 007891340 2A1",
    centers: "CC-PED (Pédagogie & Campus)",
    activities: [
      {
        name: "Bakeli School",
        responsible: "Mariama Ba",
        details: [
          "Produit : Bootcamp Développement Full-Stack",
          "Projet (PRJ-BKL-11) : Cohorte Novembre 2026",
        ],
      },
      { name: "Bakeli Learning", responsible: "Ibrahima Sarr", details: ["Produit : Plateforme E-Learning B2B"] },
      { name: "Bakeli Work", responsible: "Khady Gueye", details: [] },
      { name: "Bakeli Entreprise", responsible: "Ousmane Faye", details: ["Projet (PRJ-BKE-07) : Formation Cadres Port Autonome"] },
    ],
  },
  {
    name: "Fashion Art Design",
    legal: "SARL",
    ninea: "NINEA 008412055 2C4",
    centers: "CC-ATEL (Production Atelier)",
    activities: [
      {
        name: "Atelier Couture Dakar",
        responsible: "Fatou Sow",
        details: [
          "Produit : Collection Prêt-à-Porter",
          "Projet (PRJ-FAD-03) : Collection Tabaski & Fin d’année",
        ],
      },
    ],
  },
  {
    name: "Autres activités",
    legal: "Pôle Holding",
    ninea: "NINEA 009102488 2G1",
    centers: "CC-HOLD (Frais Généraux Groupe)",
    activities: [
      {
        name: "Conseil & Investissements",
        responsible: "Amadou Diallo",
        details: ["Projet (PRJ-AUT-01) : Mission Conseil Immobilier Almadies"],
      },
    ],
  },
];
