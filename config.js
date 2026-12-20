/* ÉDITEZ ICI : informations de l'équipe et du dashboard (un seul fichier). */
window.CONFIG = {
  team: ["Azeddine Jikhi", "EL MOADINE Soufiane", "CHTAIBI Ahmed"],
  professor: "[Nom du professeur]",     // affiché seulement si renseigné (sans crochets)
  filiere: "[Nom de la filière]",
  year: "[Année universitaire]",
  module: "BIG DATA",
  // Port 8088 d'après docker-compose.yml. Remplacez par l'URL exacte de VOTRE dashboard.
  supersetUrl: "http://localhost:8088/",
  supersetScreenshot: "assets/screenshots/superset/dashboard.png", // capture réelle à ajouter
  // Médias optionnels : numéro de scène -> fichier local (vidéo .mp4/.webm ou image). Chargés à la demande.
  // Exemple : media: { 1: "assets/videos/terre.mp4", 9: "assets/videos/sismographe.mp4" }
  media: {}
};
