/*
 * Contenu du musée. C'est le SEUL fichier à modifier pour enrichir le musée.
 *
 * - salles   : les salles thématiques (URL : /salles/<id>)
 * - oeuvres  : les fiches (URL : /pieces/<id>)
 *              statut "reel"    = événement qui a vraiment eu lieu
 *              statut "imagine" = souvenir du futur (inventé pour le musée)
 *              image (facultatif) : { src: "/img/xxx.jpg", alt: "description de l'image" }
 *              (déposer les images dans public/img)
 *
 * Les id ne doivent contenir que des lettres minuscules, chiffres et tirets.
 * Les types sont décrits dans ./types.ts : TypeScript signale toute faute de saisie.
 */
import type { Musee } from './types'

export const MUSEE: Musee = {
  salles: [
    {
      id: "vivant",
      nom: "Le Vivant et la Santé",
      accroche: "Réparer, soigner, comprendre la vie.",
      description:
        "Des ciseaux moléculaires aux organes imprimés : comment la biologie est devenue une science de l'ingénieur, au service de la santé de toutes et tous.",
      etage: "Rez-de-chaussée, aile est"
    },
    {
      id: "climat",
      nom: "Climat et Énergie",
      accroche: "Habiter la Terre sans l'épuiser.",
      description:
        "Les accords, les découvertes et les inventions qui ont permis à l'Humanité de sortir des énergies fossiles et de réparer une partie des dégâts.",
      etage: "Rez-de-chaussée, aile ouest"
    },
    {
      id: "cosmos",
      nom: "Cosmos et Matière",
      accroche: "Regarder plus loin, comprendre plus profond.",
      description:
        "Des particules élémentaires aux trous noirs, quarante ans d'observations qui ont changé notre place dans l'Univers.",
      etage: "1er étage, coupole"
    },
    {
      id: "numerique",
      nom: "Numérique et Savoirs",
      accroche: "Partager le savoir, dans toutes les langues.",
      description:
        "Ordinateurs à 35 dollars, intelligences artificielles, traduction universelle : les outils qui ont mis la connaissance à portée de main.",
      etage: "1er étage, galerie nord"
    },
    {
      id: "ensemble",
      nom: "Vivre ensemble",
      accroche: "Les réussites qui ne sont pas des machines.",
      description:
        "Solidarité, coopération, éducation : les inventions sociales qui ont rendu toutes les autres possibles.",
      etage: "2e étage, salle des fêtes"
    }
  ],

  oeuvres: [
    // ---------- Le Vivant et la Santé ----------
    {
      id: "crispr",
      titre: "CRISPR-Cas9, les ciseaux génétiques",
      annee: 2012,
      salle: "vivant",
      statut: "reel",
      inventaire: "MRH-2012-001",
      auteurs: "Emmanuelle Charpentier et Jennifer Doudna",
      resume:
        "Un outil qui permet de couper l'ADN à un endroit précis, comme un traitement de texte pour le génome.",
      texte:
        "En 2012, deux chercheuses publient une méthode qui détourne un mécanisme de défense des bactéries pour cibler et couper n'importe quelle séquence d'ADN. La technique est simple, peu chère et précise. Elle se diffuse dans des milliers de laboratoires en quelques années.",
      pourquoi:
        "Elle ouvre la voie à des traitements de maladies génétiques et accélère toute la recherche en biologie.",
      anecdote: "Prix Nobel de chimie 2020, le premier partagé par deux femmes seules."
    },
    {
      id: "vaccins-arnm",
      titre: "Les vaccins à ARN messager",
      annee: 2020,
      salle: "vivant",
      statut: "reel",
      inventaire: "MRH-2020-002",
      auteurs: "Katalin Karikó, Drew Weissman et de nombreuses équipes",
      resume:
        "Des vaccins qui donnent à nos cellules la recette d'une protéine du virus, pour entraîner le système immunitaire.",
      texte:
        "Après des décennies de recherche peu remarquée, la technologie de l'ARN messager permet de concevoir un vaccin contre le Covid-19 en quelques jours et de l'autoriser en moins d'un an.",
      pourquoi:
        "Une vitesse de réaction inédite face à une pandémie, et une plateforme réutilisable pour d'autres maladies.",
      anecdote: "Prix Nobel de médecine 2023."
    },
    {
      id: "alphafold",
      titre: "AlphaFold et le repliement des protéines",
      annee: 2020,
      salle: "vivant",
      statut: "reel",
      inventaire: "MRH-2020-003",
      auteurs: "Demis Hassabis, John Jumper et l'équipe DeepMind",
      resume:
        "Une intelligence artificielle qui prédit la forme 3D d'une protéine à partir de sa séquence.",
      texte:
        "Le « problème du repliement » occupait les biologistes depuis cinquante ans. En 2020, AlphaFold atteint une précision comparable aux expériences de laboratoire. Les structures de centaines de millions de protéines sont ensuite publiées gratuitement.",
      pourquoi:
        "Ce qui prenait des années de laboratoire prend désormais quelques minutes, au service de la médecine et de la recherche.",
      anecdote: "Prix Nobel de chimie 2024."
    },
    {
      id: "vaccin-grippe-universel",
      titre: "Le vaccin universel contre la grippe",
      annee: 2033,
      salle: "vivant",
      statut: "imagine",
      inventaire: "MRH-2033-004",
      auteurs: "Consortium international de santé publique",
      resume:
        "Une seule injection tous les dix ans protège contre toutes les souches de grippe connues et à venir.",
      texte:
        "En ciblant les parties du virus qui ne changent jamais, les chercheurs mettent au point un vaccin qui n'a plus besoin d'être reformulé chaque hiver. Il est produit sous licence libre dans une quarantaine de pays.",
      pourquoi:
        "La fin des épidémies saisonnières et une protection solide contre les futures pandémies grippales.",
      anecdote: "Le dernier « vaccin de l'hiver » a été conservé dans la réserve du musée."
    },

    // ---------- Climat et Énergie ----------
    {
      id: "accord-de-paris",
      titre: "L'Accord de Paris sur le climat",
      annee: 2015,
      salle: "climat",
      statut: "reel",
      inventaire: "MRH-2015-006",
      auteurs: "195 délégations réunies à la COP21",
      resume:
        "Pour la première fois, presque tous les pays du monde s'engagent à limiter le réchauffement climatique.",
      texte:
        "Le 12 décembre 2015, au Bourget, les pays s'accordent sur un objectif commun : contenir le réchauffement nettement en dessous de 2 °C et poursuivre les efforts pour le limiter à 1,5 °C.",
      pourquoi:
        "Un cadre commun qui oriente depuis les politiques énergétiques, les investissements et les innovations.",
      anecdote: "Le marteau vert utilisé pour adopter l'accord était fait en bois recyclé."
    },
    {
      id: "ignition-fusion",
      titre: "Le premier gain d'énergie par fusion",
      annee: 2022,
      salle: "climat",
      statut: "reel",
      inventaire: "MRH-2022-008",
      auteurs: "National Ignition Facility, Californie",
      resume:
        "Une réaction de fusion nucléaire libère plus d'énergie que celle apportée par les lasers.",
      texte:
        "Le 5 décembre 2022, 192 lasers compriment une minuscule capsule de combustible. Pour la première fois, la réaction produit plus d'énergie que les lasers n'en ont déposé dans la cible.",
      pourquoi:
        "La preuve qu'on peut, en principe, reproduire sur Terre l'énergie des étoiles.",
      anecdote: "La capsule de combustible était plus petite qu'un grain de poivre."
    },
    {
      id: "beton-respire",
      titre: "Le béton qui respire",
      annee: 2031,
      salle: "climat",
      statut: "imagine",
      inventaire: "MRH-2031-009",
      auteurs: "Une start-up coopérative de Lyon",
      resume:
        "Un béton qui absorbe le CO₂ de l'air pendant toute sa vie au lieu d'en émettre.",
      texte:
        "Grâce à des minéraux recyclés et à des micro-organismes, ce matériau fixe plus de carbone qu'il n'en a fallu pour le fabriquer. Chaque nouvelle école, chaque pont devient un petit puits de carbone.",
      pourquoi:
        "Le ciment représentait environ 8 % des émissions mondiales. Il fait désormais partie de la solution.",
      anecdote: "Les murs de ce musée en sont faits."
    },
    {
      id: "fusion-reseau",
      titre: "La première centrale à fusion sur le réseau",
      annee: 2044,
      salle: "climat",
      statut: "imagine",
      inventaire: "MRH-2044-010",
      auteurs: "Collaboration internationale",
      resume:
        "Une centrale à fusion fournit pour la première fois de l'électricité à des foyers, jour et nuit.",
      texte:
        "Vingt-deux ans après l'expérience californienne, une centrale de démonstration alimente 300 000 foyers. Sans émissions de CO₂ et sans déchets à vie longue.",
      pourquoi: "Une source d'énergie abondante qui complète le solaire et l'éolien.",
      anecdote: "Le bouton de mise en service a été pressé par une classe de CM2."
    },

    // ---------- Cosmos et Matière ----------
    {
      id: "boson-higgs",
      titre: "La découverte du boson de Higgs",
      annee: 2012,
      salle: "cosmos",
      statut: "reel",
      inventaire: "MRH-2012-011",
      auteurs: "Les collaborations ATLAS et CMS au CERN",
      resume:
        "La particule qui explique pourquoi les autres particules ont une masse est enfin observée.",
      texte:
        "Le 4 juillet 2012, le CERN annonce l'observation d'une nouvelle particule dans son grand collisionneur, le LHC. Elle avait été prédite près de cinquante ans plus tôt.",
      pourquoi:
        "La pièce manquante du « modèle standard », la théorie qui décrit les briques de la matière.",
      anecdote: "Des milliers de physiciennes et physiciens de plus de 100 pays ont signé les articles."
    },
    {
      id: "ondes-gravitationnelles",
      titre: "Les ondes gravitationnelles",
      annee: 2015,
      salle: "cosmos",
      statut: "reel",
      inventaire: "MRH-2015-013",
      auteurs: "Les collaborations LIGO et Virgo",
      resume:
        "On « entend » pour la première fois les vibrations de l'espace-temps produites par deux trous noirs qui fusionnent.",
      texte:
        "Le 14 septembre 2015, deux détecteurs américains enregistrent un signal venu de 1,3 milliard d'années-lumière. Einstein avait prédit ces ondes en 1916.",
      pourquoi: "Une nouvelle façon d'observer l'Univers, qui ne passe pas par la lumière.",
      anecdote: "Le signal a duré un cinquième de seconde."
    },
    {
      id: "trou-noir-image",
      titre: "La première image d'un trou noir",
      annee: 2019,
      salle: "cosmos",
      statut: "reel",
      inventaire: "MRH-2019-015",
      auteurs: "Event Horizon Telescope, plus de 200 chercheurs",
      resume:
        "Huit radiotélescopes répartis sur la planète forment un télescope virtuel de la taille de la Terre.",
      texte:
        "Le 10 avril 2019, le monde découvre un anneau de lumière orangée autour de l'ombre du trou noir de la galaxie M87, à 55 millions d'années-lumière.",
      pourquoi: "Voir l'invisible : la confirmation visuelle d'objets jusque-là seulement théorisés.",
      anecdote: "Les données étaient si volumineuses qu'elles ont voyagé par avion sur des disques durs."
    },
    {
      id: "james-webb",
      titre: "Le télescope spatial James Webb",
      annee: 2021,
      salle: "cosmos",
      statut: "reel",
      inventaire: "MRH-2021-016",
      auteurs: "NASA, Agence spatiale européenne et Agence spatiale canadienne",
      resume:
        "Un télescope de 6,5 mètres qui observe les premières galaxies de l'Univers en infrarouge.",
      texte:
        "Lancé le 25 décembre 2021 depuis Kourou par une fusée Ariane 5, il se déplie dans l'espace comme un origami géant avant d'envoyer ses premières images en juillet 2022.",
      pourquoi: "Il remonte le temps jusqu'à quelques centaines de millions d'années après le Big Bang.",
      anecdote: "Son pare-soleil a la taille d'un court de tennis."
    },
    {
      id: "campus-lunaire",
      titre: "Le premier campus Epitech sur la Lune",
      annee: 2037,
      salle: "cosmos",
      statut: "imagine",
      inventaire: "MRH-2037-017",
      auteurs: "Epitech et des agences spatiales de 30 pays",
      resume:
        "Une promotion d'étudiants code depuis la base internationale du pôle sud de la Lune les logiciels qui la font vivre.",
      texte:
        "Les modules, construits en partie avec le sol lunaire imprimé en 3D, accueillent une douzaine d'étudiants en stage. Ils écrivent les programmes de recyclage de l'air et de l'eau, et les écoles de la Terre peuvent piloter leurs expériences à distance.",
      pourquoi: "La preuve que l'espace peut rester un lieu de coopération, et que l'on apprend mieux sur un vrai projet.",
      anecdote: "À 384 000 km, la latence avec la Terre est d'environ une seconde : impossible de demander de l'aide à son voisin de la Terre en direct."
    },
    {
      id: "biosignature",
      titre: "Une trace de vie autour d'une autre étoile",
      annee: 2046,
      salle: "cosmos",
      statut: "imagine",
      inventaire: "MRH-2046-018",
      auteurs: "Observatoires spatiaux en réseau",
      resume:
        "L'atmosphère d'une exoplanète révèle un mélange de gaz qu'aucun processus non vivant n'explique.",
      texte:
        "Après dix ans d'observations croisées, la communauté scientifique conclut que la meilleure explication est la présence d'une forme de vie, probablement microscopique.",
      pourquoi: "Nous ne sommes probablement pas seuls. Cette découverte change notre regard sur nous-mêmes.",
      anecdote: "La nouvelle a été annoncée simultanément dans 140 langues."
    },

    // ---------- Numérique et Savoirs ----------
    {
      id: "smartphone",
      titre: "Le smartphone tactile",
      annee: 2007,
      salle: "numerique",
      statut: "reel",
      inventaire: "MRH-2007-019",
      auteurs: "L'industrie du téléphone mobile",
      resume: "Un ordinateur de poche, connecté à Internet, qui tient dans une main.",
      texte:
        "À partir de 2007, les téléphones à écran tactile et à applications se répandent. En quinze ans, la majorité de l'Humanité a accès à Internet depuis sa poche.",
      pourquoi:
        "L'accès à l'information, au paiement, à la cartographie et aux services publics pour des milliards de personnes.",
      anecdote:
        "Les lecteurs d'écran intégrés en ont aussi fait un outil majeur pour les personnes aveugles."
    },
    {
      id: "raspberry-pi",
      titre: "L'ordinateur à 35 dollars",
      annee: 2012,
      salle: "numerique",
      statut: "reel",
      inventaire: "MRH-2012-020",
      auteurs: "Fondation Raspberry Pi",
      resume: "Un ordinateur complet de la taille d'une carte bancaire, pensé pour apprendre à programmer.",
      texte:
        "Créé pour donner envie aux jeunes d'apprendre l'informatique, ce petit ordinateur se vend à des dizaines de millions d'exemplaires et équipe écoles, fablabs et projets scientifiques.",
      pourquoi: "Bidouiller, apprendre et inventer devient abordable pour presque tout le monde.",
      anecdote: "Il a même été envoyé dans la Station spatiale internationale pour des concours scolaires."
    },
    {
      id: "piscine-pour-tous",
      titre: "La Piscine ouverte à toutes et tous",
      annee: 2029,
      salle: "numerique",
      statut: "imagine",
      inventaire: "MRH-2029-021",
      auteurs: "Epitech et ses anciens étudiants",
      resume:
        "La célèbre Piscine d'Epitech, ces semaines intensives où l'on apprend à coder en nageant, devient gratuite et ouverte à tout le monde.",
      texte:
        "Pendant des années, la Piscine a été le rite de passage des étudiants d'Epitech : des journées entières de projets en C, de l'entraide entre voisins de clavier et beaucoup de café. En 2029, elle est proposée en ligne et dans des médiathèques, à tout âge et sans diplôme requis.",
      pourquoi:
        "Apprendre en faisant, et en s'aidant les uns les autres, devient accessible à des millions de personnes qui n'auraient jamais osé passer la porte d'une école d'informatique.",
      anecdote: "Le premier exercice est resté le même depuis le début : afficher une lettre à l'écran, sans aucune fonction toute faite."
    },
    {
      id: "moulinette-bien-commun",
      titre: "La Moulinette devient un bien commun",
      annee: 2042,
      salle: "numerique",
      statut: "imagine",
      inventaire: "MRH-2042-022",
      auteurs: "Epitech et la communauté du logiciel libre",
      resume:
        "Le correcteur automatique qui note les projets des étudiants d'Epitech est publié en libre et équipe les écoles du monde entier.",
      texte:
        "Redoutée par des générations d'étudiants, la Moulinette teste chaque nuit le code rendu et renvoie un verdict sans appel. En 2042, elle est ouverte à tous : n'importe quel élève, n'importe où, reçoit un retour immédiat et détaillé sur son programme, dans sa langue.",
      pourquoi: "Un retour rapide sur ses erreurs est la meilleure façon d'apprendre : il n'est plus réservé à quelques écoles.",
      anecdote: "Sa première note publique : 0, pour une faute de norme dans son propre code."
    },

    // ---------- Vivre ensemble ----------
    {
      id: "microcredit",
      titre: "Le microcrédit récompensé",
      annee: 2006,
      salle: "ensemble",
      statut: "reel",
      inventaire: "MRH-2006-023",
      auteurs: "Muhammad Yunus et la Grameen Bank",
      resume: "De petits prêts, sans garantie, pour permettre aux plus pauvres de lancer une activité.",
      texte:
        "En 2006, le prix Nobel de la paix récompense Muhammad Yunus et la banque qu'il a fondée au Bangladesh. Le microcrédit, majoritairement accordé à des femmes, s'est répandu dans le monde entier.",
      pourquoi: "L'idée que la confiance peut remplacer la garantie bancaire.",
      anecdote: "C'est la première pièce de la collection : le musée commence en 2006."
    },
    {
      id: "nuit-de-l-info",
      titre: "La première Nuit de l'Info",
      annee: 2007,
      salle: "ensemble",
      statut: "reel",
      inventaire: "MRH-2007-024",
      auteurs: "Des étudiantes et étudiants de toute la France",
      resume: "Une nuit entière pour coder ensemble, du coucher au lever du soleil.",
      texte:
        "En décembre 2007, des équipes d'étudiants se retrouvent pour relever des défis informatiques pendant une nuit. Le concept devient une tradition annuelle.",
      pourquoi: "Créativité, entraide et convivialité : une façon de faire de l'informatique ensemble.",
      anecdote: "En 2026, la 20e édition a vu naître… ce musée."
    },
    {
      id: "eip-eau-potable",
      titre: "L'EIP qui a apporté l'eau potable partout",
      annee: 2038,
      salle: "ensemble",
      statut: "imagine",
      inventaire: "MRH-2038-025",
      auteurs: "Une équipe d'étudiants d'Epitech, avec des communes et des ONG",
      resume:
        "Un Epitech Innovative Project, le projet de fin d'études, invente un filtre solaire connecté, réparable et sans brevet.",
      texte:
        "Pendant leur EIP, six étudiants conçoivent un filtre à eau solaire et son application de suivi, pensés pour être réparés sur place. Publié en licence libre et repris par des réseaux gérés par les habitants, il permet d'atteindre l'objectif fixé par l'ONU des décennies plus tôt.",
      pourquoi: "Des millions de vies sauvées et des heures de marche quotidiennes rendues aux enfants, surtout aux filles, pour aller à l'école.",
      anecdote: "Le premier prototype a été testé dans un évier du campus, la veille de la soutenance."
    },
    {
      id: "musee-2046",
      titre: "Le Musée des réussites de l'Humanité",
      annee: 2046,
      salle: "ensemble",
      statut: "imagine",
      inventaire: "MRH-2046-026",
      auteurs: "Vous, les Nuitudiants",
      resume: "Le lieu où vous vous trouvez : un musée ouvert à toutes et tous, pour inspirer l'avenir.",
      texte:
        "Né d'une nuit de code en 2026, le musée réunit les réussites de quarante années d'histoire humaine. Il est accessible en ligne, en langue des signes, en audiodescription et en facile à lire et à comprendre.",
      pourquoi: "Se souvenir de ce qui a marché donne envie de continuer.",
      anecdote: "Cette fiche est la seule de la collection à avoir été écrite avant l'événement qu'elle décrit."
    }
  ]
};
