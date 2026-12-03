/* =========================================================
   Alhafi Koïbour — competence-details.js
   Affiche le détail d'une compétence selon ?skill=...
   ========================================================= */

const skillDetails = {
  "soc-siem": {
    title: "SOC et SIEM",
    intro: "J’utilise ces outils pour centraliser les événements, surveiller les systèmes et analyser les alertes de sécurité.",
    proof: "J’ai mis ces compétences en pratique lors d’un stage chez FutureInterns.",
    items: [
      ["Splunk", "J’utilise Splunk pour centraliser et rechercher les journaux, analyser les événements et repérer les alertes."],
      ["Elastic Stack", "Je collecte, indexe et visualise les journaux avec Elastic Stack pour faciliter la supervision et l’investigation."],
      ["Wazuh", "Je m’appuie sur Wazuh pour surveiller les postes et serveurs, analyser leurs événements et repérer les activités suspectes."]
    ]
  },
  pentest: {
    title: "Sécurité web et pentesting",
    intro: "J’évalue la sécurité d’applications web dans des environnements autorisés, je formule des recommandations et je vérifie les corrections.",
    proof: "J’ai mis ces compétences en pratique lors d’un stage chez FutureInterns et en participant à des CTF.",
    items: [
      ["Injections SQL (SQLi)", "Je vérifie si une entrée insuffisamment sécurisée permet de manipuler les requêtes vers une base de données."],
      ["XSS", "Je recherche les failles qui pourraient permettre l’exécution de scripts dans le navigateur d’autres utilisateurs."],
      ["Défauts d’authentification", "Je vérifie si les mécanismes de connexion et de gestion de session empêchent les accès non autorisés."],
      ["Remédiation", "Je propose des corrections, puis je vérifie que les vulnérabilités identifiées ne sont plus présentes."],
      ["CTF", "Je m’entraîne à la cybersécurité dans des environnements de CTF autorisés."]
    ]
  },
  reseaux: {
    title: "Sécurité des réseaux et des SI",
    intro: "Je gère les accès et les règles réseau afin de protéger les systèmes et les communications.",
    proof: "J’ai mis ces compétences en pratique chez Bêta-Tech.",
    items: [
      ["Droits d’accès", "J’attribue à chaque utilisateur les autorisations nécessaires selon son rôle."],
      ["Filtrage et ACL", "Je définis les règles qui autorisent ou bloquent les communications réseau."],
      ["Sécurisation Wi-Fi", "Je sécurise les points d’accès sans fil et j’en limite l’utilisation aux personnes autorisées."]
    ]
  },
  developpement: {
    title: "Développement sécurisé et bases de données",
    intro: "Je m’appuie sur ces technologies pour concevoir des applications web et protéger les données qu’elles traitent.",
    proof: "J’ai mis ces technologies en pratique dans un portail de gestion de fichiers réalisé chez FutureInterns.",
    items: [
      ["Python", "J’utilise Python pour développer la logique applicative et automatiser des tâches."],
      ["Django", "Je m’appuie sur Django, un framework Python, pour construire des applications web avec des composants intégrés."],
      ["Flask", "J’utilise Flask, un framework Python léger, pour créer des applications et des API web."],
      ["JavaScript", "J’utilise JavaScript pour ajouter des interactions et des comportements dynamiques aux pages web."],
      ["HTML/CSS", "J’utilise HTML pour structurer le contenu et CSS pour définir sa présentation visuelle."],
      ["Bootstrap", "J’utilise les composants et la grille de Bootstrap pour créer des interfaces adaptables."],
      ["WordPress", "Je crée et gère des sites web avec WordPress, un système de gestion de contenu."],
      ["PostgreSQL", "J’utilise PostgreSQL pour stocker, organiser et interroger les données d’une application."],
      ["MySQL", "J’utilise MySQL pour gérer les données structurées d’une application."],
      ["Chiffrement AES", "Je protège les fichiers stockés avec le chiffrement AES, un algorithme symétrique."],
      ["HTTPS/TLS", "Je sécurise les échanges entre le navigateur et le serveur avec HTTPS/TLS, qui les chiffre pendant leur transport."]
    ]
  },
  telecoms: {
    title: "Administration et télécoms",
    intro: "Je déploie, mets en service et supervise des liaisons, puis je diagnostique et résous les incidents.",
    proof: "J’ai mis ces compétences en pratique lors d’un stage chez Sahel Télé Internet (STI).",
    items: [
      ["Fibre optique", "J’utilise la fibre optique pour transmettre des données à haut débit sur de longues distances."],
      ["BLR", "Je mets en œuvre des liaisons BLR pour fournir un accès haut débit par radio fixe."],
      ["Satellite", "J’utilise des liaisons satellite pour connecter des sites éloignés lorsque les réseaux terrestres sont indisponibles."],
      ["CnMaestro", "J’utilise CnMaestro pour configurer et superviser des équipements réseau Cambium."],
      ["UNMS", "J’utilise UNMS pour gérer et superviser des équipements réseau Ubiquiti."],
      ["PRTG", "Je surveille la disponibilité et les performances des équipements et services réseau avec PRTG."],
      ["Diagnostic IT", "J’identifie l’origine des pannes et des problèmes de connexion."],
      ["Maintenance informatique", "J’entretiens les équipements et je corrige les problèmes pour assurer leur bon fonctionnement."]
    ]
  },
  "savoir-etre": {
    title: "Savoir-être",
    intro: "J’applique ces qualités professionnelles au quotidien dans un contexte de sécurité.",
    items: [
      ["Esprit d’analyse et souci du détail", "J’analyse les informations avec rigueur pour repérer les anomalies et évaluer les risques."],
      ["Intégrité et confidentialité", "Je traite les données et les accès avec intégrité, responsabilité et discrétion."],
      ["Communication et travail en équipe", "Je présente mes constats clairement et je collabore avec l’équipe pour résoudre les problèmes."],
      ["Apprentissage et adaptation", "Je développe mes compétences en continu et je m’adapte aux nouveaux outils et aux situations nouvelles."]
    ]
  }
};

const skillId = new URLSearchParams(window.location.search).get("skill");
const skill = skillId && Object.prototype.hasOwnProperty.call(skillDetails, skillId)
  ? skillDetails[skillId]
  : null;

const title = document.getElementById("skill-detail-title");
const intro = document.getElementById("skill-detail-intro");
const proof = document.getElementById("skill-detail-proof");
const list = document.getElementById("skill-detail-list");
const error = document.getElementById("skill-detail-error");

if (skill) {
  document.title = `${skill.title} | Compétences – Alhafi Koïbour`;
  title.textContent = skill.title;
  intro.textContent = skill.intro;

  document.querySelectorAll('.skill-detail-more a').forEach((link) => {
    const isCurrent = link.getAttribute('href').endsWith(`skill=${skillId}`);
    if (isCurrent) link.setAttribute('aria-current', 'page');
  });

  if (skill.proof) {
    proof.textContent = skill.proof;
    proof.hidden = false;
  }

  skill.items.forEach(([name, description]) => {
    const item = document.createElement("div");
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = name;
    detail.textContent = description;
    item.append(term, detail);
    list.append(item);
  });
} else {
  document.title = "Compétence introuvable | Alhafi Koïbour";
  title.textContent = "Détail introuvable";
  intro.textContent = skillId
    ? "Le lien demandé ne correspond à aucune compétence disponible."
    : "Choisissez une compétence dans la liste ci-dessous.";
  if (skillId) {
    error.textContent = "Utilisez la liste ci-dessous pour choisir une compétence.";
    error.hidden = false;
  }
}
