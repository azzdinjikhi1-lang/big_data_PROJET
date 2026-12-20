# Questions probables et réponses honnêtes

**Pourquoi des technologies Big Data pour un CSV de 84,1 Mo ?** Le volume est modéré : le projet démontre l'architecture et les principes (stockage distribué, traitement parallèle, chaîne complète), pas une production à grande échelle.

**Les 5 V ici ?** Volume : 455 976 lignes, 84,1 Mo. Variété : 22 colonnes, 19 types d'événements, source CSV. Vélocité : téléchargements mensuels, batch. Véracité : doublons, type, valeurs manquantes, coordonnées, régions incohérentes. Valeur : tables PostgreSQL et dashboard.

**Pourquoi HDFS ?** Stockage en blocs répartis sur des DataNodes, avec réplication pour la tolérance aux pannes, et lecture parallèle par Spark.

**Qu'est-ce qu'un DataNode ?** Un nœud qui stocke les blocs ; le NameNode tient le registre (métadonnées) des blocs.

**Taille de bloc vs réplication ?** La taille de bloc découpe le fichier (84,1 Mo → 3 blocs de 32 Mo rapportés). La réplication fixe le nombre de copies de chaque bloc.

**Quels réglages HDFS réels ?** Le fichier `config` fourni contient `dfs.replication=1` ; la taille de bloc de 32 Mo n'y figure pas. Le PowerPoint rapporte 32 Mo et réplication 3 (≈ 101 Mo et 7 blocs par DataNode). À vérifier avec `hdfs fsck /seismes -files -blocks -locations` (lecture seule).

**Pourquoi Parquet ?** Format en colonnes compressé : lecture analytique plus rapide que le CSV.

**Que fait Spark SQL ?** Lecture, déduplication, filtre `type = earthquake`, validation, colonnes calculées (date, annee, mois, region, categorie_mag), agrégations.

**Que signifie `local[*]` ?** Spark tourne en local avec autant de threads que de cœurs disponibles. Ce n'est pas un cluster maître/workers vérifié ; ce cluster est une perspective.

**Pourquoi PostgreSQL entre Spark et Superset ? Rôle de JDBC ?** Superset ne lit pas HDFS : il lui faut une base SQL. JDBC est le connecteur par lequel Spark y écrit.

**Pourquoi 2026 est-il incomplet ?** Les données s'arrêtent au 31 octobre 2026.

**Limites de l'agrégation par région ?** La région est le dernier élément de `place` : « CA » et « California » sont comptés séparément ; certains lieux sont des noms d'événements. Normalisation à faire.

**Pourquoi le streaming est-il une perspective ?** Le projet est en batch (téléchargements mensuels). Interroger l'API toutes les 5 minutes avec Spark Structured Streaming n'est pas implémenté.

**La magnitude moyenne augmente avec la profondeur : la profondeur la cause-t-elle ?** Non démontré. Hypothèse : biais de détection des petits séismes profonds.
