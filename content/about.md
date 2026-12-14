---
title: "À propos"
description: "Mon domaine de veille, mon Ikigai, mon classement et comment ce site est fait."
---

## À propos de moi

Je m'appelle Luca Leone. Ce site est mon lab de veille pour le cours M53.

J'aime la technologie quand elle répond à un vrai besoin. J'aime aussi le sport, l'automobile et la Formule 1, pour la stratégie, les données et la technique. Je fais de la photo et du code. Plus tard, je me vois product owner ou product manager, proche des utilisateurs. Plutôt du côté management et communication que purement technique.

## Mon domaine

**L'IA au service de l'humain : comprendre les besoins pour concevoir (UX/UI).**

Je l'ai choisi pour trois raisons. L'IA évolue très vite, mais elle n'est utile que si on comprend d'abord les gens et leurs besoins. Les métiers que je vise, l'UX/UI, le product management et le consulting digital, sont directement touchés. Et c'est ce que je veux faire : créer des solutions digitales qui répondent à de vrais besoins humains.

## Mon Ikigai

Au centre de mon Ikigai, il y a une phrase : **créer des solutions innovantes centrées sur l'humain**. Trois verbes la résument : comprendre, imaginer, concevoir.

**Ce que j'aime.** Le sport et la compétition, la Formule 1, l'automobile et le karting. La photo. La technologie, l'IA quand elle améliore le workflow, coder. Et apprendre, progresser.

**Ce en quoi je suis bon.** Trouver des idées et ne pas rester à la première. Tester de nouvelles choses. Travailler à plusieurs et diriger un projet. Comprendre les gens. Prendre du recul avant de décider et garder la cohérence d'un projet.

**Ce dont le monde a besoin.** Des gens qui guident face au changement. Une IA maîtrisée, parce que c'est un bon outil seulement si on sait s'en servir. Quelqu'un pour trier l'information. Des solutions qui partent de problèmes réels et qui correspondent aux gens.

**Ce pour quoi on peut me payer.** Le développement web et d'applications, l'UX/UI, le consulting en stratégie digitale, le rôle de product owner ou product manager. Le travail en agence, le travail en équipe, et le digital dans le sport.

J'ai tout le détail sur mon tableau FigJam : **[Voir mon FigJam](https://www.figma.com/board/KsLdGZI7XXJQUrivwLr9Qc/Ikigai)**.

## Mes taxonomies

Je classe mes articles de deux façons.

Les **catégories** sont mes quatre sous-domaines. Elles sont exclusives : un article va dans une seule catégorie. Ça m'oblige à décider ce qu'un signal touche en premier.

- **Technique** : outils IA de design, prototypage IA, agents IA, automatisation.
- **Expertise** : UX des IA, comprendre les besoins, confiance, accessibilité.
- **Management** : product management, gestion de projet, stratégie digitale, cadre légal (AI Act, protection des données).
- **Communication** : vulgarisation, formation, écoute et empathie, contenu génératif.

Les **tags** sont des mots-clés ouverts. Un article peut en avoir plusieurs. Ils me servent à retrouver un thème qui traverse les catégories : AI UX design, human-centered AI, design génératif, agents IA, prototypage IA, Figma AI, explicabilité, accessibilité, automatisation, AI product management, centré sur l'humain, besoins utilisateurs, recherche utilisateur, empathie, design thinking.

Toutes les [catégories]({{< relref "/categories" >}}) et tous les [tags]({{< relref "/tags" >}}) ont leur page.

## Mon classement des signaux

*Première version, à confirmer avec le prof.*

Je note chaque signal selon quatre critères. **Source fiable** : qui le dit, avec quelles preuves ? **Lien avec mon domaine** : est-ce que ça touche la compréhension des besoins pour concevoir ? **Nouveauté** : publié en 2025 ou 2026. **Utile pour concevoir** : est-ce que ça change ma façon de travailler ?

Mon ordre actuel :

1. **Utilisateurs synthétiques** : lien direct avec mon domaine.
2. **State of UX 2026** : une vue d'ensemble du métier.
3. **Apple Liquid Glass** : de l'utilisabilité, avec un avis d'experts.
4. **European Accessibility Act** : utile, mais plus juridique. Je ne lui ai pas encore consacré d'article.

## Comment j'ai fait ce site

Le site est généré avec [Hugo](https://gohugo.io/). J'écris mes articles en Markdown, Hugo les compile en pages HTML. Le code est sur GitHub. À chaque push sur la branche `main`, une GitHub Action construit le site avec `hugo --minify` et publie le résultat sur la branche `gh-pages`. GitHub Pages le sert ensuite.

Le thème est [Bear Blog](https://github.com/janraasch/hugo-bearblog/), installé en sous-module Git. Je l'ai choisi avec les critères du cours. Communauté : plus de 1 500 étoiles sur GitHub. Dépendances : aucune. Quantité de code : très peu, le thème ne charge ni JavaScript ni feuille de style externe. Derniers commits : novembre 2026. Design : volontairement neutre, ce qui me laisse l'habiller.

Par-dessus, j'ai ajouté une feuille de style et quelques gabarits à moi, sans toucher au thème. Ils reprennent l'esprit de mon portfolio : fond blanc, une seule police (Plus Jakarta Sans), un seul accent rouge. Un design minimaliste, centré sur la lecture, me semble cohérent avec un domaine qui parle de comprendre les gens avant de décorer l'interface.

## Pourquoi Hugo

Un site statique, une fois généré, n'est que du HTML, du CSS et un peu de JavaScript. Il n'y a ni serveur applicatif ni base de données. C'est **frugal** : peu de ressources, moins de choses qui peuvent casser ou être attaquées. Et c'est **durable** : ces fichiers resteront lisibles dans vingt ans, même si Hugo disparaît.

## La dette technique de ce site

Le cours définit la dette technique comme l'accumulation des risques pris tout au long d'un projet. Elle est inévitable. Le but est de faire ses choix en connaissance de cause. J'utilise la classification de Bastien Jaillot en quatre types : involontaire, négligence volontaire, assumée, inévitable.

- **Hugo** : dette *inévitable*. C'est un bon choix aujourd'hui, mais rien ne garantit que ce soit encore le meilleur dans quelques années.
- **Le thème en sous-module et mes gabarits** : dette *assumée*. J'ai remplacé une partie des gabarits de Bear Blog. Si le thème change, je devrai les adapter.
- **Les versions figées** : dette *assumée*. Le pipeline utilise Hugo 0.172.2 et des actions GitHub en version fixe. Le site restera stable, mais je devrai les mettre à jour à la main.
- **L'hébergement sur GitHub Pages** : dette *inévitable*. Mon site dépend d'une plateforme dont je ne contrôle ni les conditions ni l'avenir.
- **Le pipeline GitHub Actions** : dette *assumée*. Il automatise la publication, mais il dépend aussi de GitHub et d'actions maintenues par d'autres.

Je n'ai pas identifié de négligence volontaire. Quant à la dette involontaire, par définition, je ne la vois pas encore.

Pour aller plus loin : Bastien Jaillot, [*La dette technique*](https://bastien.jaillot.fr/dette-technique-le-livre/) (Le train de 13h37, 2015), et Martin Fowler, [« Technical Debt Quadrant »](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html).
