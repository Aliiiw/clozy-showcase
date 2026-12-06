// Clozy — Fiches de poste bilingues (FR / EN) — Mercato Phase 2 (T8–T10)
// 100 % aligné sur docs/recruitment/job-descriptions/ (Zéro Stack imposée en T7)
window.CLOZY_CONTACTS = [
  { name: "Anahita Dormishian", email: "anahita.dormishian@epitech.eu", initials: "AD", bg: "#F6E2E8", role: "Co-fondatrice · MSc Pro 2028" },
  { name: "Ali Rahimi", email: "ali.rahimi@epitech.eu", initials: "AR", bg: "#E2D8F3", role: "Co-fondateur · MSc Pro 2028" },
  { name: "Daniil Maklakov", email: "daniil.maklakov8@gmail.com", initials: "DM", bg: "#E3ECE5", role: "Co-fondateur · MSc Pro 2028" }
];

window.CLOZY_APPLY = {
  emails: ["anahita.dormishian@epitech.eu", "ali.rahimi@epitech.eu", "daniil.maklakov8@gmail.com"]
};

window.CLOZY_JOBS_I18N = {
  fr: {
    eyebrow: "Recrutement Mercato · Phase 2",
    heading: "Construis Clozy <i>avec nous.</i>",
    terms: "Mercato EPITECH · Phase 2–3 (T8–T10) · Strasbourg / Multi-campus · Équipe cible ~7 étudiants. Zéro stack imposée en T7 : on recrute des profils curieux, fiables et motivés par le produit avant tout.",
    viewMore: "Voir la fiche complète →",
    spontaneousTitle: "Candidature spontanée",
    spontaneousBody: "Tu as un autre profil ou des questions avant le Mercato ? Écris directement aux 3 fondateurs.",
    spontaneousBtn: "Écrire à l'équipe →",
    aboutTitle: "À propos de Clozy",
    about: "Clozy est un assistant personnel de décision vestimentaire à faible friction, né à EPITECH Strasbourg (MSc Pro Promo 2028). Validé par 12 entretiens terrain auprès de jeunes actifs, alternants et étudiants, le projet passe en Phase 2 (T8) avec une équipe cible de ~7 étudiants pour bâtir le MVP puis les modules IA & Lifestyle.",
    missionTitle: "Ta mission",
    respTitle: "Ce que tu feras",
    profileTitle: "Profil recherché",
    bonusTitle: "Les petits plus",
    skillsTitle: "Compétences & domaines (Zéro stack figée en T7)",
    offerTitle: "Ce qu'on t'offre",
    offer: [
      "Un vrai rôle de co-construction : les choix techniques et d'architecture seront arbitrés ensemble dès le démarrage de T8.",
      "Un projet produit concret, cadré par 12 entretiens terrain réels et une étude de faisabilité RGPD / coûts déjà documentée.",
      "Une équipe soudée de ~7 personnes avec périmètres clairs, rituels agiles légers et vraie autonomie.",
      "Un fort impact visuel et portfolio pour la soutenance finale d'End-of-Study Project (T8–T10)."
    ],
    processTitle: "Comment rejoindre",
    process: [
      "Échange rapide de 15–20 min avec le trio fondateur (campus de Strasbourg ou visio).",
      "Discussion autour du cadrage, de tes envies techniques et du périmètre T8.",
      "Intégration officielle lors du Mercato EPITECH (Phase 2)."
    ],
    applyTitle: "Rejoindre l'équipe au Mercato",
    applyNote: "Écris aux 3 co-fondateurs ou contacte-nous sur EPITECH Innovation Platform (Mercato Phase 2) en précisant le rôle qui t'intéresse.",
    applyBtn: "Écrire aux 3 fondateurs →",
    copyBtn: "Copier les 3 adresses e-mail",
    copiedBtn: "Adresses copiées ✓",
    closeLabel: "Fermer la fiche",
    metaTerms: "Mercato EPITECH · T8–T10 · Strasbourg / Multi-campus",
    jobs: [
      {
        id: "mobile",
        title: "Développeur·se Mobile & Frontend",
        sub: "Expérience quotidienne · Offline · Fluidité",
        icon: "📱",
        tag: "Tech",
        tagKey: "Tech",
        mission: "Construire l'interface quotidienne que nos utilisateurs ouvrent le matin : onboarding rapide en moins de 10 minutes, dressing fluide et affichage instantané de 2 à 3 tenues expliquées.",
        resp: [
          "Concevoir l'expérience client du MVP : écran Aujourd'hui (météo + 2 à 3 tenues), Dressing privé et flux d'ajout photo ultra-rapide.",
          "Implémenter le recalcul instantané en 1 clic (« pas aujourd'hui » / exclusion ponctuelle) et le retour j'aime / j'aime pas.",
          "Gérer la compression d'images côté appareil, le retrait des métadonnées EXIF et le cache local hors-ligne.",
          "Collaborer avec le Product Designer pour décliner le design system unisexe et accessible (WCAG AA+).",
          "Participer au choix collectif de la stack client au lancement de T8."
        ],
        profile: [
          "Expérience en développement d'interfaces web ou mobiles modernes par composants.",
          "Sensibilité forte à l'UX, aux micro-interactions, à la performance perçue et à l'accessibilité.",
          "Envie d'itérer vite à partir de vrais retours utilisateurs."
        ],
        bonus: ["Expérience caméra / import de médias sur mobile", "Notions de mode hors-ligne et synchronisation", "Intérêt pour les produits grand public"],
        skills: ["Interfaces mobiles / web", "Gestion d'état & offline", "Intégration API REST", "Accessibilité & fluidité", "Stack arbitrée en T8"]
      },
      {
        id: "backend",
        title: "Développeur·se Backend & Cloud",
        sub: "API · Stockage UE · RGPD by design",
        icon: "🛠️",
        tag: "Tech",
        tagKey: "Tech",
        mission: "Concevoir des fondations fiables, sobres et conformes au RGPD : API métier, stockage sécurisé des photos en Europe et orchestration de la météo et du moteur de recommandation.",
        resp: [
          "Modéliser les données cœur : garde-robe, catégories, préférences, historique de tenues et consentements explicites.",
          "Concevoir une API propre, documentée et sécurisée (authentification, contrôle d'accès strict par utilisateur).",
          "Mettre en place le stockage objet chiffré en UE (compression, vignettes, suppression définitive à la demande).",
          "Intégrer les données météo (Open-Meteo, ville uniquement) et orchestrer les appels au service IA avec maîtrise des coûts.",
          "Implémenter nativement les droits RGPD : consentement granulaire, export complet et suppression immédiate du compte."
        ],
        profile: [
          "Solides bases en conception d'API, modélisation de données et sécurité applicative.",
          "Rigueur sur la protection des données personnelles (photos privées, minimisation des données).",
          "Goût pour les architectures simples, maintenables et économes en infrastructure."
        ],
        bonus: ["Expérience hébergement souverain / européen", "Gestion de médias & files asynchrones", "Notions d'économie unitaire cloud"],
        skills: ["Conception d'API sécurisées", "Modélisation de données", "Stockage objet chiffré UE", "RGPD & export/suppression", "Stack arbitrée en T8"]
      },
      {
        id: "ia",
        title: "Ingénieur·e IA & Vision par Ordinateur",
        sub: "Recommandation explicable · Vision · Anti-doublon",
        icon: "✨",
        tag: "IA",
        tagKey: "IA",
        mission: "Donner à Clozy un moteur de recommandation utile et transparent : démarrer par des règles fiables et explicables en T8, puis enrichir avec la vision par ordinateur et l'aide à l'achat.",
        resp: [
          "Concevoir le moteur MVP : règles métier + scoring contextuel (météo, occasion, confort, rotation) avec justification lisible.",
          "Exploiter les retours utilisateur (like / dislike / motifs de refus) pour affiner progressivement la pertinence.",
          "Construire en Phase 2 le pipeline de vision : détourage automatique, détection de catégorie, couleur et saisonnalité.",
          "Développer le module anti-doublon et le score de compatibilité avant achat sans jamais inciter à la surconsommation.",
          "Suivre des métriques mesurables (taux de tenues portables, latence, coût unitaire) dans le respect de l'AI Act."
        ],
        profile: [
          "Bases solides en algorithmique, science des données, machine learning ou vision par ordinateur.",
          "Approche pragmatique : valider un socle explicable simple avant de complexifier les modèles.",
          "Sensibilité à l'IA explicable, à la réduction des biais et à la sobriété de calcul."
        ],
        bonus: ["Expérience en segmentation / classification d'images", "Systèmes de recommandation ou ranking", "Évaluation offline & tests utilisateurs"],
        skills: ["Recommandation explicable", "Vision par ordinateur", "Évaluation & métriques", "Sobriété & AI Act", "Outils arbitrés en T8"]
      },
      {
        id: "design",
        title: "Product Designer UI/UX",
        sub: "Recherche terrain · Maquettes · Design System",
        icon: "🎨",
        tag: "Design",
        tagKey: "Design",
        mission: "Réduire au maximum la friction d'onboarding et faire de Clozy un rituel matinal apaisant, unisexe et évident dès la première ouverture.",
        resp: [
          "Conduire des tests utilisateurs réguliers auprès de notre cible (jeunes actifs, alternants, étudiants) pour valider chaque écran.",
          "Optimiser le parcours clé : constituer un premier dressing utile en ≤ 10 minutes sans découragement.",
          "Faire évoluer l'identité visuelle unisexe Clozy (verre dépoli doux, palette neutre qui valorise les vrais vêtements, WCAG AA+).",
          "Produire les wireframes, maquettes haute-fidélité et prototypes cliquables, puis accompagner leur intégration.",
          "Concevoir les visuels de présentation, de la vitrine web et des jalons EPITECH."
        ],
        profile: [
          "Sens aigu de la simplicité, de la hiérarchie visuelle et de la recherche utilisateur.",
          "Capacité à concevoir des parcours concrets à partir de contraintes terrain réelles.",
          "Maîtrise d'un outil de design collaboratif et goût pour le travail en binôme avec les développeurs."
        ],
        bonus: ["Expérience en design system & accessibilité", "Motion design / micro-interactions", "Intérêt pour la mode durable et minimaliste"],
        skills: ["Recherche & tests UX", "Prototypage & wireframes", "Design System unisexe", "Accessibilité WCAG AA+", "Direction artistique"]
      },
      {
        id: "devops",
        title: "Ingénieur·e DevOps, Sécurité & QA",
        sub: "CI/CD · Confidentialité · Qualité & Observabilité",
        icon: "🛡️",
        tag: "Sécurité & Ops",
        tagKey: "Ops",
        mission: "Garantir que Clozy reste rapide, fiable et irréprochable sur la vie privée : automatisation des livraisons, sécurité des photos privées et qualité continue sur toute la durée du projet.",
        resp: [
          "Mettre en place l'intégration et le déploiement continus (CI/CD), la gestion des environnements et des secrets.",
          "Définir les standards de sécurité applicative et de protection des images personnelles (chiffrement, isolation, sauvegardes).",
          "Superviser la disponibilité, les temps de réponse et les budgets d'infrastructure / quotas IA.",
          "Structurer la stratégie de tests automatisés (unitaires, intégration, scénarios critiques) avec le reste de l'équipe.",
          "Documenter les procédures d'exploitation et d'audit RGPD pour les soutenances T8–T10."
        ],
        profile: [
          "Intérêt marqué pour l'automatisation, la fiabilité des systèmes, la sécurité et la qualité logicielle.",
          "Rigueur documentaire et envie d'accompagner toute l'équipe vers de bonnes pratiques dès le jour 1.",
          "Approche pragmatique et proportionnée à la taille d'une équipe de 7 étudiants."
        ],
        bonus: ["Conteneurisation & déploiement cloud européen", "Sensibilité RGPD / sécurité des données médias", "Mise en place de pipelines de tests"],
        skills: ["CI/CD & automatisation", "Sécurité & vie privée", "Qualité & tests", "Monitoring & maîtrise des coûts", "Outils arbitrés en T8"]
      }
    ]
  },
  en: {
    eyebrow: "Mercato Recruitment · Phase 2",
    heading: "Build Clozy <i>with us.</i>",
    terms: "EPITECH Mercato · Phases 2–3 (T8–T10) · Strasbourg / Multi-campus · Target team ~7 students. Zero locked stack in T7: we recruit curious, reliable, product-driven teammates first.",
    viewMore: "View full role profile →",
    spontaneousTitle: "Open Application",
    spontaneousBody: "Have another skill set or questions before Mercato? Reach out directly to all 3 co-founders.",
    spontaneousBtn: "Email the team →",
    aboutTitle: "About Clozy",
    about: "Clozy is a low-friction personal outfit decision assistant born at EPITECH Strasbourg (MSc Pro Promo 2028). Grounded in 12 field interviews with young professionals, apprentices, and students, we are scaling to a ~7-person engineering team for Phase 2 (T8) to build the MVP and subsequent AI & Lifestyle modules.",
    missionTitle: "Your Mission",
    respTitle: "Key Responsibilities",
    profileTitle: "What We Look For",
    bonusTitle: "Nice to Have",
    skillsTitle: "Skills & Domains (Zero stack locked in T7)",
    offerTitle: "What You Get",
    offer: [
      "True co-ownership: architecture and tech stack decisions are made collectively at T8 kickoff.",
      "A real product scoped by 12 field interviews and a complete GDPR / unit-economics feasibility study.",
      "A focused ~7-person team with clear ownership, lightweight agile rituals, and real autonomy.",
      "A high-impact visual consumer product for your End-of-Study Project portfolio (T8–T10)."
    ],
    processTitle: "How to Join",
    process: [
      "Quick 15–20 min chat with the founding trio (Strasbourg campus or video call).",
      "Walkthrough of the product framing, your technical interests, and the T8 roadmap.",
      "Official onboarding during the EPITECH Mercato (Phase 2)."
    ],
    applyTitle: "Join the Team via Mercato",
    applyNote: "Email all 3 co-founders or message us on the EPITECH Innovation Platform (Phase 2 Mercato) with the role that excites you.",
    applyBtn: "Email all 3 founders →",
    copyBtn: "Copy all 3 email addresses",
    copiedBtn: "Emails copied ✓",
    closeLabel: "Close role sheet",
    metaTerms: "EPITECH Mercato · T8–T10 · Strasbourg / Multi-campus",
    jobs: [
      {
        id: "mobile",
        title: "Mobile & Frontend Engineer",
        sub: "Daily Experience · Offline · Speed",
        icon: "📱",
        tag: "Tech",
        tagKey: "Tech",
        mission: "Build the daily client users open every morning: sub-10-minute progressive onboarding, smooth private wardrobe browsing, and instant display of 2–3 explained outfits.",
        resp: [
          "Deliver the core MVP client flows: Today view (weather + 2–3 outfits), private Wardrobe, and ultra-fast photo addition.",
          "Implement 1-tap unavailable-item exclusion (« not today ») with instant outfit recalculation and like/dislike feedback.",
          "Handle on-device photo compression, EXIF location-metadata stripping prior to upload, and offline local caching.",
          "Partner with the Product Designer to deliver the unisex, accessible (WCAG AA+) visual system.",
          "Co-decide the final client technology stack collectively at T8 kickoff."
        ],
        profile: [
          "Solid experience building modern component-based mobile or web interfaces.",
          "Strong eye for UX polish, perceived performance, micro-interactions, and accessibility.",
          "Excited to iterate rapidly from real user feedback."
        ],
        bonus: ["Mobile camera & gallery media handling", "Offline-first caching and sync patterns", "Passion for consumer apps"],
        skills: ["Mobile / Web UI", "State & Offline Caching", "REST API Integration", "Accessibility & Speed", "Stack chosen in T8"]
      },
      {
        id: "backend",
        title: "Backend & Cloud Engineer",
        sub: "API · EU Storage · GDPR by Design",
        icon: "🛠️",
        tag: "Tech",
        tagKey: "Tech",
        mission: "Architect lean, reliable, GDPR-by-design foundations: core API, encrypted EU photo storage, weather integration, and cost-aware orchestration of the recommendation engine.",
        resp: [
          "Design core domain models: wardrobe items, categories, preferences, outfit history, and explicit user consents.",
          "Build a clean, documented, secure API with strict per-user authentication and authorization.",
          "Set up encrypted EU object storage for private garment photos (thumbnails, resizing, guaranteed hard deletion).",
          "Integrate city-level weather data (Open-Meteo) and orchestrate AI inference calls within strict unit-cost budgets.",
          "Implement native GDPR rights from day one: granular consent, full data export, and instant account deletion."
        ],
        profile: [
          "Strong fundamentals in API design, data modeling, and application security.",
          "High rigor around personal data protection (private photos, strict data minimization).",
          "Preference for clean, maintainable, cost-efficient cloud architectures."
        ],
        bonus: ["European cloud hosting experience", "Media pipelines & async job queues", "Cloud unit-economics awareness"],
        skills: ["Secure API Design", "Data Modeling", "EU Encrypted Storage", "GDPR Export & Erasure", "Stack chosen in T8"]
      },
      {
        id: "ia",
        title: "AI & Computer Vision Engineer",
        sub: "Explainable Ranking · Vision · Anti-Duplicate",
        icon: "✨",
        tag: "AI",
        tagKey: "IA",
        mission: "Power Clozy's transparent stylist brain: start with explainable rules and scoring in T8, then layer in computer vision background removal, tagging, and anti-duplicate shopping advice.",
        resp: [
          "Build the MVP recommender: weather/occasion/comfort rules + contextual scoring with clear human explanations.",
          "Incorporate user feedback (likes, dislikes, rejection reasons) to progressively personalize recommendations.",
          "Develop the Phase 2 computer vision pipeline: background removal, garment type, color, and seasonality detection.",
          "Build the in-store compatibility score and duplicate-purchase detector without dark patterns or overconsumption nudges.",
          "Track measurable quality KPIs (wearable outfit rate, latency, per-user inference cost) aligned with EU AI Act transparency."
        ],
        profile: [
          "Strong foundations in algorithms, data science, machine learning, or computer vision.",
          "Pragmatic mindset: ship a reliable explainable baseline before adding model complexity.",
          "Care for explainability, bias mitigation, and compute efficiency."
        ],
        bonus: ["Image segmentation / classification experience", "Recommender or ranking systems", "Offline evaluation & user testing"],
        skills: ["Explainable Ranking", "Computer Vision", "Model Evaluation & KPIs", "Frugal AI & AI Act", "Tooling chosen in T8"]
      },
      {
        id: "design",
        title: "UI/UX Product Designer",
        sub: "User Research · Prototypes · Design System",
        icon: "🎨",
        tag: "Design",
        tagKey: "Design",
        mission: "Eliminate onboarding friction and craft a calm, unisex, intuitive morning ritual users love coming back to every day.",
        resp: [
          "Run regular usability tests with our target users (young professionals, apprentices, students) to validate every flow.",
          "Optimize the critical sub-10-minute progressive wardrobe onboarding to prevent week-1 drop-off.",
          "Evolve Clozy's unisex soft-glassmorphism visual identity so users' real clothes shine (WCAG AA+ contrast).",
          "Deliver wireframes, high-fidelity mockups, and clickable prototypes, and pair closely with engineers during delivery.",
          "Shape visual assets for product milestones, the web showcase, and EPITECH defenses."
        ],
        profile: [
          "Sharp instinct for simplicity, visual hierarchy, and evidence-based user research.",
          "Ability to turn real field constraints into crisp, effortless user journeys.",
          "Fluency in collaborative design tooling and tight developer handoff."
        ],
        bonus: ["Design systems & accessibility audits", "Motion design & micro-interactions", "Interest in mindful, sustainable fashion"],
        skills: ["UX Research & Testing", "Prototyping & Flows", "Unisex Design System", "WCAG AA+ Accessibility", "Visual Direction"]
      },
      {
        id: "devops",
        title: "DevOps, Security & QA Engineer",
        sub: "CI/CD · Privacy Security · Quality & Observability",
        icon: "🛡️",
        tag: "Security & Ops",
        tagKey: "Ops",
        mission: "Keep Clozy fast, reliable, and privacy-bulletproof: automated delivery pipelines, private photo security, observability, and continuous quality across all three semesters.",
        resp: [
          "Set up CI/CD pipelines, environment isolation, and secure secrets management.",
          "Define application security and private media protection standards (encryption, access isolation, backups).",
          "Monitor uptime, response latency, infrastructure spend, and AI API quotas.",
          "Establish an automated testing strategy (unit, integration, critical end-to-end flows) with the engineering team.",
          "Maintain operational runbooks and GDPR security documentation for T8–T10 juries."
        ],
        profile: [
          "Strong interest in automation, reliability, cybersecurity, and software quality.",
          "Structured documentation habits and desire to elevate team engineering practices from day one.",
          "Pragmatic approach right-sized for a 7-student engineering squad."
        ],
        bonus: ["Containerization & EU cloud deployment", "GDPR / private media security practices", "Automated QA pipelines"],
        skills: ["CI/CD Automation", "AppSec & Privacy", "QA & Test Strategy", "Observability & FinOps", "Tooling chosen in T8"]
      }
    ]
  }
};
