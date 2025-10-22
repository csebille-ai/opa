# Sitemap et architecture du site — OPA

But : définir les routes, pages et modèles de contenu pour le site.

## Pages principales

- /                       -> Accueil (landing) — hero, pitch, CTA vers tirages et blog
- /a-propos/              -> À propos (présentation, bio)
- /services/              -> Présentation des services (tirages, consultations)
  - /services/tirage/     -> Page listant les types de tirages
  - /services/tirage/:slug -> Page détail d'un tirage (template)
- /tarot/                 -> Widget/outil interactif de tirage en ligne (island component)
- /blog/                  -> Page listing des articles
  - /blog/:slug/          -> Article (Markdown/MDX)
- /contact/               -> Formulaire de contact (Formspree ou backend)
- /faq/                   -> FAQ
- /mentions-legales/      -> Mentions légales
- /politique-confidentialite/ -> Politique de confidentialité

## API / Endpoints (si besoin)
- /api/contact (POST)     -> endpoint pour soumettre des messages (si serveur ou serverless)
- /api/tirage (POST)      -> endpoint pour stocker ou générer tirage côté serveur (optionnel)

## Structure des contenus (propositions)

- Contenu pages statiques : `src/pages/*.astro` ou `src/content/pages/*.md` (frontmatter)
- Articles : `src/content/articles/YYYY-MM-DD-slug.md`
  - frontmatter recommandé :
    - title: string
    - date: YYYY-MM-DD
    - draft: boolean
    - tags: [string]
    - description: string

- Tirages (catalogue) : `src/content/tirages/*.md`
  - frontmatter :
    - title, slug, duration, difficulty, description, sampleImage

## Fichiers à générer automatiquement
- `sitemap.xml` à générer à build time (script ou plugin)
- `robots.txt` statique

## Conventions d'URL
- Trailing slash pour pages (`/blog/mon-article/`) pour cohérence
- Lowercase, hyphens for spaces

## SEO & meta
- Chaque page doit exposer meta title, meta description, og:image
- Ajouter JSON-LD sur pages articles et organisation

## Remarques déploiement (o2switch)
- Build statique : `npm run build` -> `dist/` à uploader
- Forms : utiliser Formspree / Netlify Forms / ou envoyer via un backend PHP sur o2switch

## Prochaine étape recommandée
- Créer les templates : `src/layouts/Base.astro`, `src/components/Header.astro`, `Footer.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/blog/index.astro`, `src/pages/blog/[slug].astro`.
- Définir schémas frontmatter + créer un exemple d'article.


