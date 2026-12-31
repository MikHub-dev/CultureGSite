# CultureGSite

Site de culture générale : 9 vignettes thématiques (santé, géopolitique, économie, physique, informatique, mathématiques, études, philosophie et sagesse, langue française). Chaque vignette ouvre une page de thème qui liste et résume les documents, pages web et vidéos associés, avec le statut de lecture de chaque source.

## Fichiers

- `index.html` : le site complet (HTML, CSS et JavaScript dans un seul fichier, sans dépendance à installer). La navigation entre thèmes et fiches repose sur le fragment d'URL (`#sante`, `#etudes-salaires`, etc.). La zone de recherche couvre aussi les pages HTML liées depuis les fiches (`fiches-ses/`, `fiches-informatique/`, `fiches-geopolitique/`, quiz compris) : elles sont lues à la première recherche, et chaque résultat ouvre la page à la bonne fiche. Cette partie demande que le site soit servi en HTTP (GitHub Pages) ; en ouvrant `index.html` directement depuis le disque, seules les fiches de `index.html` sont cherchées.
- `fiches-ses/` : sept cours interactifs pour lycéens (fiches et quiz) sur les SES, la finance personnelle, l'entreprise, les marchés et la lecture des comptes d'une entreprise (`analyse-financiere.html`, avec un calculateur de ratios), avec une page d'accueil `accueil-ses.html`. Pages autonomes (HTML, CSS et JavaScript dans chaque fichier), ouvertes depuis le thème « Économie et finance ».
- `fiches-informatique/` : cours interactif pour lycéens (9 fiches et 25 questions de quiz) sur les satellites quantiques, `satellites-quantiques.html`. Page autonome (HTML, CSS et JavaScript dans le fichier), ouverte depuis le thème « Informatique et technologies », sur le même modèle que `fiches-ses/`.
- `fiches-geopolitique/` : fiches vidéo en frise, ouvertes depuis le thème « Politique et Géopolitique » (ancre `#geopolitique`). Pour chaque vidéo : une page parcours (`<sujet>.html`), une planche animée par étape (`<sujet>-NN-*.html`, flèches du clavier pour passer de l'une à l'autre), une fiche explicative (`<sujet>-fiche.html`), une feuille de style commune `frise.css` et les SVG dans `images/<sujet>/`. Sept sujets : `aron-europe-*` (Aron, 1973), `aron-politique-*` (Aron, 1975), `aron-histoire-*` (cours d'Aron à la Sorbonne, 1963-1964), `aron-crise-*` (extrait de 1974), `aron-portrait-*` (émission complète de 1974), `realisme-*` (Sapir et Rougeyron, 2026) et `raufer-securite-*` (Xavier Raufer, 2024). Ces pages sont générées par `outils/aron_europe.py`, `outils/aron_politique.py`, `outils/aron_histoire.py`, `outils/aron_crise.py`, `outils/aron_portrait.py`, `outils/realisme.py` et `outils/raufer_securite.py` (`python3 -I outils/<script>.py` depuis la racine).
- `fiches-philosophie/` : `ikigai-16-cas.html`, page interactive des 16 cas de l'ikigai (les quatre questions aimer / doué(e) / utile / payé(e), un bonhomme dans son bureau et son état d'esprit pour chaque cas). Page autonome conçue pour tenir dans la fenêtre sans ascenseur vertical (image à gauche, états et liste des 16 cas à droite, schéma d'origine en fenêtre), ouverte depuis la fiche IKIGAI du thème « Philosophie et Sagesse ».
- `fiches-physique/` : `coquille-oeuf.html`, page autonome (animations SVG en 3D) sur la coquille d'œuf solide mais cassable, ouverte directement depuis le sommaire du thème « Physique et sciences » (attribut `data-toc-href` de la fiche). `ciel-bleu.html`, parcours animé en 13 scènes « Pourquoi le ciel est bleu », ouvert de la même façon : un seul SVG interactif (`images/ciel-bleu.svg`, boutons, numéros et flèches du clavier) affiché avec la feuille `fiches-geopolitique/frise.css`.
- `fiches-economie/` : `candidat-ideal.html`, l'image « Entreprise : l'évolution du candidat idéal » et les arguments par âge, ouverte depuis le sommaire du thème « Économie et finance ».
- `fiches-sante/` : `face-au-changement.html`, la courbe du changement (résister, traverser, reconstruire) et trois exemples (bombe atomique, micro-ondes, IA). Page autonome, ouverte depuis le sommaire du thème « Santé et alimentation » (attribut `data-toc-href`).
- Fiches épinglées : l'attribut `data-epingle="1"`, `"2"`… sur un `article.fiche` de `index.html` le place toujours en tête de son thème et du sommaire, dans l'ordre des numéros. Utilisé par GéoDico (`geopolitique-geo-dico`, 1) et Légendes Cartographie (`geopolitique-legendes-cartographie`, 2).
- `images/` : illustrations des fiches (SVG réalisés pour le site).

## Une fiche à la fois

- Aucune page n'affiche plusieurs fiches à la suite. Dans `index.html`, la page d'un thème (`#economie`) ne montre que la liste ; `#economie-banqueroute` montre cette fiche seule. Une nouvelle fiche se rédige toujours comme un `article.fiche` avec un `id` dans la section de son thème : la liste et l'affichage seul sont automatiques.
- Les liens vers une fiche (listes, renvois entre fiches, résultats de recherche) s'ouvrent dans un nouvel onglet.
- `fiche-seule.js` fait la même chose pour les cours de `fiches-ses/` et `fiches-informatique/` : `ses-economie.html` donne la liste, `ses-economie.html#f4` la fiche seule. À l'impression, la liste donne le cours entier.
- Une fiche vidéo de `fiches-geopolitique/` (synthèse, étapes, précautions, quiz) est une seule fiche : elle reste sur une page.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou publier le dépôt avec GitHub Pages (branche `main`, dossier racine).

## Quiz et progression

- `quiz-famzak.js` : moteur de quiz commun aux sites FamZakSites (score, barre, explication, meilleur score gardé, « À revoir »).
- `fiches-geopolitique/quiz-videos.js` : un quiz de 5 questions en bas de chaque fiche vidéo (chargé par les générateurs `outils/*.py`, variable de `page_fiche`).
- Les cours de `fiches-ses/` et `fiches-informatique/` gardent aussi leur meilleur score au format commun (`famzak:quiz:culturegsite:<page>`).
- Accueil : chaque vignette affiche « 🎯 X/Y quiz réussis », et dans chaque thème un badge suit chaque lien vers un quiz (à faire, score, ✓ réussi). Tout est gardé sur l'appareil.


Progression liée au code élève : `famzak-progres.js` (même fichier sur les sites FamZakSites) envoie les progrès des jeux au serveur de suivi de RoutineSite (routes `/progres/…`, Worker 1.6) sous le code de l'élève, saisi une fois (bouton 👤 en bas à droite). Sans code, tout reste sur l'appareil.
