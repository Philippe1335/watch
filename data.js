// Catalogue de films et séries avec humeurs et plateformes.
// La disponibilité par plateforme est indicative et peut varier selon le pays.

const HUMEURS = [
  { id: "rire", emoji: "😂", label: "Rire", description: "Comédies et bonne humeur" },
  { id: "emotions", emoji: "🥹", label: "Vivre des émotions", description: "Drames touchants, sortez les mouchoirs" },
  { id: "frissons", emoji: "😱", label: "Avoir des frissons", description: "Horreur, suspense et tension" },
  { id: "reflechir", emoji: "🧠", label: "Réfléchir", description: "Histoires intelligentes qui font penser" },
  { id: "romance", emoji: "💘", label: "Tomber en amour", description: "Romances et histoires de cœur" },
  { id: "adrenaline", emoji: "💥", label: "De l'adrénaline", description: "Action, poursuite et explosions" },
  { id: "detente", emoji: "🛋️", label: "Relaxer", description: "Feel-good, léger et réconfortant" },
  { id: "evasion", emoji: "🚀", label: "M'évader", description: "Science-fiction, fantastique et autres mondes" },
];

const PLATEFORMES = {
  netflix: { nom: "Netflix", couleur: "#e50914" },
  prime: { nom: "Prime Video", couleur: "#00a8e1" },
  disney: { nom: "Disney+", couleur: "#3f6dd9" },
  apple: { nom: "Apple TV+", couleur: "#a2aaad" },
  crave: { nom: "Crave", couleur: "#0098c3" },
  paramount: { nom: "Paramount+", couleur: "#0064ff" },
};

const CATALOGUE = [
  // ——— Rire ———
  { titre: "Brooklyn Nine-Nine", type: "serie", annee: 2013, duree: "8 saisons", genres: ["Comédie", "Policier"], humeurs: ["rire", "detente"], plateformes: ["netflix"], synopsis: "Une escouade de détectives aussi brillants qu'immatures sème le chaos dans un commissariat de Brooklyn." },
  { titre: "Superbad", type: "film", annee: 2007, duree: "1 h 53", genres: ["Comédie"], humeurs: ["rire"], plateformes: ["netflix", "prime"], synopsis: "Deux meilleurs amis maladroits tentent de vivre une dernière soirée mémorable avant la fin du secondaire." },
  { titre: "The Office", type: "serie", annee: 2005, duree: "9 saisons", genres: ["Comédie"], humeurs: ["rire", "detente"], plateformes: ["netflix", "crave"], synopsis: "Le quotidien absurde des employés d'une compagnie de papier, filmé comme un faux documentaire." },
  { titre: "Menu pour meurtre (Knives Out)", type: "film", annee: 2019, duree: "2 h 10", genres: ["Comédie", "Mystère"], humeurs: ["rire", "reflechir"], plateformes: ["prime"], synopsis: "Un détective excentrique enquête sur la mort suspecte d'un riche romancier entouré d'une famille de vipères." },
  { titre: "What We Do in the Shadows", type: "serie", annee: 2019, duree: "6 saisons", genres: ["Comédie", "Fantastique"], humeurs: ["rire"], plateformes: ["disney", "crave"], synopsis: "Des vampires colocataires à Staten Island peinent à s'adapter au monde moderne, en mode documentaire." },
  { titre: "Soirée de jeux (Game Night)", type: "film", annee: 2018, duree: "1 h 40", genres: ["Comédie", "Action"], humeurs: ["rire", "adrenaline"], plateformes: ["crave"], synopsis: "Une soirée de jeux entre amis dérape quand un faux enlèvement devient bien réel." },
  { titre: "Schitt's Creek", type: "serie", annee: 2015, duree: "6 saisons", genres: ["Comédie"], humeurs: ["rire", "detente"], plateformes: ["netflix", "crave"], synopsis: "Une famille riche ruinée doit recommencer sa vie dans un petit village qu'elle avait acheté à la blague." },
  { titre: "Ted Lasso", type: "serie", annee: 2020, duree: "3 saisons", genres: ["Comédie", "Sport"], humeurs: ["rire", "detente"], plateformes: ["apple"], synopsis: "Un coach de football américain ultra-optimiste débarque en Angleterre pour entraîner une équipe de soccer sans rien y connaître." },

  // ——— Émotions ———
  { titre: "CODA", type: "film", annee: 2021, duree: "1 h 51", genres: ["Drame", "Musique"], humeurs: ["emotions", "detente"], plateformes: ["apple"], synopsis: "Seule entendante de sa famille sourde, une adolescente découvre sa passion pour le chant." },
  { titre: "This Is Us", type: "serie", annee: 2016, duree: "6 saisons", genres: ["Drame", "Famille"], humeurs: ["emotions"], plateformes: ["prime", "disney"], synopsis: "Le destin entrecroisé des membres d'une même famille, raconté à travers plusieurs époques." },
  { titre: "Histoire d'un mariage (Marriage Story)", type: "film", annee: 2019, duree: "2 h 17", genres: ["Drame"], humeurs: ["emotions"], plateformes: ["netflix"], synopsis: "Un couple traverse un divorce déchirant tout en essayant de protéger leur fils." },
  { titre: "After Life", type: "serie", annee: 2019, duree: "3 saisons", genres: ["Comédie dramatique"], humeurs: ["emotions", "rire"], plateformes: ["netflix"], synopsis: "Après la mort de sa femme, un journaliste cynique décide de dire tout ce qu'il pense, sans filtre." },
  { titre: "Le fabuleux destin d'Amélie Poulain", type: "film", annee: 2001, duree: "2 h 02", genres: ["Comédie dramatique", "Romance"], humeurs: ["emotions", "detente", "romance"], plateformes: ["prime"], synopsis: "Une serveuse parisienne timide décide en secret d'améliorer la vie des gens qui l'entourent." },
  { titre: "Demain la veille (About Time)", type: "film", annee: 2013, duree: "2 h 03", genres: ["Drame", "Romance", "Fantastique"], humeurs: ["emotions", "romance"], plateformes: ["netflix", "prime"], synopsis: "Un jeune homme capable de voyager dans le temps apprend que les plus beaux moments ne se rejouent pas." },
  { titre: "The Last of Us", type: "serie", annee: 2023, duree: "2 saisons", genres: ["Drame", "Post-apocalyptique"], humeurs: ["emotions", "frissons", "evasion"], plateformes: ["crave"], synopsis: "Dans un monde ravagé par une pandémie fongique, un contrebandier endurci escorte une adolescente qui pourrait sauver l'humanité." },
  { titre: "Soul", type: "film", annee: 2020, duree: "1 h 40", genres: ["Animation", "Drame"], humeurs: ["emotions", "reflechir", "detente"], plateformes: ["disney"], synopsis: "Un professeur de musique passionné de jazz se retrouve entre la vie et la mort et redécouvre ce qui donne du sens à l'existence." },

  // ——— Frissons ———
  { titre: "Stranger Things", type: "serie", annee: 2016, duree: "5 saisons", genres: ["Horreur", "Science-fiction"], humeurs: ["frissons", "evasion"], plateformes: ["netflix"], synopsis: "Dans une petite ville des années 80, la disparition d'un garçon révèle des expériences secrètes et un monde parallèle terrifiant." },
  { titre: "Tuer (Get Out)", type: "film", annee: 2017, duree: "1 h 44", genres: ["Horreur", "Thriller"], humeurs: ["frissons", "reflechir"], plateformes: ["netflix", "prime"], synopsis: "Un jeune homme noir découvre un secret glaçant en rencontrant la famille de sa copine blanche." },
  { titre: "The Haunting of Hill House", type: "serie", annee: 2018, duree: "1 saison", genres: ["Horreur", "Drame"], humeurs: ["frissons", "emotions"], plateformes: ["netflix"], synopsis: "Une fratrie hantée par les souvenirs de la maison de son enfance doit affronter les fantômes du passé — au sens propre." },
  { titre: "Sans un bruit (A Quiet Place)", type: "film", annee: 2018, duree: "1 h 30", genres: ["Horreur", "Science-fiction"], humeurs: ["frissons", "adrenaline"], plateformes: ["paramount", "prime"], synopsis: "Une famille survit en silence absolu dans un monde envahi par des créatures qui chassent au son." },
  { titre: "Mindhunter", type: "serie", annee: 2017, duree: "2 saisons", genres: ["Thriller", "Policier"], humeurs: ["frissons", "reflechir"], plateformes: ["netflix"], synopsis: "Deux agents du FBI interrogent des tueurs en série pour comprendre comment pense un monstre." },
  { titre: "Hérédité (Hereditary)", type: "film", annee: 2018, duree: "2 h 07", genres: ["Horreur"], humeurs: ["frissons"], plateformes: ["prime", "crave"], synopsis: "Après la mort de sa mère, une femme voit sa famille sombrer dans une spirale de phénomènes terrifiants." },
  { titre: "Yellowjackets", type: "serie", annee: 2021, duree: "3 saisons", genres: ["Thriller", "Drame"], humeurs: ["frissons", "reflechir"], plateformes: ["paramount", "crave"], synopsis: "Des survivantes d'un écrasement d'avion cachent, 25 ans plus tard, ce qu'elles ont vraiment fait pour rester en vie." },
  { titre: "Le sixième sens (Se7en)", type: "film", annee: 1995, duree: "2 h 07", genres: ["Thriller", "Policier"], humeurs: ["frissons", "reflechir"], plateformes: ["netflix", "crave"], synopsis: "Deux détectives traquent un tueur en série qui met en scène les sept péchés capitaux." },

  // ——— Réfléchir ———
  { titre: "Dark", type: "serie", annee: 2017, duree: "3 saisons", genres: ["Science-fiction", "Mystère"], humeurs: ["reflechir", "frissons", "evasion"], plateformes: ["netflix"], synopsis: "Dans une petite ville allemande, des disparitions d'enfants révèlent un vertigineux casse-tête de voyages dans le temps." },
  { titre: "Création (Inception)", type: "film", annee: 2010, duree: "2 h 28", genres: ["Science-fiction", "Thriller"], humeurs: ["reflechir", "adrenaline", "evasion"], plateformes: ["netflix", "crave"], synopsis: "Un voleur spécialisé dans l'extraction de secrets via les rêves doit cette fois implanter une idée." },
  { titre: "Severance", type: "serie", annee: 2022, duree: "2 saisons", genres: ["Science-fiction", "Thriller"], humeurs: ["reflechir", "frissons"], plateformes: ["apple"], synopsis: "Des employés acceptent une procédure qui sépare totalement leurs souvenirs de travail de leur vie personnelle." },
  { titre: "L'arrivée (Arrival)", type: "film", annee: 2016, duree: "1 h 56", genres: ["Science-fiction", "Drame"], humeurs: ["reflechir", "emotions", "evasion"], plateformes: ["netflix", "paramount"], synopsis: "Une linguiste tente de communiquer avec des extraterrestres dont le langage change la perception du temps." },
  { titre: "Black Mirror", type: "serie", annee: 2011, duree: "7 saisons", genres: ["Science-fiction", "Anthologie"], humeurs: ["reflechir", "frissons"], plateformes: ["netflix"], synopsis: "Des histoires indépendantes qui explorent les dérives troublantes de la technologie sur nos vies." },
  { titre: "Le prestige (The Prestige)", type: "film", annee: 2006, duree: "2 h 10", genres: ["Thriller", "Mystère"], humeurs: ["reflechir"], plateformes: ["prime", "crave"], synopsis: "Deux magiciens rivaux se livrent une guerre d'illusions où chaque tour cache un sacrifice." },
  { titre: "Chernobyl", type: "serie", annee: 2019, duree: "Minisérie (5 épisodes)", genres: ["Drame", "Historique"], humeurs: ["reflechir", "emotions"], plateformes: ["crave"], synopsis: "Le récit glaçant de la catastrophe nucléaire de 1986 et du prix de la vérité face au mensonge d'État." },
  { titre: "Succession", type: "serie", annee: 2018, duree: "4 saisons", genres: ["Drame"], humeurs: ["reflechir", "rire"], plateformes: ["crave"], synopsis: "Les enfants d'un magnat des médias se déchirent pour hériter de l'empire familial." },

  // ——— Romance ———
  { titre: "Orgueil et préjugés", type: "film", annee: 2005, duree: "2 h 09", genres: ["Romance", "Drame"], humeurs: ["romance", "emotions"], plateformes: ["netflix", "prime"], synopsis: "Elizabeth Bennet et le fier M. Darcy apprennent à dépasser leurs premières impressions dans l'Angleterre du 19e siècle." },
  { titre: "La chronique des Bridgerton", type: "serie", annee: 2020, duree: "4 saisons", genres: ["Romance", "Historique"], humeurs: ["romance", "detente"], plateformes: ["netflix"], synopsis: "Intrigues, bals et passions secrètes dans la haute société londonienne de l'époque de la Régence." },
  { titre: "Avant l'aube (Before Sunrise)", type: "film", annee: 1995, duree: "1 h 41", genres: ["Romance", "Drame"], humeurs: ["romance", "reflechir"], plateformes: ["crave", "prime"], synopsis: "Deux étrangers se rencontrent dans un train et passent une nuit à marcher et discuter dans Vienne." },
  { titre: "Normal People", type: "serie", annee: 2020, duree: "Minisérie (12 épisodes)", genres: ["Romance", "Drame"], humeurs: ["romance", "emotions"], plateformes: ["crave", "prime"], synopsis: "L'histoire d'amour intermittente et bouleversante entre deux jeunes Irlandais, du secondaire à l'université." },
  { titre: "Crazy Rich Asians", type: "film", annee: 2018, duree: "2 h 01", genres: ["Romance", "Comédie"], humeurs: ["romance", "rire", "detente"], plateformes: ["netflix", "crave"], synopsis: "Une professeure new-yorkaise découvre que son copain est l'héritier d'une des familles les plus riches de Singapour." },
  { titre: "Heartstopper", type: "serie", annee: 2022, duree: "3 saisons", genres: ["Romance", "Jeunesse"], humeurs: ["romance", "detente"], plateformes: ["netflix"], synopsis: "Deux adolescents que tout oppose deviennent amis, puis peut-être plus, dans une école britannique." },
  { titre: "La La Land", type: "film", annee: 2016, duree: "2 h 08", genres: ["Romance", "Musical"], humeurs: ["romance", "emotions"], plateformes: ["prime", "crave"], synopsis: "À Los Angeles, une actrice en devenir et un pianiste de jazz poursuivent leurs rêves au risque de se perdre." },
  { titre: "N'oublie jamais (The Notebook)", type: "film", annee: 2004, duree: "2 h 04", genres: ["Romance", "Drame"], humeurs: ["romance", "emotions"], plateformes: ["netflix", "crave"], synopsis: "Un amour d'été des années 40 résiste aux années, à la guerre et aux classes sociales." },

  // ——— Adrénaline ———
  { titre: "John Wick", type: "film", annee: 2014, duree: "1 h 41", genres: ["Action", "Thriller"], humeurs: ["adrenaline"], plateformes: ["netflix", "prime"], synopsis: "Un tueur à gages à la retraite reprend du service après qu'on s'en soit pris à ce qu'il avait de plus cher." },
  { titre: "The Boys", type: "serie", annee: 2019, duree: "4 saisons", genres: ["Action", "Satire"], humeurs: ["adrenaline", "rire"], plateformes: ["prime"], synopsis: "Dans un monde où les superhéros sont des vedettes corrompues, un groupe de marginaux décide de les faire tomber." },
  { titre: "Mad Max : La route du chaos", type: "film", annee: 2015, duree: "2 h 00", genres: ["Action", "Science-fiction"], humeurs: ["adrenaline", "evasion"], plateformes: ["crave", "netflix"], synopsis: "Dans un désert post-apocalyptique, une poursuite démentielle oppose une impératrice rebelle à un tyran." },
  { titre: "Reacher", type: "serie", annee: 2022, duree: "3 saisons", genres: ["Action", "Policier"], humeurs: ["adrenaline", "detente"], plateformes: ["prime"], synopsis: "Un ancien policier militaire colossal débarque dans une petite ville et tombe sur un complot meurtrier." },
  { titre: "Mission : Impossible — Bilan mortel", type: "film", annee: 2018, duree: "2 h 27", genres: ["Action", "Espionnage"], humeurs: ["adrenaline"], plateformes: ["paramount", "prime"], synopsis: "Ethan Hunt et son équipe se lancent dans une course contre la montre après une mission qui tourne mal." },
  { titre: "Squid Game", type: "serie", annee: 2021, duree: "3 saisons", genres: ["Thriller", "Drame"], humeurs: ["adrenaline", "frissons", "reflechir"], plateformes: ["netflix"], synopsis: "Des centaines de personnes endettées risquent leur vie dans des jeux d'enfants mortels pour une fortune." },
  { titre: "Top Gun : Maverick", type: "film", annee: 2022, duree: "2 h 11", genres: ["Action"], humeurs: ["adrenaline", "detente"], plateformes: ["paramount", "prime"], synopsis: "Après 30 ans de service, Maverick doit entraîner une nouvelle génération de pilotes pour une mission quasi suicidaire." },
  { titre: "Extraction", type: "film", annee: 2020, duree: "1 h 56", genres: ["Action"], humeurs: ["adrenaline"], plateformes: ["netflix"], synopsis: "Un mercenaire est engagé pour exfiltrer le fils kidnappé d'un baron de la drogue à Dhaka." },

  // ——— Détente ———
  { titre: "The Great British Bake Off", type: "serie", annee: 2010, duree: "14+ saisons", genres: ["Téléréalité", "Cuisine"], humeurs: ["detente"], plateformes: ["netflix", "crave"], synopsis: "Des pâtissiers amateurs adorables s'affrontent dans la compétition la plus bienveillante de la télé." },
  { titre: "Paddington 2", type: "film", annee: 2017, duree: "1 h 43", genres: ["Famille", "Comédie"], humeurs: ["detente", "rire", "emotions"], plateformes: ["netflix", "crave"], synopsis: "Le plus gentil des ours cherche le cadeau parfait pour sa tante et se retrouve injustement en prison." },
  { titre: "Gilmore Girls", type: "serie", annee: 2000, duree: "7 saisons", genres: ["Comédie dramatique"], humeurs: ["detente", "emotions"], plateformes: ["netflix"], synopsis: "Le quotidien complice d'une mère et de sa fille dans une petite ville pittoresque de la Nouvelle-Angleterre." },
  { titre: "Chef's Table", type: "serie", annee: 2015, duree: "7 saisons", genres: ["Documentaire", "Cuisine"], humeurs: ["detente", "reflechir"], plateformes: ["netflix"], synopsis: "Portraits magnifiquement filmés des plus grands chefs du monde et de leur philosophie." },
  { titre: "Mon voisin Totoro", type: "film", annee: 1988, duree: "1 h 26", genres: ["Animation", "Famille"], humeurs: ["detente", "evasion"], plateformes: ["netflix"], synopsis: "Deux sœurs emménagent à la campagne et rencontrent des esprits de la forêt aussi doux qu'étranges." },
  { titre: "Queer Eye", type: "serie", annee: 2018, duree: "9 saisons", genres: ["Téléréalité"], humeurs: ["detente", "emotions"], plateformes: ["netflix"], synopsis: "Cinq experts transforment la vie de gens ordinaires avec une bonne dose de bienveillance et de larmes de joie." },
  { titre: "Ratatouille", type: "film", annee: 2007, duree: "1 h 51", genres: ["Animation", "Comédie"], humeurs: ["detente", "rire"], plateformes: ["disney"], synopsis: "Un rat passionné de cuisine réalise son rêve de devenir chef dans un grand restaurant parisien." },
  { titre: "Notre planète (Our Planet)", type: "serie", annee: 2019, duree: "2 saisons", genres: ["Documentaire", "Nature"], humeurs: ["detente", "evasion"], plateformes: ["netflix"], synopsis: "Un voyage spectaculaire à travers les merveilles naturelles de la planète, narré avec émerveillement." },

  // ——— Évasion ———
  { titre: "Dune", type: "film", annee: 2021, duree: "2 h 35", genres: ["Science-fiction", "Aventure"], humeurs: ["evasion", "adrenaline"], plateformes: ["crave", "netflix"], synopsis: "L'héritier d'une grande maison est projeté au cœur d'une guerre pour la planète la plus dangereuse de l'univers." },
  { titre: "The Mandalorian", type: "serie", annee: 2019, duree: "3 saisons", genres: ["Science-fiction", "Western"], humeurs: ["evasion", "adrenaline"], plateformes: ["disney"], synopsis: "Un chasseur de primes solitaire protège un mystérieux enfant convoité par les vestiges de l'Empire." },
  { titre: "Le voyage de Chihiro", type: "film", annee: 2001, duree: "2 h 05", genres: ["Animation", "Fantastique"], humeurs: ["evasion", "emotions"], plateformes: ["netflix"], synopsis: "Une fillette se retrouve piégée dans un monde d'esprits et doit travailler dans des bains publics surnaturels pour sauver ses parents." },
  { titre: "La Maison du Dragon (House of the Dragon)", type: "serie", annee: 2022, duree: "2 saisons", genres: ["Fantastique", "Drame"], humeurs: ["evasion", "adrenaline"], plateformes: ["crave"], synopsis: "Deux cents ans avant Game of Thrones, la maison Targaryen se déchire dans une guerre civile sanglante." },
  { titre: "Interstellaire (Interstellar)", type: "film", annee: 2014, duree: "2 h 49", genres: ["Science-fiction", "Drame"], humeurs: ["evasion", "reflechir", "emotions"], plateformes: ["prime", "paramount"], synopsis: "Des astronautes traversent un trou de ver pour trouver une nouvelle planète habitable et sauver l'humanité." },
  { titre: "Arcane", type: "serie", annee: 2021, duree: "2 saisons", genres: ["Animation", "Fantastique"], humeurs: ["evasion", "emotions", "adrenaline"], plateformes: ["netflix"], synopsis: "Deux sœurs se retrouvent dans des camps opposés d'une guerre entre une ville utopique et ses bas-fonds." },
  { titre: "Avatar : La voie de l'eau", type: "film", annee: 2022, duree: "3 h 12", genres: ["Science-fiction", "Aventure"], humeurs: ["evasion"], plateformes: ["disney"], synopsis: "Jake Sully et sa famille doivent fuir leur foyer et découvrir les peuples des océans de Pandora." },
  { titre: "Fondation (Foundation)", type: "serie", annee: 2021, duree: "3 saisons", genres: ["Science-fiction"], humeurs: ["evasion", "reflechir"], plateformes: ["apple"], synopsis: "Un mathématicien prédit la chute de l'Empire galactique et fonde une colonie pour sauver le savoir de l'humanité." },
];
