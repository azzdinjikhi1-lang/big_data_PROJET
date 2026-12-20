# Notes techniques et vérifications

## Fichiers audités
`Analyse_Seismes_BigData.pptx` (14 diapositives), `data/seismes.csv`, `BIG DATA PROJECT.ipynb`, `docker-compose.yml`, `config`, `telecharger_seismes.py`, `logo-estk.jpg`.

## Statistiques recalculées depuis le CSV (concordent avec le PowerPoint)
455 976 lignes, 22 colonnes, 0 id dupliqué ; 451 956 « earthquake » ; 451 955 après validation ; comptes annuels, 10 régions, 93,15 % < M5, 80,0 % < 70 km ; moyennes 3,76 / 4,02 / 4,41 ; 6 plus forts séismes. Le seul enregistrement écarté pour valeur manquante : id `us7000tw10` (place vide).

## Écarts à vérifier (notes internes à l'équipe — NON affichés dans la présentation)
1. `config` : `dfs.replication=1`, pas de `dfs.blocksize`. Le PowerPoint annonce réplication 3 et blocs de 32 Mo. Hypothèse à tester (non vérifiée) : les clients Hadoop/Spark utilisent leur propre configuration ; le défaut Hadoop de la réplication est 3 et celui de la taille de bloc 128 Mo.
2. Spark : `master("local[*]")` dans le notebook ; aucun service Spark maître/worker dans `docker-compose.yml`.
3. HDFS sans volumes Docker : seuls `pgdata` et `superset_home` sont persistants.
4. Le notebook écrit `Leger` et `Modere` (sans accents) ; la présentation affiche Léger/Modéré comme le PowerPoint.
5. `docker-compose.yml` contient des mots de passe et une clé secrète : il n'est pas inclus dans ce ZIP.

## Tests effectués
Chromium headless (Playwright), `file://`, 13 scènes parcourues, captures contrôlées, aucune erreur JavaScript ; seule requête en échec : la capture Superset absente (attendu). **Non testé :** Chrome Windows, plein écran, son (aucune sortie audio disponible), ouverture du vrai dashboard, mode hors-ligne strict (aucune ressource externe n'est référencée).

## Version finale : ce qui a changé
Palette chaude (charbon, terre brûlée, rouille, braise, ambre, cendre, ivoire), sans bleu dominant ; accueil et générique cinématographiques ; scène HDFS à 3 répliques (paramètres décrits dans la présentation du projet, non vérifiés à l'exécution) ; typographie Latin Modern Roman (titres, chiffres), Libertinus Serif (texte), Inter (interface), Latin Modern Mono (identifiants), tous embarqués localement.
**Ambiance visuelle :** paysage de montagnes, lumière, fumée et grain générés par code (Canvas) ; ce ne sont PAS des photographies ni des séquences filmées réelles. Pour ajouter de vraies vidéos ou images libres de droits, déposez-les dans `assets/videos/` et renseignez `media` dans `config.js` (ex. `{1:"assets/videos/terre.mp4"}`) ; elles se chargent à la demande.
## Tests de la version finale (Chromium headless, Playwright)
Réalisés : chargement des 4 polices, 14 scènes parcourues à 1366×768 et 1920×1080 (débordement vertical contrôlé), aucun erreur JavaScript, bouton COMMENCER (passe à la scène 1), panne simulée des DataNodes, sismographe final qui s'apaise, présence des noms et des chiffres, références de fichiers. **Non testés :** Chrome sous Windows et machine i3/8 Go (performances), son (aucune sortie audio), ouverture réelle du dashboard Superset (Docker absent), mode plein écran.
