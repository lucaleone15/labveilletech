# labveilletech Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un blog Hugo de veille (5 articles + À propos), au design de la maquette v3, prêt à être poussé par Luca sur `lucaleone15/labveilletech`.

**Architecture:** Site Hugo à la racine de `~/Desktop/PROG/S5/LabVeilTec`, thème Bear Blog en sous-module laissé intact, style et gabarits surchargés dans `layouts/` et `static/`. Publication par GitHub Actions sur `gh-pages`.

**Tech Stack:** Hugo 0.172.2, janraasch/hugo-bearblog (sous-module), CSS pur, Plus Jakarta Sans (Google Fonts), GitHub Actions (peaceiris).

**Spec:** `docs/superpowers/specs/2026-12-14-labveilletech-design.md`

## Global Constraints
- baseURL `https://lucaleone15.github.io/labveilletech/` ; tous les liens internes et assets via `relURL`/`absURL` (sous-chemin `/labveilletech/`).
- Couleurs : fond `#FFFFFF`, texte `#0A0A0C`, gris `#6b6b75`, lignes `rgba(0,0,0,.1)`, accent `#C50E36` uniquement. Police unique Plus Jakarta Sans.
- Français, première personne, phrases courtes, aucune liste à puces dans `content/posts/`. Aucune phrase non sourcée.
- Signaux : 250 à 400 mots. Front matter : title, date (2026-12-14), categories (une seule), tags, source_url, summary.
- Tags uniquement parmi : AI UX design, human-centered AI, design génératif, agents IA, prototypage IA, Figma AI, explicabilité, accessibilité, automatisation, AI product management, centré sur l'humain, besoins utilisateurs, recherche utilisateur, empathie, design thinking.
- Aucune action sur GitHub (pas de push, pas de création). Commits locaux seulement.
- Commits sans aucune ligne `Co-Authored-By` ni mention de Claude (demande de Luca).

## Review Focus
1. Site servi sous `/labveilletech/` : CSS, menu et liens d'articles doivent marcher avec ce préfixe (tester `hugo server --baseURL http://localhost:1313/labveilletech/`).
2. Écran 375 px : menu sur une ligne, titres longs sans débordement horizontal.
3. Pages `/categories/` et `/tags/` générées et stylées (pas de page brute du thème).
4. Liens externes morts ou redirigés vers une autre page que celle citée.
5. Faits chiffrés/dates des signaux identiques à la source au mot près (120, 604, 16 janvier 2026…).

---

### Task 1: Squelette Hugo, thème, config, workflow

**Files:**
- Create: `hugo.toml`, `.github/workflows/gh-pages.yml`, `README.md`, `.gitignore` (`public/`, `resources/`, `.hugo_build.lock`)
- Submodule: `themes/hugo-bearblog`

- [ ] `hugo new site . --force --format toml` dans LabVeilTec ; `git init -b main` ; `git submodule add https://github.com/janraasch/hugo-bearblog.git themes/hugo-bearblog`.
- [ ] `hugo.toml` : baseURL ci-dessus, `languageCode = "fr-ch"`, `defaultContentLanguage = "fr"`, title « Lab veille tech », theme, `[taxonomies] category = "categories"; tag = "tags"`, menu main : Accueil (`/`), Articles (`/posts/`), À propos (`/about/`).
- [ ] Workflow exact du cours, `hugo-version: '0.172.2'`, `if: github.ref == 'refs/heads/main'` sur l'étape deploy.
- [ ] README 5 lignes (quoi, URL, comment lancer `hugo server`, thème sous-module `git clone --recursive`, publication auto).
- [ ] Vérifier : `hugo --minify` → exit 0. Commit « chore: squelette Hugo + Bear Blog + workflow ».

### Task 2: Couche design (maquette v3 → gabarits)

**Files:**
- Create: `static/css/lab.css` (repris de `docs/maquette/style.css`), `layouts/partials/custom_head.html` (police + css), `layouts/index.html`, `layouts/_default/list.html`, `layouts/_default/single.html`, `layouts/_default/terms.html`, `layouts/partials/header.html`, `layouts/partials/footer.html`
- Consumes: front matter `source_url`, `summary`, `categories`, `tags`.

- [ ] Vérifier dans le thème quels partials existent (`themes/hugo-bearblog/layouts`) et surcharger seulement ceux-là ; pas de modification dans `themes/`.
- [ ] Accueil = maquette `index.html` : phrase d'intro, liste numérotée (ordre par date puis poids `weight`), catégorie à droite.
- [ ] Article = maquette `article.html` : catégorie, titre + point rouge, summary, lien `source_url` (si présent), contenu, tags liés à `/tags/…`.
- [ ] Contenu de test temporaire (1 article) pour vérifier ; supprimé à la fin de la tâche.
- [ ] Vérifier Review Focus 1–3 dans le navigateur (desktop + 375 px). `hugo --minify` exit 0. Commit « feat: design maquette v3 ».

### Task 3: Lecture des sources (aucun fichier publié)

- [ ] Lire le FigJam `KsLdGZI7XXJQUrivwLr9Qc` (Ikigai, domaine, classement, à propos) et noter les phrases à reprendre.
- [ ] Lire le cours (slides) pour : 4 types de dette, références Jaillot/Fowler, définition système d'écoute, émetteur/canal.
- [ ] Ouvrir les 3 articles NN/g (synthetic-users, state-of-ux-2026, liquid-glass) ; relever faits, chiffres, dates exacts.
- [ ] Tester toutes les URLs de l'article 0 (brief) ; noter mortes/redirigées. Notes de travail dans le scratchpad, pas dans le dépôt.

### Task 4: Page À propos

**Files:** Create `content/about.md`
- [ ] Sections : Mon domaine, Mon Ikigai, Classement (catégories, tags, 4 critères, ordre 1 synthétiques 2 State of UX 3 Liquid Glass 4 EAA, « première version, à confirmer avec le prof »), À propos de moi, Comment ce site est fait (Hugo 0.172.2, Bear Blog, GitHub Actions → gh-pages), Pourquoi Hugo (frugalité, longévité), Dette technique (Hugo, thème + surcharges, version figée, GitHub Pages, GitHub Actions : une phrase chacun avec son type parmi involontaire / négligence volontaire / assumée / inévitable ; refs Jaillot, Fowler), lien « Voir mon FigJam » → `https://www.figma.com/board/KsLdGZI7XXJQUrivwLr9Qc/Ikigai`.
- [ ] Ici les listes sont permises (ce n'est pas un article). Build + commit.

### Task 5: Articles 0 et 1

**Files:** Create `content/posts/00-mon-systeme-de-veille.md` (Communication), `content/posts/01-apprendre-avec-les-llm.md` (Expertise)
- [ ] Article 0 : système d'écoute (émetteur vs canal), sources (uniquement liens vérifiés en Task 3), routine capter/trier/noter/réviser, bulle de filtrage. Prose, pas de puces.
- [ ] Article 1 : réflexion générale, sans anecdote ; lien vers l'article synthétiques pour la limite « lisse la diversité ».
- [ ] Build + commit.

### Task 6: Trois articles de signaux

**Files:** Create `content/posts/02-utilisateurs-synthetiques.md` (Expertise), `03-state-of-ux-2026.md` (Management), `04-apple-liquid-glass.md` (Technique)
- [ ] Structure : le fait, la source, pourquoi ça compte, ce que ça permet d'affirmer, ce que ça ne permet pas. 250–400 mots (vérifier avec `wc -w` sur le corps).
- [ ] Liquid Glass : ne reprendre que ce que la page NN/g dit ; si l'URL ne marche pas, s'arrêter et demander à Luca.
- [ ] Build + commit.

### Task 7: Vérification finale

- [ ] `hugo --minify` exit 0, aucun WARN.
- [ ] `grep -nE '^\s*[-*] ' content/posts/*.md` → vide.
- [ ] Tous les liens externes du site : `curl -sIL` → 200.
- [ ] Relecture : chaque fait relié à sa source. Commit final.
- [ ] Message à Luca en 3 lignes : pousser (`git remote add origin …`, `git push -u origin main`), activer Pages sur `gh-pages` (Settings → Pages).
