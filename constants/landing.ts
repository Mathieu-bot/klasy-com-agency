import type { LucideIcon } from "lucide-react"
import { Award, GraduationCap, Heart } from "lucide-react"


export type PortfolioProject = {
  id: number
  title: string
  description: string
  images: string[]
  objective: string
}

export const portfolio = {
  web: [
    {
      id: 1,
      title: "École Primaire Saint-Michel",
      description: "Site vitrine moderne avec système de gestion des actualités et espace parents.",
      images: ["/-cole-primaire-site-web-moderne.png", "/interface-gestion--cole.png"],
      objective: "Créer une présence digitale professionnelle pour améliorer la communication école-parents.",
    },
    {
      id: 2,
      title: "Plateforme E-learning EduTech",
      description: "Application web complète avec cours interactifs, suivi de progression et certification.",
      images: ["/plateforme-e-learning-interface.png", "/cours-en-ligne-dashboard.png"],
      objective: "Développer une solution d'apprentissage en ligne intuitive et engageante.",
    },
    {
      id: 3,
      title: "Centre de Formation Pro",
      description: "Site e-commerce pour vente de formations avec système de réservation intégré.",
      images: ["/site-formation-professionnelle.png", "/syst-me-r-servation-cours.png"],
      objective: "Digitaliser l'offre de formation avec un parcours d'achat optimisé.",
    },
  ],
  visual: [
    {
      id: 4,
      title: "Identité Visuelle - Lycée Moderne",
      description: "Refonte complète de l'identité : logo, charte graphique, supports de communication.",
      images: ["/logo-lyc-e-moderne-design.png", "/charte-graphique--ducation.png"],
      objective: "Moderniser l'image de marque pour attirer de nouveaux étudiants.",
    },
    {
      id: 5,
      title: "Campagne Visuelle - Université",
      description: "Création d'affiches, flyers et supports digitaux pour campagne de recrutement.",
      images: ["/affiches-universit--recrutement.png", "/supports-communication-universit-.png"],
      objective: "Développer une campagne visuelle impactante pour augmenter les inscriptions.",
    },
  ],
  marketing: [
    {
      id: 6,
      title: "Stratégie Digitale - École de Commerce",
      description: "Community management, campagnes ads et stratégie de contenu sur 6 mois.",
      images: ["/r-seaux-sociaux--cole-commerce.png", "/campagne-publicitaire--ducation.png"],
      objective: "Augmenter la visibilité et l'engagement sur les réseaux sociaux.",
    },
  ],
}

export const testimonials = [
    { img: "/marie-directrice-ecole.png", name: "Marie, Directrice d'école", text: '"KlasyCom a fait rayonner notre école. Efficace et humain."'},
    { img: "/ahmed-responsable-formation.png", name: "Ahmed, Responsable formation", text: '"Réactivité et vrai sens pédagogique. Recommandé."'},
    { img: "/irma-directeur-marketing.png", name: "Irma, Directeur marketing", text: '"Merci pour votre mélange entre professionnalisme et bienveillance."' },
  ]

export type WhyItem = {
  title: string
  text: string
  icon: LucideIcon
}

export const why: WhyItem[] = [
  {
    title: "Humanité",
    text: "L'écoute guide chaque projet.",
    icon: Heart,
  },
  {
    title: "Éducation",
    text: "Nous croyons au pouvoir de la transmission.",
    icon: GraduationCap,
  },
  {
    title: "Excellence",
    text: "Livrables soignés, impact mesurable.",
    icon: Award,
  },
]

export const headerLinks = [
  {
    text: "Accueil",
    link: "#home"
  },
  {
    text: "Nos Services & Réalisations",
    link: "#services"
  },
  {
    text: "Pourquoi nous choisir ?",
    link: "#why"
  },
  {
    text: "Nous contacter",
    link: "#contact"
  }
]