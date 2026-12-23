# Portfolio — Jérémy Soler

Portfolio personnel et blog technique construits avec **Astro 5** et **Tailwind CSS v4**.

## Commandes

```bash
npm install
npm run dev      # Serveur de développement local
npm run build    # Build statique dans ./dist
npm run preview  # Prévisualisation du build
```

## Personnalisation rapide

- **Données du portfolio** (projets, parcours, stack, liens) : `src/data/portfolio.ts`
- **Traductions FR / EN** : `src/i18n/translations.ts`
- **CV PDF** : déposer `cv-jeremy-soler.pdf` dans `public/` et mettre `cvHref: '/cv-jeremy-soler.pdf'` dans `src/data/portfolio.ts`
- **Articles de blog** : ajouter des fichiers `.md` dans `src/content/blog/`
