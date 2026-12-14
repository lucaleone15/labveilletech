---
title: "À propos"
description: "Mon domaine de veille, mon Ikigai, mon classement et comment ce site est fait."
ShowToc: true
TocOpen: true
ShowBreadCrumbs: false
hideMeta: true
---

Je m'appelle Luca Leone. Ce site est mon lab de veille pour le cours M53.
{.lead}

## Moi

J'aime la technologie quand elle répond à un vrai besoin. J'aime aussi le sport, l'automobile et la Formule 1, pour la stratégie, les données et la technique. Je fais de la photo et du code.

Plus tard, je me vois **product owner ou product manager, proche des utilisateurs**. Plutôt du côté management et communication que purement technique.

## Mon domaine

L'IA au service de l'humain : comprendre les besoins pour concevoir (UX/UI).
{.callout}

Je l'ai choisi pour trois raisons.

1. **Mon intérêt.** L'IA évolue très vite, mais elle n'est utile que si on comprend d'abord les gens et leurs besoins.
2. **Mon futur métier.** L'UX/UI, le product management et le consulting digital sont directement touchés.
3. **Mon Ikigai.** Je veux créer des solutions digitales qui répondent à de vrais besoins humains.

## Mon Ikigai

{{< ikigai >}}

Le schéma reprend les mots-clés de mon tableau FigJam, où j'ai tout le détail : **[Voir mon FigJam ↗](https://www.figma.com/board/KsLdGZI7XXJQUrivwLr9Qc/Ikigai)**

## Mes taxonomies

Je classe mes articles de deux façons.

**Les catégories** sont mes quatre sous-domaines. Elles sont exclusives : un article va dans une seule catégorie. Ça m'oblige à décider ce qu'un signal touche en premier.

{{< domaines >}}

**Les tags** sont des mots-clés ouverts. Un article peut en avoir plusieurs. Ils me servent à retrouver un thème qui traverse les catégories.

AI UX design · human-centered AI · design génératif · agents IA · prototypage IA · Figma AI · explicabilité · accessibilité · automatisation · AI product management · centré sur l'humain · besoins utilisateurs · recherche utilisateur · empathie · design thinking
{.keywords}

Voir toutes les [catégories]({{< relref "/categories" >}}) et tous les [tags]({{< relref "/tags" >}}).

## Mon classement

*Première version, à confirmer avec le prof.*

Je note chaque signal selon quatre critères.

| Critère | La question que je me pose |
|---|---|
| Source fiable | Qui le dit, avec quelles preuves ? |
| Lien avec mon domaine | Est-ce que ça touche la compréhension des besoins pour concevoir ? |
| Nouveauté | Est-ce publié en 2025 ou 2026 ? |
| Utile pour concevoir | Est-ce que ça change ma façon de travailler ? |

Mon ordre actuel :

| # | Signal | Pourquoi ce rang |
|---|---|---|
| 1 | [Utilisateurs synthétiques]({{< relref "02-utilisateurs-synthetiques.md" >}}) | Lien direct avec mon domaine. |
| 2 | [State of UX 2026]({{< relref "03-state-of-ux-2026.md" >}}) | Une vue d'ensemble du métier. |
| 3 | [Apple Liquid Glass]({{< relref "04-apple-liquid-glass.md" >}}) | De l'utilisabilité, avec un avis d'experts. |
| 4 | European Accessibility Act | Utile, mais plus juridique. Pas encore d'article. |

## Comment j'ai fait ce site

J'écris mes articles en Markdown. [Hugo](https://gohugo.io/) les transforme en pages HTML. Le code est sur GitHub. À chaque push sur `main`, une GitHub Action construit le site avec `hugo --minify` et publie le résultat sur la branche `gh-pages`. GitHub Pages le sert ensuite.

Le thème est [PaperMod](https://github.com/adityatelange/hugo-PaperMod/), copié directement dans le dossier `themes/` du site, sans sous-module Git. Je l'ai choisi avec les critères du cours.

| Critère | PaperMod |
|---|---|
| Communauté | Plus de 14 000 étoiles sur GitHub. |
| Dépendances | Aucune : tout passe par Hugo. |
| Quantité de code | Léger : un peu de JavaScript, surtout pour la recherche. |
| Derniers commits | Décembre 2026. |
| Fonctions | Recherche, catégories, tags, sommaire, temps de lecture, fil d'Ariane. |

J'avais d'abord pris Bear Blog, plus minimal. Mais pour un blog de veille, retrouver un article compte. PaperMod offre la recherche et le classement sans que j'aie à les coder.

Par-dessus, j'ai ajouté une feuille de style à moi, sans toucher au thème. Elle reprend l'esprit de mon portfolio : fond blanc, une seule police (Plus Jakarta Sans), un seul accent rouge. Un design minimaliste, centré sur la lecture, me semble cohérent avec un domaine qui parle de comprendre les gens avant de décorer l'interface.

## Pourquoi Hugo

Un site statique, une fois généré, n'est que du HTML, du CSS et un peu de JavaScript. Il n'y a ni serveur applicatif ni base de données.

C'est **frugal** : peu de ressources, moins de choses qui peuvent casser ou être attaquées. Et c'est **durable** : ces fichiers resteront lisibles dans vingt ans, même si Hugo disparaît.

## Ma dette technique

Le cours définit la dette technique comme l'accumulation des risques pris tout au long d'un projet. Elle est inévitable. Le but est de faire ses choix en connaissance de cause. J'utilise la classification de Bastien Jaillot en quatre types : involontaire, négligence volontaire, assumée, inévitable.

| Choix | Type | Pourquoi |
|---|---|---|
| Hugo | Inévitable | Un bon choix aujourd'hui, mais rien ne garantit que ce soit encore le meilleur dans quelques années. |
| Thème copié et ma feuille de style | Assumée | Le thème est copié dans le dépôt, pas en sous-module : le site ne dépend plus du dépôt de PaperMod pour se construire, mais il ne reçoit plus ses mises à jour. Et mon CSS s'appuie sur ses classes : si je le mets à jour, je devrai vérifier l'affichage. |
| Versions figées | Assumée | Hugo 0.172.2 et des actions GitHub en version fixe. Le site reste stable, mais je devrai les mettre à jour à la main. |
| JavaScript de la recherche | Assumée | La page Recherche a besoin de JavaScript et d'un index des articles. Sans JavaScript, elle ne marche pas, mais les catégories et les tags restent là pour trier. |
| Hébergement GitHub Pages | Inévitable | Mon site dépend d'une plateforme dont je ne contrôle ni les conditions ni l'avenir. |
| Pipeline GitHub Actions | Assumée | Il automatise la publication, mais il dépend de GitHub et d'actions maintenues par d'autres. |

Je n'ai pas identifié de négligence volontaire. Quant à la dette involontaire, par définition, je ne la vois pas encore.

Pour aller plus loin : Bastien Jaillot, [*La dette technique*](https://bastien.jaillot.fr/dette-technique-le-livre/) (Le train de 13h37, 2015), et Martin Fowler, [« Technical Debt Quadrant »](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html).
