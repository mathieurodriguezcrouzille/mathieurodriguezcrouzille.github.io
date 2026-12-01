/* =====================================================================
   CONTENU DU SITE. C'est le SEUL fichier à modifier pour mettre à jour
   le site. Chaque texte existe en deux versions : { fr: "...", en: "..." }.
   Dates au format "AAAA-MM" (ou "AAAA"). end: null = en cours.
   ===================================================================== */

window.SITE = {
  profile: {
    name: "Mathieu Rodriguez--Crouzille",
    monogram: "MRC",
    photo: "assets/photo.jpg",
    tagline: {
      // Une entrée par ligne
      fr: ["Penser autrement.", "Construire différemment."],
      en: ["Think differently.", "Build another way."]
    },
    headline: {
      fr: "Finance · Affaires publiques · Gouvernance européenne",
      en: "Finance · Public Affairs · European Governance"
    },
    intro: {
      fr: "Étudiant en double cursus à l'EM Normandie et à Sciences Po Grenoble. Je m'intéresse à ce qui se joue entre les entreprises, les marchés et la décision publique.",
      en: "Dual-degree student at EM Normandie and Sciences Po Grenoble, interested in what happens where business, markets and public decision-making meet."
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
      "Je suis en double cursus, entre l'EM Normandie (Master of Science in Banking, Finance & Fintech) et Sciences Po Grenoble (Master en Gouvernance européenne). J'ai choisi ce double parcours parce que je veux comprendre comment les décisions politiques pèsent sur les entreprises et les marchés, et inversement.",
      "J'ai découvert la trésorerie chez BNP Paribas, l'import-export chez CMP Group, puis le monde des médias et de l'influence chez Bazaille Consulting. En parallèle, je gère la trésorerie et les partenariats du Parlement des étudiants, ce qui m'amène à négocier très régulièrement.",
      "Je me tourne aujourd'hui vers la négociation, les affaires publiques et le conseil stratégique."
    ],
    en: [
      "I am pursuing a dual degree at EM Normandie (Master of Science in Banking, Finance & Fintech) and Sciences Po Grenoble (Master in European Governance). I chose this path because I want to understand how political decisions affect companies and markets, and the other way round.",
      "I discovered treasury at BNP Paribas, import-export at CMP Group, then the world of media and influence at Bazaille Consulting. Alongside my studies, I run treasury and partnerships for the Parlement des étudiants, which means I negotiate on a regular basis.",
      "I am now heading towards negotiation, public affairs and strategic consulting."
    ]
  },

  // Double cursus : affiché en grand sous l'en-tête, avec l'avancement.
  masters: [
    {
      degree: { fr: "Master of Science in Banking, Finance & Fintech", en: "Master of Science in Banking, Finance & Fintech" },
      school: "EM Normandie Business School",
      short: "EM Normandie",
      detail: { fr: "Programme Grande École, parcours anglophone", en: "Grande École programme, English-taught track" },
      start: "2023-09", end: "2028-06"
    },
    {
      degree: { fr: "Master en Gouvernance européenne", en: "Master in European Governance" },
      school: "Sciences Po Grenoble (UGA)",
      short: "Sciences Po Grenoble",
      detail: { fr: "Suivi en parallèle de l'EM Normandie", en: "Taken alongside EM Normandie" },
      start: "2026-10", end: "2028-06"
    }
  ],

  // Frise du double cursus : une ligne par établissement.
  // note: true = libellé affiché sous la barre (barres courtes).
  // Dates au format "AAAA-MM" ou "AAAA-MM-JJ".
  timeline: [
    [
      { label: { fr: "EM Normandie", en: "EM Normandie" }, start: "2023-09", end: "2028-06", color: "navy" },
      { label: { fr: "TalTech, Estonie", en: "TalTech, Estonia" }, short: { fr: "TalTech, Estonie", en: "TalTech, Estonia" },
        start: "2025-08-25", end: "2026-01-15", color: "taltech", note: true }
    ],
    [
      { label: { fr: "Certificat d'Études Politiques", en: "Certificate in Political Studies" }, short: { fr: "CEP", en: "CEP" },
        start: "2024-09", end: "2025-04", color: "orange", note: true },
      { label: { fr: "Sciences Po Grenoble, master", en: "Sciences Po Grenoble, master's" }, short: { fr: "Sciences Po", en: "Sciences Po" },
        start: "2026-10", end: "2028-06", color: "orange" }
    ]
  ],

  // Secteurs explorés. icon : bank, ship, mic, compass
  sectors: [
    {
      icon: "mic",
      name: { fr: "Communication & influence", en: "Communications & influence" },
      org: "Bazaille Consulting", when: "2026",
      points: {
        fr: ["Articles pour la presse, dont Paris Match", "Dossiers de presse et plans de communication", "Préparation d'interventions TV et radio"],
        en: ["Articles for the press, including Paris Match", "Press kits and communication plans", "Preparing TV and radio appearances"]
      }
    },
    {
      icon: "compass",
      name: { fr: "Conseil aux entreprises", en: "Business advisory" },
      org: { fr: "Auto-entrepreneur", en: "Self-employed" }, when: { fr: "Depuis 2023", en: "Since 2023" },
      points: {
        fr: ["Études comparatives dans un budget donné", "Analyses de secteur", "Inventaires et plans d'amélioration"],
        en: ["Comparative studies within a set budget", "Sector analyses", "Inventories and improvement plans"]
      }
    },
    {
      icon: "ship",
      name: { fr: "Import-export & distribution", en: "Import-export & retail" },
      org: "CMP Group", when: "2024",
      points: {
        fr: ["Achats, logistique, marketing et vente", "Transport maritime et Incoterms", "Projet e-commerce visant +15\u00a0% de panier moyen"],
        en: ["Purchasing, logistics, marketing and sales", "Shipping and Incoterms", "E-commerce project targeting +15\u00a0% average basket"]
      }
    },
    {
      icon: "bank",
      name: { fr: "Banque & marchés", en: "Banking & markets" },
      org: "BNP Paribas", when: "2020",
      points: {
        fr: ["Service de trésorerie nationale", "Effets de la crise Covid-19 sur les marchés"],
        en: ["National treasury department", "Impact of the Covid-19 crisis on markets"]
      }
    }
  ],

  strengths: [
    {
      title: { fr: "Négociation & persuasion", en: "Negotiation & persuasion" },
      text: {
        fr: "Je cherche et négocie des partenariats et des subventions pour le Parlement des étudiants, comme je l'ai fait auparavant pour Atlas et Bel'EM. J'aime le débat et je suis à l'aise à l'oral.",
        en: "I find and negotiate partnerships and grants for the Parlement des étudiants, as I did before for Atlas and Bel'EM. I enjoy debating and I am comfortable speaking in public."
      }
    },
    {
      title: { fr: "Analyse & regard critique", en: "Analysis & critical thinking" },
      text: {
        fr: "Pour mes clients, je réalise des études comparatives et des analyses de secteur. Mon mémoire, noté 16,5/20, compare le modèle économique français à celui des grandes puissances.",
        en: "For my clients, I carry out comparative studies and sector analyses. My thesis, graded 16.5/20, compares the French economic model with those of the major powers."
      }
    },
    {
      title: { fr: "Rigueur & persévérance", en: "Rigour & perseverance" },
      text: {
        fr: "7 ans de voile en compétition m'ont appris à garder mon sang-froid et à aller au bout de ce que je commence.",
        en: "7 years of competitive sailing taught me to keep a cool head and to see things through."
      }
    },
    {
      title: { fr: "Adaptabilité & sens du contact", en: "Adaptability & people skills" },
      text: {
        fr: "Banque, import-export, communication, conseil, événementiel haut de gamme. Passer d'un univers à l'autre m'a appris à m'intégrer vite et à écouter avant d'agir.",
        en: "Banking, import-export, communications, consulting, high-end events. Moving between such different worlds taught me to fit in quickly and to listen before acting."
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
          "Pilotage du projet de ludification du site La Chaise Longue (étude d'offres et de gains), avec pour objectif +15\u00a0% de panier moyen"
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

  // Formation : « details » = ce que j'y apprends (affiché en dépliant).
  education: [
    {
      role: { fr: "Master of Science in Banking, Finance & Fintech", en: "Master of Science in Banking, Finance & Fintech" },
      org: "EM Normandie Business School",
      place: { fr: "Paris", en: "Paris" },
      start: "2023-09", end: "2028-06",
      summary: { fr: "Programme Grande École, parcours anglophone.", en: "Grande École programme, English-taught track." },
      details: {
        fr: [
          "Finance d'entreprise, finance de marché et gestion de portefeuille",
          "Banque, régulation financière et gestion des risques",
          "Fintech : paiements, blockchain et transformation numérique de la banque",
          "Marketing, commerce international et management",
          "Cours dispensés en anglais"
        ],
        en: [
          "Corporate finance, capital markets and portfolio management",
          "Banking, financial regulation and risk management",
          "Fintech: payments, blockchain and the digital transformation of banking",
          "Marketing, international trade and management",
          "Courses taught in English"
        ]
      },
      tags: []
    },
    {
      role: { fr: "Master en Gouvernance européenne", en: "Master in European Governance" },
      org: "Sciences Po Grenoble (UGA)",
      place: { fr: "Grenoble", en: "Grenoble" },
      start: "2026-10", end: "2028-06",
      summary: { fr: "Double cursus, en parallèle de l'EM Normandie.", en: "Dual degree, alongside EM Normandie." },
      details: {
        fr: [
          "Institutions de l'Union européenne et processus de décision",
          "Droit et politiques publiques européennes",
          "Affaires publiques et représentation d'intérêts auprès des institutions",
          "Enjeux économiques et géopolitiques de l'Europe"
        ],
        en: [
          "EU institutions and decision-making",
          "European law and public policy",
          "Public affairs and interest representation with the institutions",
          "Economic and geopolitical challenges facing Europe"
        ]
      },
      tags: []
    },
    {
      role: { fr: "Semestre Erasmus+", en: "Erasmus+ semester" },
      org: "TalTech, Tallinn University of Technology",
      place: { fr: "Tallinn, Estonie", en: "Tallinn, Estonia" },
      start: "2025-08", end: "2026-01",
      summary: { fr: "Semestre d'échange dans le cadre de l'EM Normandie.", en: "Exchange semester as part of the EM Normandie programme." },
      details: {
        fr: [
          "Cours suivis en anglais, dans un environnement international",
          "Découverte de l'Estonie, pays pionnier de l'administration numérique",
          "Vie et travail aux côtés d'étudiants venus de toute l'Europe"
        ],
        en: [
          "Courses taught in English, in an international setting",
          "Discovering Estonia, a pioneer of digital government",
          "Living and studying alongside students from all over Europe"
        ]
      },
      tags: []
    },
    {
      role: { fr: "Certificat d'Études Politiques", en: "Certificate in Political Studies" },
      org: "Sciences Po Grenoble (UGA)",
      place: { fr: "à distance", en: "distance learning" },
      start: "2024-09", end: "2025-04",
      summary: { fr: "Suivi à distance, en parallèle de l'EM Normandie.", en: "Taken remotely, alongside EM Normandie." },
      details: {
        fr: [
          "Science politique, histoire contemporaine, économie et droit public",
          "Méthodologie de la recherche et de l'écrit universitaire",
          "Mémoire sur la place de l'État dans l'économie française, noté 16,5/20"
        ],
        en: [
          "Political science, contemporary history, economics and public law",
          "Research and academic writing methods",
          "Thesis on the role of the State in the French economy, graded 16.5/20"
        ]
      },
      tags: []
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
    degree: { fr: "Mémoire de Certificat d'Études Politiques", en: "Certificate in Political Studies thesis" },
    institution: "Sciences Po Grenoble (UGA)",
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
        "Partie I. La construction historique d'un État interventionniste, du XVIe siècle à nos jours",
        "Partie II. La place de l'État dans les économies mondiales : modèles européens, extra-européens et modèle hybride français"
      ],
      en: [
        "Part I. The historical construction of an interventionist State, from the 16th century to the present",
        "Part II. The role of the State in world economies: European and non-European models, and France's hybrid model"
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
      org: { fr: "Parlement des étudiants, bureau national", en: "Parlement des étudiants, national board" },
      text: { fr: "Pilotage de l'équipe chargée de financer les actions du réseau.", en: "Leading the team that funds the network's activities." }
    },
    {
      role: { fr: "Trésorier · Responsable des partenariats", en: "Treasurer · Head of Partnerships" },
      org: { fr: "Parlement des étudiants de la Sorbonne", en: "Parlement des étudiants, Sorbonne" },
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
      org: { fr: "Atlas (EM Normandie)", en: "Atlas (EM Normandie)" },
      text: { fr: "Gestion budgétaire et relations avec les partenaires de l'association.", en: "Budget management and partner relations for the association." }
    },
    {
      past: true,
      role: { fr: "Responsable des partenariats", en: "Head of Partnerships" },
      org: { fr: "Bel'EM (EM Normandie)", en: "Bel'EM (EM Normandie)" },
      text: { fr: "Association de voile du campus de Paris : représentation auprès des partenaires actuels et futurs.", en: "Sailing club of the Paris campus: representing the association to current and future partners." }
    }
  ],

  languages: [
    { name: { fr: "Français", en: "French" },  level: { fr: "Langue maternelle", en: "Native" } },
    { name: { fr: "Anglais",  en: "English" }, level: { fr: "B2, certifié TOEIC", en: "B2, TOEIC certified" } },
    { name: { fr: "Espagnol", en: "Spanish" }, level: { fr: "B2", en: "B2" } }
  ],

  interests: [
    { title: { fr: "Voile", en: "Sailing" },  text: { fr: "7 ans de compétition.", en: "7 years of competition." } },
    { title: { fr: "Musique", en: "Music" },  text: { fr: "Guitare et ukulélé.", en: "Guitar and ukulele." } },
    { title: { fr: "Voyages & culture", en: "Travel & culture" }, text: { fr: "Musées, sites historiques, découverte d'autres cultures.", en: "Museums, heritage sites, discovering other cultures." } }
  ]
};
