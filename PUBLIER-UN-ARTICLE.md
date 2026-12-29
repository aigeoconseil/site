# Publier un article depuis la V4

Les articles ne se placent plus à deux endroits de l'accueil. Voici les cinq gestes.

1. Copier le dossier d'un article récent, par exemple `blog/ia-confond-entreprises-meme-nom/`, puis changer le texte, le titre, la description, l'adresse canonique et les données structurées. Garder `<meta name="robots" content="index,follow">`.
2. Ajouter `vignette.webp` dans le dossier (720 px de large, format 16/9, moins de 40 Ko).
3. Dans `blog/index.html`, copier la première ligne `readRow` et la placer en tête : lien, `data-category`, vignette, catégorie et date, titre, résumé.
4. Dans `index.html`, section `#blog`, placer la carte `carteArticle` en tête de `cartesArticles`, garder six cartes, et ajouter le lien dans « Tous les articles ».
5. Ajouter l'adresse dans `sitemap.xml` et la ligne dans `llms.txt`.

Un article écrit avec l'ancien gabarit s'affiche encore correctement, mais il n'apparaît dans les listes qu'après les étapes 3 et 4.

Le test gratuit s'ouvre avec `/#test-gratuit`, l'exemple d'audit avec `/#audit`. Un seul des deux par article suffit.
