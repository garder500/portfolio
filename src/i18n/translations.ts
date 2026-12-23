export type Lang = 'fr' | 'en';

export const TRANSLATIONS = {
  fr: {
    siteTitle: 'Jérémy Soler — Développeur Fullstack & Backend',
    siteDescription:
      'Portfolio de Jérémy Soler, développeur Fullstack & Backend basé en Île-de-France. En recherche active (CDI).',
    nav: {
      projects: 'Projets',
      experience: 'Parcours',
      stack: 'Stack',
      blog: 'Blog',
      contact: 'Me contacter',
      themeLight: 'Clair',
      themeDark: 'Sombre',
    },
    hero: {
      badge: 'En recherche active · Disponible immédiatement',
      title: 'Développeur Fullstack & Backend.',
      desc: "Basé en Île-de-France (Ivry-sur-Seine), à la recherche d'un poste en CDI au sein d'une équipe produit ou technique. Je conçois des applications web modernes, des outils d'automatisation et des backends fiables.",
      cv: 'Télécharger mon CV (PDF)',
      copyEmail: "Copier l'email",
      emailCopied: 'Email copié ✓',
      cardSeeking: 'Recherche',
      cardSeekingVal: 'CDI · Fullstack / Backend',
      cardLocation: 'Localisation',
      cardLastRole: 'Dernière expérience',
      cardLastRoleVal: 'Everbloo (nov. 2026)',
    },
    projects: {
      heading: 'Réalisations & Projets',
      visitSite: 'Visiter',
      viewGithub: 'Voir sur GitHub →',
    },
    experience: {
      heading: 'Parcours',
    },
    stack: {
      heading: 'Compétences & Stack',
    },
    blog: {
      heading: 'Derniers articles',
      allArticles: 'Voir le blog →',
      readArticle: "Lire l'article →",
      pageTitle: 'Journal technique',
      pageSubtitle: "Articles, retours d'expérience et défis techniques autour du développement, de l'automatisation et des systèmes.",
      backToBlog: '← Retour au blog',
      backToHome: "← Retour à l'accueil",
    },
    footer: {
      title: "Échangeons autour d'une opportunité",
      subtitle: 'Disponible immédiatement pour un poste en CDI en Île-de-France ou en hybride/remote.',
      rights: 'Tous droits réservés.',
    },
    notFound: {
      title: 'Page introuvable',
      desc: "La page que vous recherchez n'existe pas ou a été déplacée.",
      cta: "Retour à l'accueil",
    },
  },
  en: {
    siteTitle: 'Jérémy Soler — Fullstack & Backend Engineer',
    siteDescription:
      'Portfolio of Jérémy Soler, Fullstack & Backend Engineer based in Greater Paris. Actively looking for a full-time role.',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      blog: 'Blog',
      contact: 'Contact me',
      themeLight: 'Light',
      themeDark: 'Dark',
    },
    hero: {
      badge: 'Actively looking · Available immediately',
      title: 'Fullstack & Backend Engineer.',
      desc: 'Based in Greater Paris (Ivry-sur-Seine), seeking a full-time role on a product or engineering team. I build modern web applications, automation platforms, and reliable backend systems.',
      cv: 'Download Resume (PDF)',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied ✓',
      cardSeeking: 'Seeking',
      cardSeekingVal: 'Full-time · Fullstack / Backend',
      cardLocation: 'Location',
      cardLastRole: 'Last role',
      cardLastRoleVal: 'Everbloo (Nov. 2026)',
    },
    projects: {
      heading: 'Selected Work & Projects',
      visitSite: 'Visit',
      viewGithub: 'View on GitHub →',
    },
    experience: {
      heading: 'Experience',
    },
    stack: {
      heading: 'Skills & Stack',
    },
    blog: {
      heading: 'Latest articles',
      allArticles: 'Visit blog →',
      readArticle: 'Read article →',
      pageTitle: 'Engineering Journal',
      pageSubtitle: 'Articles, case studies, and technical challenges covering web engineering, automation, and backend systems.',
      backToBlog: '← Back to blog',
      backToHome: '← Back to home',
    },
    footer: {
      title: "Let's discuss an opportunity",
      subtitle: 'Immediately available for a full-time role in Greater Paris or hybrid/remote.',
      rights: 'All rights reserved.',
    },
    notFound: {
      title: 'Page not found',
      desc: 'The page you are looking for does not exist or has been moved.',
      cta: 'Back to home',
    },
  },
} as const;
