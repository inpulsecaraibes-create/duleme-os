// Ateliers de l'entre-deux-fêtes — 22 au 30 décembre 2026, Palmiste (Le Lamentin).
// Source : document fourni par Téféry DULEME (17/12/2026).
// Règles : noms de famille en MAJUSCULES ; prix HT (TVA non applicable pour le
// moment) ; organisme voie B = "SAS DULEME AND CIE - Essentio" (Essentio conservé).
// Voie B = sous Qualiopi (actions de formation, DULEME AND CIE).
// Voie A = hors Qualiopi (La belle vie by Fabienne REMIR).
// IMPORTANT : le déroulé minuté (`deroule`) est RÉSERVÉ au back-office formateur,
// il ne doit PAS apparaître sur les pages publiques.

export type DerouleEtape = { time: string; label: string };

export type Atelier = {
  numero: number;
  slug: string;
  titre: string;
  voie: "A" | "B";
  qualiopi: boolean;
  organisme: string;
  contactTel: string;
  accroche: string;
  description: string;
  dateLabel: string; // ex "mardi 22 décembre 2026"
  horaire: string; // ex "9 h – 13 h"
  start: string; // ISO pour le tri, ex "2026-12-22T09:00"
  inscriptionAvant: string; // ex "21 décembre"
  duree: string;
  lieu: string;
  intervenants: string[];
  publicVise: string;
  prerequis: string;
  objectifs: string[];
  methodes: string;
  livrable: string;
  evaluation?: string; // voie B uniquement
  contenu?: string[]; // voie A : contenu public (non minuté)
  deroule?: DerouleEtape[]; // BACK-OFFICE uniquement (voie B)
  tarif: string;
  pass: string;
  option?: string; // upsell éventuel (ex : application de suivi)
  disclaimer?: string; // mention de prudence (bien-être)
  partenaire?: string; // co-animation / partenaire (ex : IRC, Third One)
  partenaireLogo?: string; // chemin du logo partenaire dans /public
  partenaireLogoSombre?: boolean; // true si logo blanc (à poser sur fond foncé)
};

export const INFOS_COMMUNES = {
  lieu: "Présentiel · Palmiste, Le Lamentin (Martinique)",
  duree: "4 heures",
  effectif: "12 personnes maximum",
  tarif: "250 €",
  pass: "450 € (pass 2 ateliers)",
  tva: "TVA non applicable pour le moment",
  delaisAcces:
    "Inscription avant le 21 décembre pour les ateliers des 22 et 23 ; avant le 25 pour celui du 26 ; avant le 27 pour ceux des 28, 29 et 30.",
  reclamations:
    "Par e-mail à contact@dulemeandcie.com — réponse sous 15 jours.",
  accessibilite:
    "Les personnes en situation de handicap le signalent à l'inscription, pour étudier ensemble les adaptations possibles.",
  referenteHandicap:
    "Téféry DULEME — contact@dulemeandcie.com · 0696 00 46 75",
  telDuleme: "0696 00 46 75",
  telFabienne: "0696 90 50 50",
};

const ORG_B = "SAS DULEME AND CIE - Essentio";
const ORG_A = "La belle vie by Fabienne REMIR";

export const ATELIERS: Atelier[] = [
  {
    numero: 1,
    slug: "retrouve-ton-energie",
    titre: "Retrouve ton énergie",
    voie: "A",
    qualiopi: false,
    organisme: ORG_A,
    contactTel: INFOS_COMMUNES.telFabienne,
    accroche: "Finir l'année vidée, et janvier qui arrive déjà.",
    description:
      "Tu finis l'année vidée, et janvier arrive déjà. Pendant quatre heures, on regarde ce qui te prend ton énergie et ce qui te la rend : ton assiette, ton sommeil, ton stress. Tu repars avec un plan de 30 jours pensé pour ta vraie vie, pas pour une vie idéale.",
    dateLabel: "mardi 22 décembre 2026",
    horaire: "9 h – 13 h",
    start: "2026-12-22T09:00",
    inscriptionAvant: "21 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Fabienne REMIR, naturopathe", "Méyi DULEME"],
    publicVise:
      "Toute personne qui se sent épuisée en fin d'année et veut retrouver son énergie.",
    prerequis: "Aucun.",
    objectifs: [
      "Comprendre les leviers de l'énergie : alimentation, récupération, stress.",
      "Repartir avec des clés concrètes et un plan d'action sur 30 jours.",
    ],
    methodes: "Apports, échanges en petit groupe, mise en pratique.",
    livrable: "Son plan personnel sur 30 jours.",
    contenu: [
      "Alimentation et énergie",
      "Récupération et sommeil",
      "Gestion du stress",
      "Construction du plan sur 30 jours",
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 2,
    slug: "parler-en-public",
    titre: "Parler en public sans trembler",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche: "Tu connais ton sujet, mais ta voix lâche devant les autres.",
    description:
      "Tu connais ton sujet par cœur, mais dès qu'il faut le dire devant les autres, ta voix lâche. Pendant quatre heures, on comprend ce qui se passe dans ton corps quand le trac monte, on apprend à le calmer, et on s'entraîne pour de vrai devant le groupe. Tu repars en ayant déjà pris la parole.",
    dateLabel: "mercredi 23 décembre 2026",
    horaire: "9 h – 13 h",
    start: "2026-12-23T09:00",
    inscriptionAvant: "21 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: [
      "Fabienne REMIR, praticienne EFT/EMDR",
      "Méyi DULEME, éloquence",
    ],
    publicVise:
      "Personnes amenées à prendre la parole en public dans leur activité professionnelle.",
    prerequis: "Aucun.",
    objectifs: [
      "Repérer ce qui déclenche son trac.",
      "Utiliser une technique de gestion des émotions (EFT) avant une prise de parole.",
      "Appliquer des techniques d'éloquence lors d'une prise de parole devant le groupe.",
    ],
    methodes:
      "Apports, exercices pratiques, mises en situation en petit groupe.",
    livrable: "Sa routine anti-trac, à refaire avant chaque prise de parole.",
    evaluation:
      "Positionnement au début ; mise en situation de prise de parole en fin d'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "9 h 00 – 9 h 15", label: "Accueil, émargement, positionnement : « De 1 à 10, ton trac aujourd'hui ? »" },
      { time: "9 h 15 – 10 h 00", label: "Ce qui se joue dans la peur de parler en public" },
      { time: "10 h 00 – 10 h 50", label: "Calmer ses émotions avec l'EFT, pratique guidée" },
      { time: "10 h 50 – 11 h 00", label: "Pause" },
      { time: "11 h 00 – 11 h 50", label: "Les techniques d'éloquence : voix, posture, structure du message" },
      { time: "11 h 50 – 12 h 40", label: "Mise en situation : chacun prend la parole devant le groupe" },
      { time: "12 h 40 – 13 h 00", label: "Bilan, trac de 1 à 10 à nouveau, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 3,
    slug: "tableau-de-bord-sur-mesure",
    titre: "Ton tableau de bord sur mesure",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche: "Tu travailles beaucoup, sans savoir si ça gagne ou ça perd.",
    description:
      "Tu travailles beaucoup, mais tu ne sais pas vraiment si ton activité gagne de l'argent ou en perd. Pendant quatre heures, on choisit les quelques chiffres qui comptent vraiment pour toi, et on construit ton tableau de bord avec l'IA, sur place. Tu repars avec un outil que tu ouvres dès le lendemain.",
    dateLabel: "mercredi 23 décembre 2026",
    horaire: "14 h – 18 h",
    start: "2026-12-23T14:00",
    inscriptionAvant: "21 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: [
      "Fabienne REMIR",
      "Méyi DULEME, neurosciences et IA",
    ],
    publicVise:
      "Entrepreneures et indépendantes qui pilotent leur activité sans visibilité.",
    prerequis:
      "Avoir une activité en cours ou en lancement ; venir avec son ordinateur portable si possible.",
    objectifs: [
      "Choisir les indicateurs utiles à son activité.",
      "Créer son tableau de bord sur mesure avec l'IA.",
      "Lire son tableau de bord et s'en servir au quotidien.",
    ],
    methodes:
      "Démonstration, création accompagnée pas à pas sur ses propres chiffres.",
    livrable: "Son tableau de bord, prêt à servir.",
    evaluation:
      "Positionnement au début ; tableau de bord construit et présenté en fin d'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "14 h 00 – 14 h 15", label: "Accueil, émargement, positionnement : « Aujourd'hui, comment sais-tu si ton mois est bon ? »" },
      { time: "14 h 15 – 15 h 00", label: "Les chiffres qui comptent : choisir ses indicateurs" },
      { time: "15 h 00 – 15 h 50", label: "Démonstration : construire un tableau de bord avec l'IA" },
      { time: "15 h 50 – 16 h 00", label: "Pause" },
      { time: "16 h 00 – 17 h 15", label: "Chacun construit le sien, accompagné pas à pas" },
      { time: "17 h 15 – 17 h 40", label: "Le lire et s'en servir chaque semaine" },
      { time: "17 h 40 – 18 h 00", label: "Présentation de son tableau de bord, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 4,
    slug: "instagram-avec-lia",
    titre: "Publie chaque jour sur Instagram avec l'IA",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche:
      "Publier vous prend un temps fou pour pas grand-chose ? On inverse le rapport temps / résultat.",
    description:
      "Vous y passez des heures et, au bout du compte, peu de résultats pour tout ce temps investi. Pendant quatre heures, on met l'IA au travail pour vous : trouver les idées, écrire les textes et tout planifier en une fois. Vous repartez avec 30 jours de publications prêtes — quelques minutes par semaine, au lieu de vos soirées.",
    dateLabel: "lundi 28 décembre 2026",
    horaire: "9 h – 13 h",
    start: "2026-12-28T09:00",
    inscriptionAvant: "27 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Fabienne REMIR", "Idriss DULEME, créateur de contenus"],
    partenaire: "IRC",
    partenaireLogo: "/logo-irc.svg",
    partenaireLogoSombre: true,
    publicVise:
      "Entrepreneures et créatrices qui manquent de temps pour publier régulièrement.",
    prerequis:
      "Avoir un compte Instagram ; venir avec son téléphone ou son ordinateur portable si possible.",
    objectifs: [
      "Générer des idées et des textes de publication avec l'IA.",
      "Planifier ses publications sur 30 jours.",
    ],
    methodes:
      "Démonstration, mise en pratique accompagnée sur son propre compte.",
    livrable: "Son calendrier de 30 jours de publications.",
    evaluation:
      "Positionnement au début ; calendrier de 30 jours construit pendant l'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "9 h 00 – 9 h 15", label: "Accueil, émargement, positionnement : « Combien de fois as-tu publié le mois dernier ? »" },
      { time: "9 h 15 – 10 h 00", label: "La méthode de création de contenus avec l'IA" },
      { time: "10 h 00 – 10 h 50", label: "Générer ses idées de publications" },
      { time: "10 h 50 – 11 h 00", label: "Pause" },
      { time: "11 h 00 – 12 h 00", label: "Écrire ses textes avec l'IA, à sa façon de parler" },
      { time: "12 h 00 – 12 h 40", label: "Planifier ses 30 jours" },
      { time: "12 h 40 – 13 h 00", label: "Présentation de son calendrier, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 5,
    slug: "youtube-qui-attire-des-clients",
    titre: "Ta chaîne YouTube qui attire des clients",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche: "Et si tes clients venaient à toi, sans publicité ?",
    description:
      "Et si tes clients venaient à toi, sans publicité et sans prospection ? Fabienne REMIR a lancé sa chaîne « La belle vie by Fabienne » et a dépassé 14 000 abonnés en moins d'un an. Elle te montre comment elle a fait. Tu repars avec ta chaîne créée, et une direction claire pour tes premières vidéos.",
    dateLabel: "lundi 28 décembre 2026",
    horaire: "14 h – 18 h",
    start: "2026-12-28T14:00",
    inscriptionAvant: "27 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: [
      "Fabienne REMIR, créatrice de la chaîne « La belle vie by Fabienne »",
      "Idriss DULEME",
    ],
    partenaire: "Third One, agence de production audiovisuelle",
    partenaireLogo: "/logo-third-one.png",
    publicVise:
      "Entrepreneures et indépendantes qui veulent attirer des clients grâce à YouTube.",
    prerequis:
      "Aucun ; venir avec son téléphone ou son ordinateur portable si possible.",
    objectifs: [
      "Définir le positionnement de sa chaîne.",
      "Créer et paramétrer sa chaîne YouTube.",
      "Trouver des idées de vidéos qui mènent à une prise de contact.",
    ],
    methodes: "Retour d'expérience, démonstration, mise en pratique.",
    livrable: "Sa chaîne créée et son plan de chaîne.",
    evaluation:
      "Positionnement au début ; plan de chaîne construit pendant l'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "14 h 00 – 14 h 15", label: "Accueil, émargement, positionnement : « Qu'est-ce que tu veux qu'un inconnu sache de toi après une vidéo ? »" },
      { time: "14 h 15 – 15 h 00", label: "Retour d'expérience : de zéro à 14 000 abonnés" },
      { time: "15 h 00 – 15 h 50", label: "Le positionnement de sa chaîne" },
      { time: "15 h 50 – 16 h 00", label: "Pause" },
      { time: "16 h 00 – 16 h 50", label: "Créer et paramétrer sa chaîne, en direct" },
      { time: "16 h 50 – 17 h 40", label: "Les idées de vidéos, et passer de la vue à la prise de contact" },
      { time: "17 h 40 – 18 h 00", label: "Présentation de son plan de chaîne, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 6,
    slug: "activite-complementaire",
    titre: "Ton activité complémentaire",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche: "Ton idée d'activité à côté tourne dans ta tête depuis des mois.",
    description:
      "Tu as une idée d'activité à côté, et elle tourne dans ta tête depuis des mois. Cet après-midi, on la pose noir sur blanc : ton offre, ton statut, ton prix, et les trois actions pour trouver ta première cliente. Une activité complémentaire doit te donner de la liberté, pas te prendre tes soirées : on la construit autour de ce que tu veux vraiment.",
    dateLabel: "mardi 22 décembre 2026",
    horaire: "14 h – 18 h",
    start: "2026-12-22T14:00",
    inscriptionAvant: "21 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Téféry DULEME, fondatrice de DULEME AND CIE"],
    publicVise:
      "Toute personne qui a une idée d'activité complémentaire et ne sait pas par où commencer.",
    prerequis: "Aucun ; venir avec son idée, même floue.",
    objectifs: [
      "Formuler son offre en une phrase claire : pour qui, quel problème, quel résultat.",
      "Choisir le statut adapté à son activité, en sachant pourquoi.",
      "Fixer un prix cohérent avec ce qu'on veut gagner et le temps qu'on veut y consacrer.",
      "Définir ses trois premières actions de vente, datées.",
    ],
    methodes:
      "Exercices sur sa propre idée, échanges en petit groupe, cas concrets, plan d'action personnel.",
    livrable:
      "Sa fiche « Activité complémentaire » : offre en une phrase, statut, prix, trois actions datées.",
    evaluation:
      "Positionnement au début ; fiche complète rendue en fin d'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "14 h 00 – 14 h 15", label: "Accueil, émargement, positionnement : « Où en est ton idée ? »" },
      { time: "14 h 15 – 15 h 00", label: "Ton offre, dite simplement" },
      { time: "15 h 00 – 15 h 40", label: "Le bon statut pour toi, sans jargon" },
      { time: "15 h 40 – 15 h 50", label: "Pause" },
      { time: "15 h 50 – 16 h 50", label: "Ton prix : repérer ce qui ne colle pas entre ton prix, ton temps et tes ambitions" },
      { time: "16 h 50 – 17 h 40", label: "Ta première cliente : à qui tu écris cette semaine, et quoi" },
      { time: "17 h 40 – 18 h 00", label: "Ta fiche finale, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 7,
    slug: "chaine-youtube-de-chansons-ia",
    titre: "Ta chaîne YouTube de chansons avec l'IA",
    voie: "A",
    qualiopi: false,
    organisme: ORG_A,
    contactTel: INFOS_COMMUNES.telFabienne,
    accroche:
      "Transformez vos idées en chansons — un canal de communication qui tourne pour vous, et qui peut rapporter.",
    description:
      "Tu as des mots dans le cœur depuis longtemps, sans jamais savoir quoi en faire. Pendant quatre heures, on passe de l'idée au texte, on crée ta première chanson avec l'IA, et on lance ta chaîne YouTube. Au-delà du plaisir de créer, c'est aussi un vrai outil de communication et une source de revenus possible via la création de contenu. Tu repars avec ta chanson, prête à être partagée.",
    dateLabel: "mardi 29 décembre 2026",
    horaire: "14 h – 18 h",
    start: "2026-12-29T14:00",
    inscriptionAvant: "27 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Fabienne REMIR, créatrice de chansons"],
    publicVise:
      "Toute personne qui veut créer des chansons et une chaîne YouTube avec l'IA.",
    prerequis:
      "Aucun ; venir avec son téléphone ou son ordinateur portable si possible.",
    objectifs: [
      "Créer sa première chanson avec l'IA.",
      "Lancer sa chaîne YouTube de chansons.",
    ],
    methodes: "Démonstration, création accompagnée.",
    livrable: "Sa première chanson et sa chaîne lancée.",
    contenu: [
      "De l'idée au texte",
      "Création de la chanson avec l'IA",
      "Lancement de la chaîne",
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 8,
    slug: "nuits-calmes-de-lenfant",
    titre: "Des nuits calmes pour ton enfant",
    voie: "A",
    qualiopi: false,
    organisme: ORG_A,
    contactTel: INFOS_COMMUNES.telFabienne,
    accroche: "Les couchers d'une heure, les réveils à 2 h, la maison fatiguée.",
    description:
      "Les couchers qui durent une heure, les réveils à 2 h du matin, la fatigue de toute la maison. Pendant quatre heures, on comprend comment dort un enfant, on installe un rituel du soir, et on apprend pas à pas le rituel du nounours EFT pour l'apaiser. Tu repars avec un rituel à faire dès ce soir.",
    dateLabel: "mercredi 30 décembre 2026",
    horaire: "9 h – 13 h",
    start: "2026-12-30T09:00",
    inscriptionAvant: "27 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Fabienne REMIR, naturopathe et praticienne EFT"],
    publicVise:
      "Parents dont l'enfant a du mal à s'endormir ou se réveille la nuit.",
    prerequis: "Aucun.",
    objectifs: [
      "Comprendre le sommeil de l'enfant.",
      "Apprendre le rituel du nounours EFT pour l'apaiser et l'aider à dormir.",
    ],
    methodes: "Apports, démonstration, pratique du rituel.",
    livrable: "Son rituel du soir, prêt à faire.",
    contenu: [
      "Rythme et besoins de sommeil de l'enfant",
      "Rituel du soir",
      "Rituel du nounours EFT pas à pas",
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 9,
    slug: "lia-au-service-de-ton-entreprise",
    titre: "L'IA au service de ton entreprise",
    voie: "B",
    qualiopi: true,
    organisme: ORG_B,
    contactTel: INFOS_COMMUNES.telDuleme,
    accroche: "Tout le monde parle de l'IA — toi, tu ne sais pas quoi en faire.",
    description:
      "Tout le monde parle de l'IA, et toi tu ne sais pas encore quoi en faire pour ton entreprise. Pendant quatre heures, on comprend comment fonctionne l'IA que tu choisis (ChatGPT ou Claude), puis on l'applique tout de suite à tes vraies tâches. Tu repars en sachant t'en servir dès lundi.",
    dateLabel: "mercredi 30 décembre 2026",
    horaire: "14 h – 18 h",
    start: "2026-12-30T14:00",
    inscriptionAvant: "27 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: ["Idriss DULEME"],
    partenaire: "IRC",
    partenaireLogo: "/logo-irc.svg",
    partenaireLogoSombre: true,
    publicVise:
      "Entrepreneures et indépendantes qui veulent utiliser l'IA pour développer leur entreprise.",
    prerequis:
      "Aucun ; venir avec son ordinateur portable si possible.",
    objectifs: [
      "Expliquer simplement comment fonctionne l'IA choisie.",
      "Utiliser l'IA pour des tâches concrètes de son entreprise.",
    ],
    methodes: "Démonstration, exercices pratiques accompagnés.",
    livrable: "Ses premières utilisations de l'IA, testées sur ses vraies tâches.",
    evaluation:
      "Positionnement au début ; exercice pratique sur ses propres besoins en fin d'atelier ; questionnaire de satisfaction à chaud, puis à froid.",
    deroule: [
      { time: "14 h 00 – 14 h 15", label: "Accueil, émargement, positionnement : « Qu'as-tu déjà fait avec l'IA ? »" },
      { time: "14 h 15 – 15 h 00", label: "Comment fonctionne l'IA choisie" },
      { time: "15 h 00 – 15 h 50", label: "Les usages concrets pour une entreprise, en démonstration" },
      { time: "15 h 50 – 16 h 00", label: "Pause" },
      { time: "16 h 00 – 17 h 30", label: "Mise en pratique sur ses propres besoins, accompagnée" },
      { time: "17 h 30 – 18 h 00", label: "Exercice final, questionnaire de satisfaction, émargement" },
    ],
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
  {
    numero: 10,
    slug: "liberation-emotionnelle",
    titre: "Libération émotionnelle",
    voie: "A",
    qualiopi: false,
    organisme: ORG_A,
    contactTel: INFOS_COMMUNES.telFabienne,
    accroche: "Ne repars pas en 2027 avec le poids de 2026.",
    description:
      "Tu sors de 2026 fatiguée, peut-être blessée, le cœur chargé. Pendant quatre heures, en petit groupe et en confiance, on dépose le poids de l'année avec l'EFT, on referme en douceur les chapitres de 2026, et on pose trois intentions claires pour 2027. Tu repars plus légère, avec un rituel de quelques minutes à faire chaque jour.",
    dateLabel: "samedi 26 décembre 2026",
    horaire: "9 h – 13 h",
    start: "2026-12-26T09:00",
    inscriptionAvant: "25 décembre",
    duree: "4 heures",
    lieu: INFOS_COMMUNES.lieu,
    intervenants: [
      "Fabienne REMIR, thérapeute et coach depuis 30 ans, praticienne EFT et EMDR",
    ],
    publicVise:
      "Les femmes qui sortent de 2026 fatiguées, blessées ou chargées d'émotions, et qui veulent entrer en 2027 plus légères et plus claires.",
    prerequis:
      "Aucun ; petit groupe, bienveillance et confidentialité ; apporter un carnet et un stylo.",
    objectifs: [
      "Faire le bilan émotionnel de son année sans se juger.",
      "Libérer les émotions qui pèsent grâce à l'EFT.",
      "Refermer en douceur les chapitres de 2026.",
      "Poser 3 intentions claires pour 2027.",
      "Pratiquer chaque jour un rituel de libération de quelques minutes.",
    ],
    methodes: "Apports, pratique EFT guidée, rituels, écriture.",
    livrable: "Ses 3 intentions 2027, écrites et ancrées, et son rituel quotidien.",
    contenu: [
      "9 h – 11 h : déposer le poids de 2026 (bilan, libération des émotions avec l'EFT, rituel de pardon)",
      "11 h – 13 h : poser ses intentions 2027 (3 intentions écrites et ancrées, rituel quotidien pour les 30 premiers jours)",
    ],
    option:
      "Option « Ma libération 30 jours » (+70 €) : une application de suivi sur votre téléphone — tapotements guidés chaque jour, phrase de libération, note de légèreté de 1 à 10 et votre courbe semaine après semaine (320 € l'atelier avec l'option).",
    disclaimer:
      "Atelier de développement personnel : il ne remplace pas un suivi médical ou psychologique.",
    tarif: INFOS_COMMUNES.tarif,
    pass: INFOS_COMMUNES.pass,
  },
];

// Option « suivi 30 jours » (+70 €) proposée sur CHAQUE atelier (sauf ceux qui
// ont déjà une option spécifique, comme « Libération émotionnelle »).
const OPTION_SUIVI_30J =
  "Option « suivi 30 jours » (+70 €) : une application sur votre téléphone pour ancrer ce que vous avez appris — un petit rappel chaque jour, des mini-défis et votre progression semaine après semaine (320 € l'atelier avec l'option).";

for (const a of ATELIERS) {
  if (!a.option) a.option = OPTION_SUIVI_30J;
}

export const ATELIERS_TRIES = [...ATELIERS].sort((a, b) =>
  a.start < b.start ? -1 : a.start > b.start ? 1 : 0,
);

export function getAtelier(slug: string): Atelier | undefined {
  return ATELIERS.find((a) => a.slug === slug);
}

// Titres pour le menu déroulant du formulaire d'inscription.
export const ATELIERS_OPTIONS = ATELIERS_TRIES.map(
  (a) => `${a.titre} — ${a.dateLabel}, ${a.horaire}`,
);
