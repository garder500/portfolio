export const PROFILE = {
  name: 'Jérémy Soler',
  handle: '@garder500',
  email: 'contact@jeremysoler.com',
  location: 'Ivry-sur-Seine, Île-de-France',
  // Remplacer par '/cv-jeremy-soler.pdf' une fois le PDF déposé dans public/
  cvHref: 'mailto:contact@jeremysoler.com?subject=Demande%20de%20CV%20-%20J%C3%A9r%C3%A9my%20Soler',
  socials: {
    github: 'https://github.com/garder500',
    linkedin: 'https://www.linkedin.com/in/jeremy-soler/',
    x: 'https://x.com/garder500',
  },
} as const;

export const FEATURED_PROJECT = {
  title: 'Bot Creator',
  meta: 'Web · iOS · Android · Steam',
  image: '/images/projects/bot-creator.png',
  url: 'https://bot-creator.fr',
  studioUrl: 'https://studio.bot-creator.fr',
  tags: ['Discord Bots', 'No-Code & BDJS', 'AI Copilot', 'Docker / Cloud', 'Multi-plateforme'],
  description: {
    fr: "Plateforme multi-plateforme pour créer, personnaliser et héberger des bots Discord : éditeur visuel par blocs, scripting BDFD & JavaScript (BDJS), copilote IA intégré et hébergement local, Docker ou Cloud 24/7.",
    en: 'Multi-platform suite to build, customize, and host Discord bots: visual no-code block editor, BDFD & JavaScript (BDJS) scripting, built-in AI copilot, and local, Docker, or 24/7 Cloud hosting.',
  },
} as const;

export const PROJECTS = [
  {
    id: 'safestore',
    title: 'SafeStore',
    image: '/images/projects/safestore.png',
    link: 'https://github.com/garder500/safestore',
    tags: ['Golang', 'Self-hosted', 'Backend'],
    description: {
      fr: 'Alternative à Firebase self-hosted sur votre propre serveur, écrite en Golang.',
      en: 'Self-hosted Firebase alternative running on your own server, written in Golang.',
    },
  },
  {
    id: 'sqliberty',
    title: 'SQLiberty',
    image: '/images/projects/sqliberty.png',
    link: 'https://github.com/garder500/SQLiberty',
    tags: ['PHP', 'MySQL', 'ORM'],
    description: {
      fr: 'ORM léger et expressif pour bases de données MySQL, écrit en PHP.',
      en: 'Lightweight and expressive ORM for MySQL databases, written in PHP.',
    },
  },
  {
    id: 'portfolio',
    title: 'Portfolio & Blog',
    image: null,
    link: 'https://github.com/garder500/portfolio',
    tags: ['Astro', 'Tailwind', 'TypeScript'],
    description: {
      fr: "Vitrine technique et blog d'ingénierie : articles, retours d'expérience et défis de code.",
      en: 'Engineering showcase and technical blog: articles, case studies, and coding challenges.',
    },
  },
] as const;

export const EXPERIENCE = [
  {
    role: {
      fr: 'Développeur Fullstack · Everbloo',
      en: 'Fullstack Developer · Everbloo',
    },
    period: {
      fr: "Jusqu'à nov. 2026",
      en: 'Until Nov. 2026',
    },
    bullets: {
      fr: [
        'Conception et développement de fonctionnalités web fullstack en environnement produit.',
        "Contrat terminé fin novembre 2026 — disponible immédiatement pour un nouveau poste en CDI.",
      ],
      en: [
        'Designed and shipped fullstack web features in a product-driven environment.',
        'Contract ended late November 2026 — immediately available for a full-time role.',
      ],
    },
  },
  {
    role: {
      fr: 'Créateur & Développeur Fullstack · Bot Creator & Open Source',
      en: 'Creator & Fullstack Developer · Bot Creator & Open Source',
    },
    period: {
      fr: 'En continu',
      en: 'Ongoing',
    },
    bullets: {
      fr: [
        "Création et développement de Bot Creator (bot-creator.fr) : plateforme de création et d'hébergement de bots Discord (Web, iOS, Android, Steam, Docker).",
        "Création d'outils backend et open source en Golang, Rust et PHP (SafeStore, SQLiberty).",
      ],
      en: [
        'Founded and built Bot Creator (bot-creator.fr): multi-platform Discord bot builder & hosting suite (Web, iOS, Android, Steam, Docker).',
        'Built open-source backend tools in Golang, Rust, and PHP (SafeStore, SQLiberty).',
      ],
    },
  },
] as const;

export const STACK_GROUPS = [
  {
    title: { fr: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    items: 'React, Vue, TypeScript / JS, HTML/CSS, Dart',
  },
  {
    title: { fr: 'Backend & Systèmes', en: 'Backend & Systems' },
    items: 'Golang, Node.js, Rust, PHP',
  },
  {
    title: { fr: 'Data & Infra', en: 'Data & Infra' },
    items: 'SQL / MySQL, Redis, ElasticSearch, MongoDB, Docker, AWS',
  },
] as const;
