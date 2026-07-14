import type { Dictionary } from "./types";

export const fr: Dictionary = {
  locale: "fr",
  metaTitle: "Dexter Stephane METSANOU TSAFACK | Recherche Opérationnelle & Data Science",
  metaDescription:
    "Ingénieur d'études, Doctorant en recherche opérationnelle et data science, spécialisé dans les jumeaux numériques en santé, la modélisation des parcours patients, l'optimisation, la simulation et le process mining.",

  nav: {
    home: "Accueil",
    about: "À propos",
    research: "Recherche",
    projects: "Projets",
    publications: "Publications",
    certifications: "Certifications",
    demos: "Démos",
    blog: "Blog",
    contact: "Contact",
  },

  footer: {
    bio: "Ingénieur d'études, doctorant en recherche opérationnelle et data science, spécialisé dans les jumeaux numériques en santé, la simulation, l'optimisation et le process mining.",
    navigationTitle: "Navigation",
    connectTitle: "Contact",
    location: "Tours, France",
    rights: "Tous droits réservés.",
    builtWith: "Développé avec Next.js, TailwindCSS & Framer Motion.",
  },

  common: {
    readArticle: "Lire l'article",
    openDemo: "Ouvrir la démo",
    details: "Détails",
    viewPdf: "Demander le PDF",
    bibtex: "Copier le BibTeX",
    citation: "Copier la citation",
    verifyCredential: "Voir le programme",
    certificate: "Voir les détails",
    certificatePdf: "Voir le PDF",
    downloadCv: "Télécharger le CV",
    viewProjects: "Voir les projets",
    explore: "Explorer",
    backToBlog: "Retour au blog",
    backToDemos: "Retour aux démos",
    copyLink: "Copier le lien",
    copied: "Copié !",
    close: "Fermer",
  },

  home: {
    tagline: "Recherche Opérationnelle • Data Science • Systèmes de Santé",
    namePrefix: "Dexter Stephane",
    nameSuffix: "METSANOU TSAFACK",
    intro:
      "Ingénieur d'études, doctorant en recherche opérationnelle et data science, travaillant sur les jumeaux numériques en santé, la modélisation des parcours patients, la simulation à événements discrets, l'optimisation et le process mining pour l'aide à la décision dans les systèmes de santé.",
    stats: [
      { value: "Ingénieur d'études", label: "Doctorant" },
      { value: "RO", label: "Optimisation" },
      { value: "IA", label: "Data Science" },
      { value: "JN", label: "Jumeau Numérique" },
    ],
    highlights: [
      {
        title: "Recherche",
        description:
          "Jumeaux numériques en santé, modélisation des parcours patients, simulation, optimisation et process mining.",
        href: "/research",
      },
      {
        title: "Projets",
        description:
          "Optimisation, data science, analytique de santé, clustering et projets de simulation.",
        href: "/projects",
      },
      {
        title: "Démos",
        description:
          "Tableaux de bord interactifs et analyses visuelles pour les systèmes de santé et les flux de patients.",
        href: "/demos",
      },
    ],
  },

  about: {
    eyebrow: "À PROPOS DE MOI",
    titlePrefix: "Chercheur en",
    titleHighlight: "Recherche Opérationnelle",
    titleSuffix: "& Data Science",
    intro:
      "Ingénieur d'études, doctorant spécialisé dans les jumeaux numériques en santé, la modélisation des parcours patients, le process mining, la simulation et l'optimisation des systèmes de santé.",
    chips: ["Jumeaux Numériques", "Optimisation", "Simulation", "Process Mining"],
    infoCard: {
      field: "Domaine du doctorat",
      institution: "Établissement",
      area: "Domaine de recherche",
      languages: "Langues",
    },
    infoCardValues: {
      field: "Recherche Opérationnelle",
      institution: "Université de Tours",
      area: "Systèmes de Santé",
      languages: "FR / EN",
    },
    experienceEyebrow: "EXPÉRIENCE",
    experienceTitle: "Parcours Professionnel",
    experience: [
      {
        title: "Doctorant",
        org: "Université de Tours — LIFAT / ROOT",
        description:
          "Recherche sur les jumeaux numériques en santé, le process mining, l'analyse des parcours patients, la simulation et l'optimisation sous incertitude.",
      },
      {
        title: "Groupe Renault",
        org: "Ingénieur R&D Optimisation",
        description:
          "Développement d'approches d'optimisation pour des problèmes de bin packing 2D et de chargement logistique.",
      },
      {
        title: "SOBEBRA",
        org: "Ingénieur Optimisation",
        description:
          "Optimisation de la planification des ressources, analyse opérationnelle et évaluation de la performance.",
      },
      {
        title: "Data Science & IA",
        org: "Recherche & Projets",
        description:
          "Machine learning, clustering, analytique prédictive, deep learning et analyse de données de santé.",
      },
    ],
  },

  research: {
    eyebrow: "Recherche",
    titlePrefix: "Jumeaux Numériques pour la",
    titleHighlight: "Planification des Parcours de Santé",
    intro:
      "Ma recherche doctorale porte sur la modélisation et la planification des parcours de soins des patients, en intégrant l'incertitude, l'évolution dynamique du système, le process mining, la simulation à événements discrets et l'optimisation.",
    chips: [
      "Systèmes de Santé",
      "Parcours Patients",
      "Process Mining",
      "Simulation DES",
      "Optimisation",
    ],
    axes: [
      {
        title: "Jumeau Numérique en Santé",
        tag: "Jumeau Numérique",
        color: "text-[var(--hue-violet)]",
        border: "hover:border-[var(--hue-violet)]",
        description:
          "Conception d'une architecture de jumeau numérique pour les systèmes hospitaliers, reliant parcours patients réels, ressources, journaux d'événements, modèles de simulation et modules d'optimisation.",
      },
      {
        title: "Modélisation des Parcours Patients",
        tag: "Parcours de Soins",
        color: "text-[var(--hue-sky)]",
        border: "hover:border-[var(--hue-sky)]",
        description:
          "Modélisation des parcours patients théoriques et observés en intégrant activités, contraintes temporelles, ressources, écarts et évolution des trajectoires cliniques.",
      },
      {
        title: "Process Mining",
        tag: "Journaux d'Événements",
        color: "text-[var(--hue-emerald)]",
        border: "hover:border-[var(--hue-emerald)]",
        description:
          "Découverte et analyse de conformité des parcours patients à partir de journaux d'événements pour détecter écarts, variantes récurrentes et schémas organisationnels.",
      },
      {
        title: "Simulation à Événements Discrets",
        tag: "Simulation",
        color: "text-[var(--hue-rose)]",
        border: "hover:border-[var(--hue-rose)]",
        description:
          "Simulation des flux de patients et de l'utilisation des ressources hospitalières pour évaluer scénarios, temps d'attente, taux d'occupation et stratégies organisationnelles.",
      },
      {
        title: "Optimisation sous Incertitude",
        tag: "Optimisation",
        color: "text-[var(--hue-amber)]",
        border: "hover:border-[var(--hue-amber)]",
        description:
          "Développement de modèles d'optimisation pour l'allocation des ressources, la planification et l'aide à la décision en tenant compte de l'incertitude et de l'évolution dynamique du système.",
      },
      {
        title: "Systèmes d'Aide à la Décision",
        tag: "Planification",
        color: "text-[var(--hue-cyan)]",
        border: "hover:border-[var(--hue-cyan)]",
        description:
          "Intégration des données, de la simulation et des résultats d'optimisation en recommandations opérationnelles pour les gestionnaires et décideurs de santé.",
      },
    ],
    visionEyebrow: "Vision de Recherche",
    visionTitle: "Des données hospitalières à l'aide à la décision",
    visionText:
      "L'objectif est de construire un cadre d'aide à la décision où les données hospitalières réelles alimentent en continu des modèles virtuels. Ces modèles servent à analyser les écarts de parcours, simuler des états futurs possibles, évaluer des scénarios de planification et soutenir les décisions d'allocation des ressources.",
    steps: [
      { number: "01", label: "Collecter les journaux d'événements" },
      { number: "02", label: "Analyser les parcours patients" },
      { number: "03", label: "Simuler les systèmes de soins" },
      { number: "04", label: "Optimiser les décisions" },
    ],
  },

  projects: {
    eyebrow: "Projets",
    titlePrefix: "Projets de Recherche,",
    titleHighlight: "d'Optimisation",
    titleSuffix: "et d'IA",
    intro:
      "Une sélection de projets de recherche, d'optimisation, de simulation, de machine learning et d'analytique de santé développés lors d'expériences académiques et industrielles.",
    items: [
      {
        title: "Jumeau Numérique en Santé",
        description:
          "Architecture de jumeau numérique pour les systèmes de santé intégrant parcours patients, process mining, simulation et optimisation.",
        technologies: ["Python", "Simulation", "Optimisation", "Process Mining"],
        gradient: "from-violet-400 to-sky-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Clustering des Parcours Patients",
        description:
          "Clustering des trajectoires patients à l'aide de mesures de similarité temporelles, basées sur les ressources et les activités pour l'analytique de santé.",
        technologies: ["Machine Learning", "Clustering", "Analytique de Santé", "Python"],
        gradient: "from-emerald-400 to-teal-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Optimisation de Bin Packing 2D",
        description:
          "Modèle et algorithmes d'optimisation pour le chargement de camions et de conteneurs développés lors de mon stage au Groupe Renault.",
        technologies: ["Recherche Opérationnelle", "Optimisation", "Gurobi", "CPLEX"],
        gradient: "from-orange-400 to-rose-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Process Mining pour la Santé",
        description:
          "Vérification de conformité et découverte des parcours patients à partir de journaux d'événements de santé via le process mining.",
        technologies: ["PM4Py", "Journaux d'Événements", "Conformité", "Python"],
        gradient: "from-cyan-400 to-sky-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Projets d'Optimisation Aéroportuaire",
        description:
          "Planification des atterrissages d'avions et allocation des comptoirs aéroportuaires sous incertitude et contraintes opérationnelles.",
        technologies: ["Optimisation Stochastique", "Planification", "Simulation", "Recherche Opérationnelle"],
        gradient: "from-pink-400 to-fuchsia-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Projets de Deep Learning",
        description:
          "Segmentation d'images, détection d'anomalies et projets de machine learning avec TensorFlow et PyTorch.",
        technologies: ["TensorFlow", "PyTorch", "Deep Learning", "Vision par Ordinateur"],
        gradient: "from-amber-300 to-orange-400",
        github: "https://github.com/stephanedexter",
      },
    ],
  },

  publications: {
    eyebrow: "Publications",
    titlePrefix: "Travaux de Recherche",
    titleHighlight: "& Contributions Scientifiques",
    intro:
      "Publications de recherche, communications scientifiques, projets d'optimisation et contributions scientifiques liés aux systèmes de santé, à la recherche opérationnelle et à la data science.",
    items: [
      {
        title: "Jumeau Numérique en Santé pour la Planification des Parcours Patients",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "Recherche Doctorale — Travail en cours",
        year: "2026",
        type: "Travail en cours",
        abstract:
          "Recherche doctorale en cours sur les jumeaux numériques pour les systèmes de santé, combinant process mining, simulation à événements discrets et optimisation pour la planification des parcours patients.",
        tags: ["Recherche Doctorale", "Jumeau Numérique", "Santé", "Optimisation"],
        bibtex:
          "@unpublished{metsanou2026digitaltwin,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Healthcare Digital Twin for Patient Pathway Planning},\n  note = {Recherche doctorale, travail en cours},\n  institution = {Universit\\'e de Tours},\n  year = {2026}\n}",
      },
      {
        title: "Optimisation du Bin Packing 2D pour Camions et Conteneurs",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "Mémoire de Master — Université de Toulouse III / ENAC",
        year: "2024",
        type: "Mémoire de Master",
        abstract:
          "Mémoire de master portant sur l'optimisation des problèmes de bin packing 2D pour des applications de chargement logistique.",
        tags: ["Mémoire de Master", "Bin Packing", "Optimisation", "Logistique"],
        bibtex:
          "@mastersthesis{metsanou2024binpacking,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Optimization of 2D Bin Packing for Trucks and Containers},\n  school = {Universit\\'e de Toulouse III / ENAC},\n  year = {2024}\n}",
      },
      {
        title: "Optimisation des Coûts dans la Chaîne Logistique",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "Mémoire de Master — IMSP",
        year: "2023",
        type: "Mémoire de Master",
        abstract:
          "Travail de recherche sur l'optimisation des coûts dans les chaînes logistiques via des méthodes de recherche opérationnelle.",
        tags: ["Chaîne Logistique", "Optimisation", "Recherche Opérationnelle"],
        bibtex:
          "@mastersthesis{metsanou2023supplychain,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Cost Optimization in Supply Chain},\n  school = {IMSP},\n  year = {2023}\n}",
      },
      {
        title: "ROADEF 2024 & PGMO 2024",
        authors: "Participant",
        venue: "Conférences Scientifiques",
        year: "2024",
        type: "Participation à une Conférence",
        abstract:
          "Participation à des événements scientifiques liés à la recherche opérationnelle, l'optimisation et l'aide à la décision.",
        tags: ["Conférence", "ROADEF", "PGMO", "Optimisation"],
        bibtex:
          "@misc{metsanou2024roadefpgmo,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {ROADEF 2024 \\& PGMO 2024},\n  howpublished = {Participation \\`a une conf\\'erence},\n  year = {2024}\n}",
      },
    ],
  },

  certifications: {
    eyebrow: "Certifications",
    titlePrefix: "Certifications",
    titleHighlight: "Professionnelles",
    titleSuffix: "& Formations",
    intro:
      "Certifications et formations professionnelles en data science, intelligence artificielle, optimisation et analytique.",
    items: [
      {
        title: "Google Data Analytics Professional Certificate",
        organization: "Google",
        description:
          "Programme professionnel de 8 cours couvrant tout le cycle de l'analyse de données : poser les bonnes questions, nettoyer et traiter les données, analyser, puis communiquer les résultats par la visualisation — avec tableurs, SQL, R et Tableau.",
        gradient: "from-sky-400 to-cyan-300",
        verify: "https://coursera.org/verify/professional-cert/WLOQM2N8MQ4S",
        pdf: "/certificates/google-data-analytics.pdf",
        issued: "Sept. 2024",
        skills: ["SQL", "R", "Tableau", "Tableurs", "Nettoyage de données"],
      },
      {
        title: "PwC Data Analysis & Presentation Skills",
        organization: "PwC",
        description:
          "Spécialisation de 5 cours sur la prise de décision par la donnée : résolution de problèmes métier avec Excel, visualisation avancée, et construction de présentations qui transforment l'analyse en récit clair et convaincant.",
        gradient: "from-amber-300 to-orange-400",
        verify: "https://coursera.org/verify/specialization/HW9MCLZWLTVX",
        pdf: "/certificates/pwc-data-analysis.pdf",
        issued: "Janv. 2023",
        skills: ["Excel", "Analytique Métier", "Visualisation de données", "Data Storytelling"],
      },
      {
        title: "Learn to Program: The Fundamentals",
        organization: "University of Toronto",
        description:
          "Cours d'introduction aux fondamentaux de la programmation en Python — fonctions, boucles, récursivité et décomposition de problèmes — enseigné par le Department of Computer Science.",
        gradient: "from-emerald-400 to-teal-400",
        verify: "https://coursera.org/verify/PCWAGFBVSC7R",
        pdf: "/certificates/learn-to-program-fundamentals.pdf",
        issued: "Fév. 2023",
        skills: ["Python", "Fondamentaux de programmation", "Résolution de problèmes"],
      },
      {
        title: "Deep Learning with PyTorch: Image Segmentation",
        organization: "Coursera Project Network",
        description:
          "Projet guidé de construction et d'entraînement d'un modèle de deep learning pour la segmentation d'images avec le framework PyTorch.",
        gradient: "from-orange-400 to-rose-400",
        verify: "https://coursera.org/verify/2LF0YM0HCNSO",
        pdf: "/certificates/deep-learning-pytorch-image-segmentation.pdf",
        issued: "Oct. 2024",
        skills: ["PyTorch", "CNN", "Segmentation d'images"],
      },
    ],
  },

  demos: {
    eyebrow: "Démos Interactives",
    titlePrefix: "Visualisations",
    titleHighlight: "& Démos de Recherche",
    intro:
      "Démonstrations interactives et analyses visuelles liées aux systèmes de santé, à la simulation, au clustering et à l'optimisation.",
    dashboard1Title: "Tableau de Bord des Flux Patients",
    dashboard1Desc: "Volume hebdomadaire de patients dans le système de santé simulé.",
    dashboard2Title: "Évolution du Temps d'Attente",
    dashboard2Desc: "Évolution du temps d'attente moyen dans le parcours simulé.",
    chartDayLabel: "Jour",
    chartPatientsLabel: "Patients",
    chartWaitingLabel: "Temps d'attente moyen (h)",
    items: [
      {
        slug: "patient-pathway-clustering",
        title: "Clustering des Parcours Patients",
        description:
          "Visualisation interactive du clustering des patients basé sur les activités, ressources et trajectoires temporelles.",
        longDescription:
          "Cette démo regroupe des trajectoires de patients simulées en clusters à l'aide de mesures de similarité temporelles, basées sur les ressources et les activités. Chaque cluster représente un schéma de soins distinct — par exemple, des patients avec des séjours courts et peu de ressources par rapport à des patients suivant des parcours plus longs et multi-services. L'exploration des clusters aide à identifier les trajectoires atypiques pouvant indiquer des goulots d'étranglement ou des problèmes de coordination des soins.",
        gradient: "from-violet-400 to-sky-400",
        tags: ["Clustering", "Santé", "Machine Learning"],
        metrics: [
          { label: "Trajectoires analysées", value: "1 240" },
          { label: "Clusters identifiés", value: "5" },
          { label: "Score de silhouette moyen", value: "0,61" },
        ],
      },
      {
        slug: "healthcare-digital-twin",
        title: "Jumeau Numérique en Santé",
        description:
          "Représentation orientée simulation des systèmes de santé intégrant flux de patients et ressources.",
        longDescription:
          "Une représentation simplifiée d'un jumeau numérique pour une unité hospitalière, combinant une simulation à événements discrets des flux de patients avec des indicateurs d'occupation des ressources. Le modèle réagit aux variations des taux d'arrivée des patients et de la disponibilité des ressources, offrant un bac à sable pour tester des scénarios « et si » — comme l'ajout de lits ou la réaffectation du personnel — avant d'appliquer des changements dans le système réel.",
        gradient: "from-emerald-400 to-teal-400",
        tags: ["Jumeau Numérique", "Simulation", "Optimisation"],
        metrics: [
          { label: "Lits simulés", value: "48" },
          { label: "Taux d'occupation moyen", value: "78 %" },
          { label: "Scénarios évalués", value: "12" },
        ],
      },
      {
        slug: "process-mining-explorer",
        title: "Explorateur de Process Mining",
        description: "Exploration des journaux d'événements patients et visualisations de conformité.",
        longDescription:
          "Cet explorateur découvre le modèle réel du parcours patient directement à partir des journaux d'événements, puis vérifie la conformité des traces individuelles des patients par rapport au parcours clinique attendu. Les écarts sont mis en évidence afin que les exceptions récurrentes — étapes manquées, réordonnancements inattendus, attentes prolongées — deviennent visibles et exploitables pour l'amélioration des processus.",
        gradient: "from-orange-400 to-rose-400",
        tags: ["Process Mining", "Journaux d'Événements", "Conformité"],
        metrics: [
          { label: "Événements traités", value: "18 500" },
          { label: "Variantes de processus", value: "34" },
          { label: "Taux de conformité", value: "82 %" },
        ],
      },
      {
        slug: "hospital-resource-dashboard",
        title: "Tableau de Bord des Ressources Hospitalières",
        description:
          "Tableaux de bord interactifs pour l'occupation, les temps d'attente et l'analyse de l'utilisation des ressources.",
        longDescription:
          "Un tableau de bord opérationnel résumant l'occupation, les temps d'attente et l'utilisation du personnel/des ressources sur une semaine simulée. Conçu comme un outil d'aide à la décision pour les gestionnaires de santé, il met en évidence les périodes et ressources les plus sollicitées afin de prioriser les décisions de planification.",
        gradient: "from-cyan-400 to-sky-400",
        tags: ["Tableau de Bord", "Analytique", "Santé"],
        metrics: [
          { label: "Ressources suivies", value: "9" },
          { label: "Jour de pointe", value: "Vendredi" },
          { label: "Temps d'attente moyen", value: "4,2 h" },
        ],
      },
    ],
  },

  blog: {
    eyebrow: "Blog",
    titlePrefix: "Articles",
    titleHighlight: "Scientifiques",
    titleSuffix: "& Réflexions",
    intro:
      "Réflexions, résultats de recherche et articles techniques sur l'optimisation, les systèmes de santé, la simulation, le process mining et la data science.",
    articles: [
      {
        slug: "digital-twins-healthcare-systems",
        title: "Les Jumeaux Numériques pour les Systèmes de Santé",
        category: "Santé",
        readTime: "8 min de lecture",
        description:
          "Comment les jumeaux numériques peuvent soutenir la planification des parcours patients, la simulation en santé et la prise de décision opérationnelle.",
        gradient: "from-violet-400 to-sky-400",
        content: [
          "Un jumeau numérique est une représentation virtuelle d'un système réel, continuellement alimentée par les données de son équivalent physique. En santé, cette idée prend une dimension particulière : plutôt que de modéliser une seule machine ou un seul processus, un jumeau numérique en santé doit représenter les patients, le personnel, les lits, les équipements et les parcours en constante évolution qui les relient.",
          "La valeur d'un tel jumeau vient de la fermeture de la boucle entre observation et décision. Les journaux d'événements extraits des systèmes d'information hospitaliers décrivent ce qui s'est réellement passé pour les patients — quel service ils ont visité, combien de temps ils ont attendu, quelles ressources ont été utilisées. Un jumeau numérique utilise ces données pour maintenir à jour un modèle de simulation du système, afin que le système virtuel se comporte comme un miroir fidèle du système réel.",
          "Une fois ce miroir en place, il devient possible de poser des questions « et si » en toute sécurité : que se passe-t-il pour les temps d'attente si l'on ajoute deux lits aux urgences ? Quel est l'impact de la réaffectation d'une infirmière d'un service à un autre pendant un poste donné ? Comme ces questions sont d'abord traitées en simulation, les gestionnaires hospitaliers peuvent évaluer les conséquences d'une décision avant d'engager de réelles ressources.",
          "Construire un jumeau numérique en santé crédible nécessite de réunir plusieurs disciplines : le process mining pour découvrir les parcours réels à partir des données, la simulation à événements discrets pour reproduire la dynamique du système, et l'optimisation pour rechercher la meilleure configuration des ressources sous contraintes opérationnelles. Ma recherche doctorale porte précisément sur cette intégration, avec un accent particulier sur la gestion de l'incertitude inhérente aux flux de patients.",
          "L'objectif à long terme est un cadre d'aide à la décision où les gestionnaires hospitaliers peuvent surveiller en continu les écarts entre parcours planifiés et observés, simuler l'effet d'actions correctives, et recevoir des recommandations issues de l'optimisation — transformant des données brutes d'événements en informations concrètes et exploitables.",
        ],
      },
      {
        slug: "patient-pathway-clustering-process-mining",
        title: "Clustering des Parcours Patients par Process Mining",
        category: "Process Mining",
        readTime: "10 min de lecture",
        description:
          "Combiner journaux d'événements, informations temporelles et utilisation des ressources pour le clustering des trajectoires patients.",
        gradient: "from-emerald-400 to-teal-400",
        content: [
          "Tous les patients ne suivent pas le même parcours dans un système de santé, même lorsqu'ils sont traités pour des conditions proches. Le clustering des trajectoires patients permet de structurer cette diversité, en regroupant les patients dont les parcours partagent des caractéristiques similaires afin que chaque groupe puisse être analysé, surveillé et planifié plus efficacement.",
          "Le point de départ est le journal d'événements : un enregistrement chronologique des activités traversées par chaque patient, généralement extrait d'un système d'information hospitalier. À partir de ce journal, on peut dériver plusieurs familles de caractéristiques — quelles activités se sont produites et dans quel ordre, combien de temps a duré chaque étape, et quelles ressources (lits, personnel, équipements) ont été mobilisées.",
          "Combiner des mesures de similarité temporelles, basées sur les activités et sur les ressources donne une image plus complète d'un parcours que n'importe quelle dimension prise isolément. Deux patients peuvent visiter la même séquence de services, mais l'un peut subir de longues attentes tandis que l'autre progresse rapidement — une différence qui n'apparaît que lorsque l'information temporelle est intégrée à la comparaison.",
          "Une fois les trajectoires regroupées, chaque groupe peut être interprété en termes cliniques et opérationnels : un cluster de parcours courts et peu gourmands en ressources correspond généralement à des cas de routine, tandis qu'un cluster de parcours longs et multi-services indique souvent des cas complexes méritant une surveillance plus étroite. Les trajectoires atypiques qui ne s'intègrent bien à aucun cluster sont souvent les plus intéressantes du point de vue de la qualité des soins, car elles peuvent révéler des problèmes de coordination ou des complications inhabituelles.",
          "Cette approche de clustering s'intègre directement dans le cadre plus large du jumeau numérique : en mettant à jour en continu les clusters à mesure que de nouvelles données d'événements arrivent, il devient possible de détecter des évolutions dans la population de patients traités et d'adapter la planification des ressources en conséquence.",
        ],
      },
      {
        slug: "optimization-under-uncertainty-healthcare",
        title: "Optimisation sous Incertitude en Santé",
        category: "Optimisation",
        readTime: "7 min de lecture",
        description:
          "Utiliser l'optimisation stochastique et la simulation pour l'allocation des ressources et la planification en santé.",
        gradient: "from-orange-400 to-rose-400",
        content: [
          "L'allocation des ressources en santé est rarement un problème déterministe. Les arrivées de patients fluctuent, la durée et la gravité d'un séjour sont incertaines a priori, et la disponibilité du personnel varie d'un poste à l'autre. Les modèles d'optimisation qui ignorent cette incertitude produisent souvent des plans qui semblent efficaces sur le papier mais performent mal dès que la réalité s'écarte du cas moyen sur lequel ils ont été construits.",
          "L'optimisation stochastique répond à ce problème en intégrant explicitement l'incertitude dans la prise de décision, plutôt que d'optimiser pour un unique scénario « attendu ». Au lieu de se demander « quelle est la meilleure allocation statique de lits », la question devient « quelle allocation performe bien sur l'ensemble des scénarios de demande plausibles que nous pourrions réellement observer ».",
          "Une façon pratique d'explorer cet ensemble consiste à combiner optimisation et simulation à événements discrets. La simulation génère de nombreux futurs plausibles à partir de la variabilité historique des arrivées, des durées de traitement et de l'utilisation des ressources ; l'optimisation recherche ensuite des décisions — niveaux de personnel, allocation des lits, règles de planification — qui performent de façon robuste sur l'ensemble de ces futurs, plutôt que d'être finement ajustées à une seule trajectoire moyenne.",
          "Cette approche combinée simulation-optimisation est particulièrement pertinente pour des problèmes comme la planification des blocs opératoires, la gestion des plannings du personnel soignant et la planification de la capacité des urgences, où le coût d'une erreur (attente des patients, épuisement du personnel, procédures annulées) est élevé et où l'incertitude sous-jacente ne peut réalistement pas être supprimée.",
          "Dans mes recherches sur les jumeaux numériques en santé, l'optimisation sous incertitude est la composante qui transforme un modèle de simulation descriptif en un véritable outil d'aide à la décision prescriptif — qui ne se contente pas de montrer ce qui pourrait arriver, mais recommande quoi faire.",
        ],
      },
      {
        slug: "discrete-event-simulation-patient-flows",
        title: "Simulation à Événements Discrets pour les Flux de Patients",
        category: "Simulation",
        readTime: "6 min de lecture",
        description:
          "Évaluation par simulation des systèmes de santé et des stratégies de gestion des flux de patients.",
        gradient: "from-pink-400 to-fuchsia-400",
        content: [
          "La simulation à événements discrets (SED) modélise un système comme une séquence d'événements survenant à des instants précis — l'arrivée d'un patient, la libération d'un lit, la fin d'une procédure — plutôt que comme un processus continu. Cela la rend particulièrement adaptée aux systèmes de santé, où les flux de patients sont naturellement structurés autour de telles transitions discrètes entre activités et ressources.",
          "Un modèle SED d'une unité hospitalière représente généralement les patients comme des entités se déplaçant à travers un réseau d'activités (triage, consultation, examens diagnostiques, traitement, sortie), entrant en concurrence pour des ressources partagées (lits, personnel, équipements) tout au long du parcours. L'aléa est introduit via des distributions de probabilité calibrées sur des données historiques : temps entre arrivées, durées de service, et probabilité de suivre un parcours de soins plutôt qu'un autre.",
          "Une fois calibré et validé par rapport à des données réelles observées, un tel modèle devient un laboratoire pour tester des changements opérationnels sans perturber le système réel. Des questions comme « comment les temps d'attente évolueraient-ils si le triage était doté différemment aux heures de pointe » ou « quel est l'effet d'un nouveau parcours accéléré pour les cas mineurs » peuvent être répondues en exécutant la simulation sous la configuration modifiée et en comparant les indicateurs de performance clés.",
          "La force de la SED réside dans sa capacité à capturer les interactions et les effets de file d'attente difficiles à anticiper par la seule intuition — un petit changement dans une partie du système peut avoir des répercussions non évidentes ailleurs, et la simulation rend ces effets visibles avant qu'ils ne soient subis par de vrais patients et le personnel.",
          "Dans le cadre des jumeaux numériques en santé, la SED constitue le cœur dynamique du modèle : le mécanisme par lequel les schémas historiques découverts par le process mining sont transformés en une représentation vivante pouvant être testée et optimisée.",
        ],
      },
      {
        slug: "machine-learning-healthcare-analytics",
        title: "Machine Learning pour l'Analytique de Santé",
        category: "Machine Learning",
        readTime: "9 min de lecture",
        description: "Applications du machine learning et de l'analytique prédictive aux opérations de santé.",
        gradient: "from-cyan-400 to-sky-400",
        content: [
          "Au-delà de la simulation et de l'optimisation, le machine learning apporte un ensemble d'outils complémentaires à l'analytique de santé : des modèles qui apprennent des schémas directement à partir de données historiques pour soutenir des tâches de prédiction, de classification et de détection d'anomalies difficiles à spécifier par des règles explicites.",
          "Les modèles prédictifs sont couramment utilisés pour anticiper les flux de patients — par exemple, prévoir le nombre d'admissions dans les heures ou jours à venir afin d'ajuster le personnel et l'allocation des lits de manière proactive plutôt que réactive. Des techniques similaires permettent d'estimer la durée de séjour prévue d'un patient nouvellement admis, ce qui alimente directement la planification des capacités.",
          "Les modèles de classification jouent un rôle dans le triage et la stratification des risques, aidant à repérer les patients dont le profil suggère un risque plus élevé de complications ou de séjours prolongés, afin de prioriser l'attention clinique et les ressources en conséquence. Les techniques de clustering, détaillées dans un article dédié au clustering des parcours patients, apportent un complément non supervisé — regroupant patients ou trajectoires sans nécessiter d'étiquettes prédéfinies.",
          "La détection d'anomalies est particulièrement utile pour la surveillance opérationnelle : identifier des schémas inhabituels dans l'utilisation des ressources, des pics inattendus dans certaines activités, ou des écarts par rapport aux parcours de soins habituels pouvant justifier une investigation. Les systèmes de santé générant des données en continu, ces modèles peuvent être intégrés à des tableaux de bord de surveillance pour des alertes quasi temps réel.",
          "Dans un jumeau numérique en santé intégré, les modèles de machine learning agissent comme une couche d'information supplémentaire qui complète le process mining et la simulation — fournissant prévisions et indicateurs de risque qui alimentent les modèles d'optimisation lors des décisions d'allocation de ressources rares.",
        ],
      },
      {
        slug: "conformance-checking-patient-pathways",
        title: "Vérification de Conformité des Parcours Patients",
        category: "Process Mining",
        readTime: "11 min de lecture",
        description:
          "Analyser les écarts entre parcours patients théoriques et observés à l'aide de techniques de process mining.",
        gradient: "from-amber-300 to-orange-400",
        content: [
          "Les parcours cliniques sont généralement conçus autour d'une séquence théorique et idéalisée d'étapes — un protocole de soins décrivant ce qui devrait arriver à un patient présentant une condition donnée. En pratique, les parcours réels des patients suivent rarement cette séquence idéalisée à la lettre : des étapes sont omises, réordonnées, répétées ou prolongées en raison de contraintes de ressources, de jugement clinique ou de complications imprévues.",
          "La vérification de conformité (conformance checking) est la famille de techniques de process mining dédiée à mesurer et expliquer l'écart entre un modèle de processus théorique et les traces réellement observées dans les journaux d'événements. Plutôt que de supposer que le modèle est correct et que les données sont du bruit, la vérification de conformité traite les écarts comme un signal qui mérite d'être étudié en tant que tel.",
          "Les techniques courantes de vérification de conformité alignent chaque trace observée sur le modèle de référence pour identifier précisément où et comment elle s'en écarte — une activité supplémentaire a été réalisée, une activité attendue a été omise, ou l'ordre de deux activités a été inversé. L'agrégation de ces alignements sur de nombreux patients révèle des schémas d'écarts récurrents plutôt que des anomalies isolées.",
          "Ces schémas récurrents sont souvent très informatifs du point de vue organisationnel. Une étape systématiquement omise pour un sous-ensemble de patients peut indiquer un goulot d'étranglement de ressources, une ambiguïté du protocole, ou une adaptation clinique légitime qui devrait être formellement intégrée dans une version mise à jour du parcours.",
          "Dans le cadre des jumeaux numériques en santé, la vérification de conformité referme une boucle de rétroaction essentielle : elle compare en continu le modèle de référence du jumeau à ce qui se passe réellement dans le système physique, révélant les moments où le modèle lui-même doit être révisé pour rester une représentation fidèle des soins délivrés.",
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    titlePrefix: "Entrons en",
    titleHighlight: "Contact",
    intro:
      "Ouvert aux collaborations de recherche, opportunités académiques, projets d'optimisation et discussions sur l'analytique de santé.",
    infoTitle: "Coordonnées",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    linkedinValue: "Voir le profil",
    githubLabel: "GitHub",
    locationLabel: "Localisation",
    locationValue: "Tours, France",
    formTitle: "Envoyer un Message",
    namePlaceholder: "Votre nom",
    emailPlaceholder: "Votre email",
    messagePlaceholder: "Votre message",
    sendMessage: "Envoyer",
    successMessage: "Message envoyé avec succès ✅",
    errorMessage: "Une erreur est survenue. Merci de réessayer.",
  },
};

export default fr;
