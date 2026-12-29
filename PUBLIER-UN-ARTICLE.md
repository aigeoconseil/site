# Publier un article depuis la V4

Les articles ne se placent plus à deux endroits de l'accueil. Voici les cinq gestes.

1. Copier le dossier d'un article récent, par exemple `blog/ia-confond-entreprises-meme-nom/`, puis changer le texte, le titre, la description, l'adresse canonique et les données structurées. Garder `<meta name="robots" content="index,follow">`.
2. Ajouter `vignette.webp` dans le dossier (720 px de large, format 16/9, moins de 40 Ko).
3. Dans `blog/index.html` (page « Ressources », l'adresse reste `/blog/`), copier la première ligne `readRow` de la section `#guides` et la placer en tête : lien, `data-category`, vignette, catégorie et date, titre, résumé. Un cas analysé par AIGEO (relevé réel d'une réponse d'IA) va dans la section `#analyses` à la place, sous forme de carte `feature`.
4. Dans `index.html`, section `#blog`, placer la carte `carteArticle` en tête de `cartesArticles` avec `vignette.webp` (pas `cover.png`, trop lourd), garder six cartes, et ajouter le lien dans « Tous les articles ».
5. Ajouter l'adresse dans `sitemap.xml` et la ligne dans `llms.txt`.

Un article écrit avec l'ancien gabarit s'affiche encore correctement, mais il n'apparaît dans les listes qu'après les étapes 3 et 4.

Le fil d'Ariane de l'article dit « Ressources ». Le test gratuit s'ouvre avec `/#test-gratuit`, dans le même onglet et jamais avec l'adresse directe de l'application, l'exemple d'audit avec `/#audit`. Un seul des deux par article suffit.
