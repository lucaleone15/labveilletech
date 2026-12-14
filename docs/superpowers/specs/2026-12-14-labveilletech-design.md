# Design : blog de veille `labveilletech` (M53, HEIG-VD)

Date : 2026-12-14. Statut : validé par Luca le 2026-12-14.

## Intention
Livrable du cours M53 (veille tech). Un blog Hugo publié sur GitHub Pages, qui montre mon domaine, mon système d'écoute, des sources citées, une analyse personnelle et des conclusions qui ne surinterprètent pas les signaux. Il doit aussi me ressembler : même ADN visuel que luca-leone.ch.

## Objectifs / non-objectifs / anti-objectifs
- Objectifs : DoD du cours (site en ligne, pipeline qui marche), contenu fidèle aux sources, design minimaliste à mon image.
- Non-objectifs : mode sombre, images d'illustration, recherche, commentaires.
- Anti-objectifs : une phrase inventée, un ton « IA », des listes à puces dans les articles, un lien mort.

## Approches considérées (thème)
1. Thème « designé » (PaperMod, Blowfish, Terminal, Gallery, Massively…) : rejetés par Luca (pas à son image) ; il faudrait écraser leur style.
2. **Retenu : Bear Blog (janraasch/hugo-bearblog) + couche CSS et gabarits à moi.** ★1 500, aucune dépendance, dernier commit nov. 2026, Hugo ≥ 0.110.
3. Thème maison from scratch : trop de code, contre le critère « peu de code ».

## Décisions prises par Luca
- Dossier local `~/Desktop/PROG/S5/LabVeilTec` = racine du site Hugo et du dépôt git.
- Compte GitHub `lucaleone15`, dépôt `labveilletech` (déjà créé, vide). baseURL `https://lucaleone15.github.io/labveilletech/`. **Luca pousse lui-même** ; je ne touche pas à GitHub.
- Hugo **0.172.2** dans le workflow (même version qu'en local). Dette assumée à nommer.
- Design = maquette v3 validée (`docs/maquette/`) : fond blanc, texte `#0A0A0C`, gris `#6b6b75`, accent unique rouge `#C50E36` (point final, survol). Police unique **Plus Jakarta Sans**. Accueil : nom + menu texte, une grande phrase « Ma veille sur **l'IA** au service de **l'humain**. », liste d'articles numérotée avec catégorie à droite. Article : catégorie, titre, accroche, lien source souligné rouge, colonne étroite, tags en bas. Marge basse généreuse. Responsive.
  - Écart assumé avec le brief (« fond sombre ») : choix de Luca.
- Catégories : article 0 → Communication ; article 1 → Expertise ; signaux : utilisateurs synthétiques → Expertise, State of UX 2026 → Management, Liquid Glass → Technique.
- Article 1 écrit de façon générale, sans anecdote.
- **3 signaux** (pas l'EAA ; il reste cité dans le classement).

## Ce qui sera construit
- `hugo new site` dans `LabVeilTec`, `git init`, thème en sous-module `themes/hugo-bearblog`.
- `hugo.toml` : taxonomies `categories` et `tags`, menu Accueil / Articles / À propos, langue fr.
- Surcharges dans le dépôt (le thème reste intact) : CSS et `layouts/` pour l'accueil, les listes et la page article (champs `source_url`, `summary`).
- Contenu : 5 articles (0 système de veille, 1 LLM, 3 signaux) avec front matter title, date, categories, tags, source_url, summary ; page À propos (Ikigai, domaine, taxonomies et classement, à propos de moi, comment le site est fait, justification Hugo, dette technique classée selon les 4 types du cours avec Jaillot et Fowler, lien « Voir mon FigJam »).
- `.github/workflows/gh-pages.yml` selon le cours (ubuntu-22.04, checkout@v4 submodules + fetch-depth 0, actions-hugo@v3 0.172.2, `hugo --minify`, actions-gh-pages@v3 sur main uniquement).
- `README.md` de 5 lignes.

## Règles de contenu
Français, première personne, phrases courtes, pas de listes à puces dans les articles. Signaux : 250-400 mots (fait, source, pourquoi ça compte, ce qu'on peut affirmer, ce qu'on ne peut pas). Chaque fait vient d'une source rouverte avant d'écrire ; le contenu personnel vient du FigJam et du brief. Liens non vérifiés du brief testés ; ceux qui ne marchent pas sont retirés.

## Vérification
`hugo --minify` sans erreur, tous les liens testés, relecture « aucune phrase inventée ».

## Laissé au builder
Noms exacts des gabarits, détail du CSS, titres définitifs des articles (fidèles aux sources). Date des articles = jour de rédaction.
