# Guide présentateur — 15 minutes (aucune voix off : vous parlez)

Navigation : flèches ↑ ↓ / Espace / PageUp-PageDown, boutons en haut à droite, points de chapitre à gauche. Le son est optionnel (bouton 🔇).

| # | Scène | Durée | À dire (idées) | Transition |
|---|---|---|---|---|
| 00–01 | Accueil (bouton COMMENCER LE DOCUMENTAIRE) + La Terre s'éveille | 1 min | Présenter l'équipe, le module, le titre. « 451 955 séismes, une chaîne Big Data. » Le globe montre les 2 411 séismes M ≥ 6 du CSV. | « Que voulait-on savoir ? » |
| 02 | Défi scientifique | 1 min | Quatre questions : où, quand, quelle force, quelle profondeur. Les séismes sont l'application ; le sujet est la chaîne Big Data. | « D'où viennent les données ? » |
| 03 + 03b | Données, 5 V, voyage d'un séisme | 1 min 30 | USGS FDSN, téléchargement mensuel, mag ≥ 2,5, 455 976 lignes, 84,1 Mo, 22 colonnes. Parcourir les 5 V **honnêtement** (volume modéré, batch). Exemple Tohoku : valeurs réelles du CSV ; la suite est une trace illustrative. | « Comment organiser tout cela ? » |
| 04 | Architecture | 1 min 15 | API → HDFS → Spark → PostgreSQL → Superset. Docker : 1 NameNode, 3 DataNodes, Jupyter/Spark, PostgreSQL, Superset. Spark en `local[*]`. Rôle de chaque technologie. | « Commençons par le stockage. » |
| 05 | HDFS | 1 min 20 | NameNode / DataNodes, blocs, réplication. Démo : faire tomber un DataNode. Présenter l'architecture à 3 répliques décrite dans la présentation du projet (32 Mo, 3 blocs, 3 DataNodes). | « Les données sont stockées : on les nettoie. » |
| 06 | Spark SQL | 2 min | 455 976 → −4 020 → 451 956 → −1 → 451 955. Détailler les 7 étapes, les colonnes créées, Parquet. Le seul enregistrement invalide : `place` vide. | « Que fait-on du résultat ? » |
| 07 | PostgreSQL | 50 s | 8 tables, chacune répond à une question. JDBC. Superset ne lit pas HDFS. | « Voyons le dashboard. » |
| 08 | Superset | 1 min 45 | Ouvrir le vrai dashboard (bouton). Montrer les 6 vues. Repli : capture. | « Que nous dit-il ? » |
| 09 | Découvertes | 1 min 45 | Un onglet = une question : 2018 (41 196), Alaska (≈ 20 %), 93 % < M5, profondeur (corrélation, pas causalité), Tohoku 9,1, carte M ≥ 6. | « Tout s'est-il bien passé ? » |
| 10 | Difficultés | 1 min | Mémoire, perte HDFS, drivers, régions en doublon : cause, solution, enjeu. | « Bilan. » |
| 11 + générique | Conclusion, puis page finale | 1 min | Chaîne complète, chiffres clés. Perspectives = travail futur (streaming, volumes, régions, carte, cluster Spark). | « Merci, vos questions ? » |

**Avant de présenter :** démarrer Docker et ouvrir Superset sur l'onglet du dashboard ; renseigner `config.js` ; tester le plein écran (F11 ou bouton ⛶).

**Page finale :** laisser le sismographe s'apaiser (≈ 14 s) avant d'ouvrir aux questions ; le générique reste affiché.
