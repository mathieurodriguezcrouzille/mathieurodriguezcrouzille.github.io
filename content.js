/* =====================================================================
   CONTENU DU SITE — c'est le SEUL fichier à modifier pour mettre à jour
   le site. Chaque texte existe en deux versions : { fr: "...", en: "..." }.
   Dates au format "AAAA-MM" (ou "AAAA"). end: null = en cours.
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Mathieu Rodriguez--Crouzille",
    monogram: "MRC",
    photo: "assets/photo.jpg",
    tagline: {
      fr: ["Penser", "autrement.", "Construire", "autrement."],
      en: ["Think", "differently.", "Build", "differently."]
    },
    headline: {
      fr: "Finance · Affaires publiques · Gouvernance européenne",
      en: "Finance · Public Affairs · European Governance"
    },
    intro: {
      fr: "Étudiant à l'EM Normandie et à Sciences Po Grenoble, je travaille à la croisée de la finance, de l'économie et de la décision publique.",
      en: "Student at EM Normandie and Sciences Po Grenoble, working at the crossroads of finance, economics and public decision-making."
    },
    location: { fr: "Paris, Île-de-France", en: "Paris, France" },
    email: "rodriguezcrouzillemathieu@gmail.com",
    phone: "06 95 47 11 97",
    phoneIntl: "+33695471197",
    linkedin: "https://www.linkedin.com/in/mathieu-rodriguez-crouzille-b69b1b297",
    // Laisser vide ("") pour masquer le bouton. Ajouter un CV anglais : renseigner cv.en.
    cv: { fr: "documents/CV-Mathieu-Rodriguez-Crouzille.pdf", en: "documents/CV-Mathieu-Rodriguez-Crouzille.pdf" },
    cvLabel: { fr: "Télécharger le CV", en: "Download CV (French)" }
  },

  about: {
    fr: [
      "Inscrit en Programme Grande École à l'EM Normandie (MSc Banking, Finance & Fintech) et en Master Gouvernance européenne à Sciences Po Grenoble, je cherche à comprendre comment les décisions publiques façonnent les marchés et les entreprises, et l'inverse.",
      "De la trésorerie de BNP Paribas aux équipes de direction de CMP Group, puis à l'agence d'influence Bazaille Consulting, j'ai appris à analyser, à convaincre et à négocier. En tant que trésorier et responsable des partenariats au Parlement des étudiants, je mets ces compétences au service de projets collectifs.",
      "Je m'oriente vers la négociation, les affaires publiques et le conseil stratégique : des métiers où il faut penser autrement pour construire autrement."
    ],
    en: [
      "Enrolled in EM Normandie's Grande École programme (MSc in Banking, Finance & Fintech) and in the Master in European Governance at Sciences Po Grenoble, I aim to understand how public decisions shape markets and companies, and vice versa.",
      "From BNP Paribas' treasury department to CMP Group's management teams and the influence agency Bazaille Consulting, I have learned to analyse, persuade and negotiate. As treasurer and head of partnerships at the Parlement des étudiants, I put these skills to work for collective projects.",
      "I am heading towards negotiation, public affairs and strategic consulting: fields where you have to think differently in order to build differently."
    ]
  },

  strengths: [
    {
      title: { fr: "Négociation & persuasion", en: "Negotiation & persuasion" },
      text: {
        fr: "Recherche et négociation de partenariats et de subventions pour quatre associations étudiantes ; goût affirmé pour le débat et la prise de parole.",
        en: "Sourcing and negotiating partnerships and grants for four student organisations; a strong taste for debate and public speaking."
      }
    },
    {
      title: { fr: "Analyse & regard critique", en: "Analysis & critical thinking" },
      text: {
        fr: "Études comparatives et analyses sectorielles pour des clients ; mémoire de 90 pages, noté 16,5/20, comparant le modèle économique français aux grandes puissances.",
        en: "Comparative studies and sector analyses for clients; a 90-page thesis, graded 16.5/20, comparing the French economic model with major world economies."
      }
    },
    {
      title: { fr: "Rigueur & persévérance", en: "Rigour & perseverance" },
      text: {
        fr: "Sept années de voile en compétition : sang-froid, exigence et goût de l'effort, que j'applique à chaque projet.",
        en: "Seven years of competitive sailing: composure, high standards and resilience, applied to every project."
      }
    },
    {
      title: { fr: "Adaptabilité & sens du contact", en: "Adaptability & people skills" },
      text: {
        fr: "Banque, import-export, communication, conseil, événementiel haut de gamme : des univers variés qui m'ont appris à m'intégrer vite et à écouter.",
        en: "Banking, import-export, communications, consulting, high-end events: varied environments that taught me to adapt quickly and to listen."
      }
    }
  ],

  // Ikigai : les quatre dimensions, leurs intersections et le centre.
  ikigai: {
    center: { fr: ["Négociation", "& politique"], en: ["Negotiation", "& politics"] },
    circles: [
      {
        key: "love",
        label: { fr: "Ce que j'aime", en: "What I love" },
        items: {
          fr: ["Apprendre", "Lire", "Former et transmettre", "Économie & finance", "Pouvoir et décision", "Sport", "Culture"],
          en: ["Learning", "Reading", "Training others", "Economics & finance", "Power and decision-making", "Sport", "Culture"]
        }
      },
      {
        key: "good",
        label: { fr: "Ce en quoi je suis bon", en: "What I am good at" },
        items: {
          fr: ["Écoute", "Prise de parole", "Esprit analytique", "Esprit critique", "Curiosité", "Ambition", "Rapidité d'exécution"],
          en: ["Listening", "Public speaking", "Analytical mind", "Critical thinking", "Curiosity", "Ambition", "Fast execution"]
        }
      },
      {
        key: "world",
        label: { fr: "Ce dont le monde a besoin", en: "What the world needs" },
        items: {
          fr: ["Économie", "Politique", "Dialogue et compromis", "Décisions publiques éclairées", "Pédagogie économique", "Confiance dans les institutions"],
          en: ["Economics", "Politics", "Dialogue and compromise", "Well-informed public decisions", "Making economics understandable", "Trust in institutions"]
        }
      },
      {
        key: "paid",
        label: { fr: "Ce pour quoi je peux être payé", en: "What I can be paid for" },
        items: {
          fr: ["Analyse", "Aide à la décision", "Négociation", "Persuasion", "Prise de parole", "Leadership", "Regard critique"],
          en: ["Analysis", "Decision support", "Negotiation", "Persuasion", "Public speaking", "Leadership", "Critical review"]
        }
      }
    ],
    overlaps: [
      { key: "passion",    label: { fr: "Passion",    en: "Passion" },    items: { fr: ["Débat", "Croissance intellectuelle", "Pensée stratégique"], en: ["Debating", "Intellectual growth", "Strategic thinking"] } },
      { key: "mission",    label: { fr: "Mission",    en: "Mission" },    items: { fr: ["Influence", "Négociation"], en: ["Influence", "Negotiation"] } },
      { key: "profession", label: { fr: "Profession", en: "Profession" }, items: { fr: ["Leadership", "Conseil stratégique", "Négociation"], en: ["Leadership", "Strategic consulting", "Negotiation"] } },
      { key: "vocation",   label: { fr: "Vocation",   en: "Vocation" },   items: { fr: ["Affaires publiques", "Influence"], en: ["Public affairs", "Influence"] } }
    ]
  },

  skills: [
    {
      category: { fr: "Finance & économie", en: "Finance & economics" },
      items: {
        fr: ["Finance d'entreprise", "Trade finance", "Trésorerie", "Analyse sectorielle", "Études comparatives", "Commerce international (Incoterms)"],
        en: ["Corporate finance", "Trade finance", "Treasury", "Sector analysis", "Comparative studies", "International trade (Incoterms)"]
      }
    },
    {
      category: { fr: "Affaires publiques & influence", en: "Public affairs & influence" },
      items: {
        fr: ["Négociation", "Stratégie d'influence", "Plan de communication", "Relations presse", "Rédaction d'articles", "Prise de parole"],
        en: ["Negotiation", "Influence strategy", "Communication planning", "Press relations", "Article writing", "Public speaking"]
      }
    },
    {
      category: { fr: "Gestion & pilotage", en: "Management" },
      items: {
        fr: ["Trésorerie associative", "Partenariats & subventions", "Gestion de projet", "Sourcing & achats"],
        en: ["Non-profit treasury", "Partnerships & grants", "Project management", "Sourcing & purchasing"]
      }
    },
    {
      category: { fr: "Numérique", en: "Digital" },
      items: {
        fr: ["Création de site web", "E-commerce", "Montage vidéo", "PIM"],
        en: ["Website building", "E-commerce", "Video editing", "PIM"]
      }
    }
  ],

  experience: [
    {
      role: { fr: "Stagiaire relations presse & médias", en: "Media Public Relations Intern" },
      org: "Bazaille Consulting",
      place: { fr: "Paris", en: "Paris" },
      start: "2026-04", end: "2026-07",
      summary: {
        fr: "Agence de communication et d'influence : stratégies d'influence, relations presse et accompagnement médiatique.",
        en: "Communications and influence agency: influence strategies, press relations and media coaching."
      },
      details: {
        fr: [
          "Développement de stratégies d'influence et élaboration de plans de communication",
          "Rédaction d'articles pour la presse, notamment Paris Match",
          "Réalisation de dossiers de presse",
          "Préparation et accompagnement d'interventions télévisées et radiophoniques"
        ],
        en: [
          "Developed influence strategies and built communication plans",
          "Wrote articles for the press, including Paris Match",
          "Produced press kits",
          "Prepared and supported television and radio appearances"
        ]
      },
      tags: { fr: ["Influence", "Relations presse", "Rédaction"], en: ["Influence", "Press relations", "Writing"] }
    },
    {
      role: { fr: "Conseil et accompagnement d'entreprises", en: "Business advisory" },
      org: { fr: "Auto-entrepreneur", en: "Self-employed" },
      place: { fr: "Paris", en: "Paris" },
      start: "2023-12", end: null,
      summary: {
        fr: "Missions d'accompagnement pour des entreprises clientes, avec un regard extérieur sur leur activité.",
        en: "Advisory assignments for client companies, bringing an outside perspective on their operations."
      },
      details: {
        fr: [
          "Inventaires ciblés suivis d'un rapport et d'axes d'amélioration, mis en œuvre avec le client",
          "Études comparatives pour sélectionner les solutions répondant aux besoins, dans le budget défini",
          "Analyse de secteur pour éclairer les décisions des dirigeants"
        ],
        en: [
          "Targeted inventories followed by a report and improvement plan, implemented with the client",
          "Comparative studies to select solutions that met needs within a set budget",
          "Sector analysis to inform management decisions"
        ]
      },
      tags: { fr: ["Analyse", "Conseil"], en: ["Analysis", "Consulting"] }
    },
    {
      role: { fr: "Stagiaire auprès de la direction", en: "Management Intern" },
      org: "CMP Group",
      place: { fr: "Le Blanc-Mesnil", en: "Le Blanc-Mesnil" },
      start: "2024-05", end: "2024-07",
      summary: {
        fr: "ETI internationale d'import-export : parcours en rotation dans quatre services, y compris pour la filiale La Chaise Longue (80 magasins en Europe).",
        en: "International import-export group: rotation across four departments, including for its subsidiary La Chaise Longue (80 stores in Europe)."
      },
      details: {
        fr: [
          "Achats : sourcing, réévaluation de prix et signature de commandes fournisseurs",
          "Marketing : production de contenus vidéo pour les réseaux sociaux, formation interne au PIM",
          "Logistique : classification de conteneurs, contrôle des bons de commande et factures, transport maritime international",
          "Commerce : prise de commandes en showroom, par téléphone et par e-mail",
          "Pilotage du projet de ludification du site La Chaise Longue (étude d'offres et de gains), avec pour objectif +15 % de panier moyen"
        ],
        en: [
          "Purchasing: sourcing, price reassessment and signing supplier orders",
          "Marketing: social-media video content, internal PIM training",
          "Logistics: container classification, purchase-order and invoice checks, international shipping",
          "Sales: order taking in the showroom, by phone and by email",
          "Led the gamification project for La Chaise Longue's website (offer and gains analysis), targeting a 15% increase in average basket"
        ]
      },
      tags: { fr: ["Import-export", "E-commerce", "Gestion de projet"], en: ["Import-export", "E-commerce", "Project management"] }
    },
    {
      role: { fr: "Serveur, barman et maître d'hôtel", en: "Waiter, bartender & host" },
      org: "Area Box & Costanza",
      place: { fr: "Paris", en: "Paris" },
      start: "2024-05", end: null,
      summary: {
        fr: "En parallèle de mes études : événements, restaurants et hôtels haut de gamme.",
        en: "Alongside my studies: high-end events, restaurants and hotels."
      },
      details: {
        fr: [
          "Service, bar et accueil selon les besoins des clients",
          "Relation client exigeante, qui nourrit aussi ma curiosité pour de nombreux métiers"
        ],
        en: [
          "Service, bar and front-of-house according to client needs",
          "Demanding client relations that also feed my curiosity about many professions"
        ]
      },
      tags: []
    },
    {
      role: { fr: "Stage d'observation, trésorerie nationale", en: "Work-experience placement, national treasury" },
      org: "BNP Paribas",
      place: { fr: "Paris", en: "Paris" },
      start: "2020-02", end: "2020-02",
      summary: {
        fr: "Découverte du service de trésorerie au début de la crise de la Covid-19 : mesurer l'effet des événements mondiaux et géopolitiques sur les marchés financiers.",
        en: "Discovered the treasury department at the start of the Covid-19 crisis, witnessing how global and geopolitical events affect financial markets."
      },
      details: { fr: [], en: [] },
      tags: []
    }
  ],

  education: [
    {
      role: { fr: "Master Gouvernance européenne", en: "Master in European Governance" },
      org: "Sciences Po Grenoble — UGA",
      place: { fr: "Grenoble", en: "Grenoble" },
      start: "2026-10", end: "2028-06",
      summary: { fr: "Double cursus, en parallèle de l'EM Normandie.", en: "Dual degree, alongside EM Normandie." },
      details: { fr: [], en: [] }, tags: []
    },
    {
      role: { fr: "MSc Banking, Finance & Fintech", en: "MSc in Banking, Finance & Fintech" },
      org: "EM Normandie Business School",
      place: { fr: "Paris", en: "Paris" },
      start: "2023-09", end: "2028-06",
      summary: { fr: "Programme Grande École, parcours anglophone.", en: "Grande École programme, English-taught track." },
      details: { fr: [], en: [] }, tags: []
    },
    {
      role: { fr: "Certificat d'Études Politiques", en: "Certificate in Political Studies" },
      org: "Sciences Po Grenoble — UGA",
      place: { fr: "À distance", en: "Distance learning" },
      start: "2024-09", end: "2025-04",
      summary: { fr: "Mémoire consacré à la place de l'État dans l'économie française (voir ci-dessous).", en: "Thesis on the role of the State in the French economy (see below)." },
      details: { fr: [], en: [] }, tags: []
    },
    {
      role: { fr: "Baccalauréat général, spécialités mathématiques et physique-chimie", en: "French Baccalauréat, majors in Mathematics and Physics-Chemistry" },
      org: "Institut Montalembert",
      place: { fr: "Nogent-sur-Marne", en: "Nogent-sur-Marne" },
      start: "2023", end: "2023",
      summary: null,
      details: { fr: [], en: [] }, tags: []
    }
  ],

  thesis: {
    title: {
      fr: "La place de l'État dans l'économie française",
      en: "The Role of the State in the French Economy"
    },
    subtitle: {
      fr: "Évolution historique et perspectives actuelles comparées",
      en: "Historical evolution and comparative contemporary perspectives"
    },
    degree: { fr: "Mémoire — Certificat d'Études Politiques", en: "Thesis — Certificate in Political Studies" },
    institution: "Sciences Po Grenoble — UGA",
    year: "2024-2025",
    supervisor: "Yann Échinard",
    pages: 90,
    grade: { fr: "16,5/20", en: "16.5/20" },
    language: { fr: "Français", en: "French" },
    abstract: {
      fr: "Comment l'État français a-t-il construit sa place dans l'économie, et en quoi son modèle se distingue-t-il de celui des autres grandes puissances ? Ce mémoire retrace d'abord quatre siècles d'interventionnisme : le colbertisme et les manufactures royales, les politiques des deux Empires, les nationalisations et le Plan Monnet, les plans de relance des années 1970-1980, puis l'émergence de l'Union européenne. Il compare ensuite le modèle français à ceux de l'Allemagne, de l'Italie, de l'Espagne, des pays nordiques, des États-Unis, de la Chine et de la Russie. L'étude montre que l'État n'a jamais renoncé à son rôle d'accompagnateur de l'économie et de guide pour l'investissement, et que la France occupe une position hybride entre ces modèles. Elle ouvre sur un arbitrage d'actualité : renforcer les alliances supranationales ou investir en propre au nom de la compétitivité ?",
      en: "How did the French State build its role in the economy, and how does its model differ from those of other major powers? This thesis first traces four centuries of state intervention: Colbertism and the royal manufactures, the policies of the two Empires, nationalisations and the Monnet Plan, the stimulus plans of the 1970s and 1980s, and the rise of the European Union. It then compares the French model with those of Germany, Italy, Spain, the Nordic countries, the United States, China and Russia. The study shows that the State has never given up its role as a companion to the economy and a guide for investment, and that France holds a hybrid position between these models. It concludes on a current dilemma: should France strengthen supranational alliances, or invest on its own in the name of competitiveness?"
    },
    outline: {
      fr: [
        "Partie I — La construction historique d'un État interventionniste, du XVIe siècle à nos jours",
        "Partie II — La place de l'État dans les économies mondiales : modèles européens, extra-européens et modèle hybride français"
      ],
      en: [
        "Part I — The historical construction of an interventionist State, from the 16th century to the present",
        "Part II — The role of the State in world economies: European and non-European models, and France's hybrid model"
      ]
    },
    keywords: {
      fr: ["Interventionnisme", "Colbertisme", "Planification", "Politique industrielle", "Union européenne", "Économie comparée"],
      en: ["State intervention", "Colbertism", "Economic planning", "Industrial policy", "European Union", "Comparative economics"]
    },
    pdf: "documents/memoire-etat-economie-francaise.pdf"
  },

  involvement: [
    {
      role: { fr: "Vice-trésorier · Responsable « Partenariats & subventions »", en: "Vice-Treasurer · Head of Partnerships & Grants" },
      org: { fr: "Parlement des étudiants — Bureau national", en: "Parlement des étudiants — National Board" },
      text: { fr: "Pilotage de l'équipe chargée de financer les actions du réseau.", en: "Leading the team that funds the network's activities." }
    },
    {
      role: { fr: "Trésorier · Responsable des partenariats", en: "Treasurer · Head of Partnerships" },
      org: { fr: "Parlement des étudiants de la Sorbonne", en: "Parlement des étudiants — Sorbonne" },
      text: { fr: "Simulations parlementaires et conférences sur la politique, le droit et les enjeux de demain.", en: "Parliamentary simulations and conferences on politics, law and tomorrow's challenges." }
    },
    {
      role: { fr: "Création et gestion du site web", en: "Website creation and management" },
      org: { fr: "École du chat de Lamastre", en: "École du chat de Lamastre (animal shelter)" },
      text: { fr: "Engagement bénévole pour une association de protection animale.", en: "Volunteer work for an animal welfare association." }
    },
    // Engagements passés : past: true
    {
      past: true,
      role: { fr: "Trésorier · Responsable du pôle partenariat", en: "Treasurer · Head of Partnerships" },
      org: { fr: "Atlas — EM Normandie", en: "Atlas — EM Normandie" },
      text: { fr: "Gestion budgétaire et relations avec les partenaires de l'association.", en: "Budget management and partner relations for the association." }
    },
    {
      past: true,
      role: { fr: "Responsable des partenariats", en: "Head of Partnerships" },
      org: { fr: "Bel'EM — EM Normandie", en: "Bel'EM — EM Normandie" },
      text: { fr: "Association de voile du campus de Paris : représentation auprès des partenaires actuels et futurs.", en: "Sailing club of the Paris campus: representing the association to current and future partners." }
    }
  ],

  languages: [
    { name: { fr: "Français", en: "French" },  level: { fr: "Langue maternelle", en: "Native" } },
    { name: { fr: "Anglais",  en: "English" }, level: { fr: "B2 — certifié TOEIC", en: "B2 — TOEIC certified" } },
    { name: { fr: "Espagnol", en: "Spanish" }, level: { fr: "B2", en: "B2" } }
  ],

  interests: [
    { title: { fr: "Voile", en: "Sailing" },  text: { fr: "Sept ans de compétition.", en: "Seven years of competition." } },
    { title: { fr: "Musique", en: "Music" },  text: { fr: "Guitare et ukulélé.", en: "Guitar and ukulele." } },
    { title: { fr: "Voyages & culture", en: "Travel & culture" }, text: { fr: "Musées, sites historiques, découverte d'autres cultures.", en: "Museums, heritage sites, discovering other cultures." } }
  ]
};
