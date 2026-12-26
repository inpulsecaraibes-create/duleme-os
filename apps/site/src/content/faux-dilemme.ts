// Contenu éditorial du média « Le Faux Dilemme ».
// Chaque article = métadonnées + corps en Markdown.
//
// Publication automatique : un article dont `publishAt` est dans le futur reste
// invisible (listing + page 404) tant que la date n'est pas atteinte. Les pages
// se régénèrent toutes les 30 min (ISR), donc l'article apparaît tout seul le
// jour prévu, sans aucune intervention ni tâche planifiée à surveiller.
// Les dates sont données en UTC ; 04:00 UTC = minuit en Martinique (UTC-4).

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  axe: string;
  loi: string;
  publication: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  excerpt: string;
  published: boolean;
  // Date de mise en ligne (ISO). Absente = visible immédiatement.
  publishAt?: string;
  body: string;
};

const ALT = "Téféry DULEME, fondatrice de DULEME AND CIE";

const urgence: Article = {
  slug: "l-urgence-est-rarement-le-vrai-probleme",
  title: "L'urgence est rarement le vrai problème",
  metaDescription:
    "L'urgence n'est presque jamais le vrai problème d'un dirigeant : elle est le symptôme d'une décision repoussée. Pourquoi confondre urgence et importance coûte si cher.",
  axe: "Axe 1 — Voir · le discernement",
  loi: "Loi 1 · Perception — urgence vs importance",
  publication: "Mois 1",
  readingMinutes: 6,
  image: "/photos/tefery-07.webp",
  imageAlt: "Téféry, fondatrice de DULEME AND CIE, cabinet de décision stratégique",
  excerpt:
    "Une urgence permanente n'est jamais un hasard : c'est la signature d'une décision qu'aucun arbitrage n'est venu trancher.",
  published: true,
  body: `Combien de vos décisions, cette semaine, ont été prises parce qu'elles étaient importantes — et combien parce qu'elles étaient urgentes ?

La plupart des dirigeants répondent à cette question par un silence. Non par manque de rigueur, mais parce qu'ils vivent une confusion si répandue qu'elle a fini par passer pour une fatalité : traiter l'urgence comme un problème, alors qu'elle n'en est presque jamais un. L'urgence n'est pas une cause. C'est un symptôme. Le vrai problème se tient ailleurs, plus discret — et c'est précisément parce qu'il ne fait aucun bruit qu'on ne le traite jamais.

## Pourquoi confond-on urgence et importance ?

Une urgence exerce une pression de temps. Une décision importante engage un poids de conséquences. Ce ne sont pas les mêmes réalités, et pourtant elles se ressemblent au point de se substituer l'une à l'autre dans une journée chargée.

La raison est mécanique. L'urgence est visible, bruyante, datée : elle réclame une réponse maintenant. L'importance, elle, est silencieuse. Elle ne sonne pas, ne clignote pas, ne s'invite pas dans la messagerie. Un dirigeant immergé dans son entreprise répond naturellement à ce qui s'impose, pas à ce qui compte. Et à mesure que les urgences se multiplient, il finit par confondre l'activité avec le progrès.

> L'urgence s'impose. L'importance se choisit. Confondre les deux, c'est laisser son agenda décider à sa place.

Cette confusion n'est pas un défaut d'organisation. C'est une erreur de raisonnement. On croit avoir un problème de temps, alors qu'on a un problème de hiérarchie entre ce qui presse et ce qui pèse.

## Faut-il traiter vite ou traiter juste ?

C'est le faux dilemme qui piège la plupart des dirigeants. On croit devoir arbitrer entre la réactivité et la profondeur : soit on répond vite, soit on prend le temps de bien faire. Posée ainsi, la question n'a pas de bonne réponse, seulement deux mauvaises.

Car la vitesse n'est pas le sujet. La vraie question n'est pas « à quelle vitesse dois-je traiter cette urgence ? », mais « de quelle décision non prise cette urgence est-elle la conséquence ? ». Tant qu'on reste dans le dilemme vitesse contre qualité, on soigne la surface. Dès qu'on le déplace, on commence à voir le système qui produit les urgences.

## Que masque une urgence permanente ?

Une urgence isolée est normale. Toute entreprise en traverse. Une urgence *permanente*, en revanche, n'est jamais un hasard : c'est la signature d'un problème structurel qu'aucune décision n'est venue trancher.

Un dirigeant venu me voir résumait sa situation en une phrase : « Je manque de temps. » Les faits lui donnaient raison — ses journées étaient saturées, ses soirées entamées, ses week-ends grignotés. Mais le manque de temps n'était pas la cause. Son entreprise reposait entièrement sur lui : aucune décision n'était prise sans son arbitrage, aucune tâche déléguée sans retour vers lui. Il n'avait pas un problème d'emploi du temps. Il avait une décision qu'il n'avait jamais prise — celle de redéfinir son rôle et de cesser d'être le point de passage de tout son système. Ses urgences n'étaient pas des accidents. Elles étaient la conséquence logique d'une posture qu'il n'avait pas tranchée.

> Les symptômes sont des menteurs. Ce qui fait le plus de bruit dans une entreprise est rarement ce qui la freine le plus.

## La question qui déplace le problème

Le discernement commence lorsqu'on cesse de demander « comment gagner du temps ? » pour demander « quelle décision ai-je cessé de prendre, dont ces urgences sont le prix ? ».

Ce déplacement change tout. La première question mène à des solutions d'organisation qui soulagent quelques semaines, puis s'épuisent. La seconde mène à une décision qui, une fois prise, tarit la source des urgences. L'une traite la conséquence. L'autre transforme le système.

> On ne règle pas une urgence en allant plus vite. On la règle en remontant à la décision qui l'a rendue inévitable.

## Décider avant que l'urgence ne décide

La lucidité d'un dirigeant ne se mesure pas à sa capacité à éteindre les incendies. Elle se mesure à sa capacité à voir le problème pendant qu'il est encore silencieux — avant qu'il ne se transforme en urgence, c'est-à-dire avant qu'il ne coûte le plus cher.

C'est un travail inconfortable, parce qu'il oblige à regarder ce que l'agitation permet justement d'éviter : les décisions de fond, celles qui engagent, celles qu'on repousse en se disant qu'on les prendra « quand on aura le temps ». Or ce temps n'arrive jamais, précisément parce qu'on ne l'a pas décidé.

Et si les urgences qui remplissent vos journées n'étaient pas des problèmes à résoudre, mais des décisions que vous avez cessé de prendre ?

---

### En bref

L'urgence est une pression de temps ; l'importance est un poids de conséquences. Les confondre est une erreur de raisonnement, pas un défaut d'organisation. Une urgence permanente n'est pas une cause mais le symptôme d'une décision structurelle non prise. La bonne question n'est donc pas « comment aller plus vite ? » mais « de quelle décision repoussée cette urgence est-elle la conséquence ? ».

### Questions fréquentes

**Comment distinguer une urgence d'une décision réellement importante ?**
Une urgence se reconnaît à sa pression de temps ; une décision importante se reconnaît au poids de ses conséquences dans la durée. Une même situation peut être les deux, mais la plupart des urgences quotidiennes n'engagent presque rien à long terme. Le test : dans six mois, cette décision aura-t-elle encore de l'importance ? Si non, elle est urgente, pas importante.

**Faut-il ignorer les urgences ?**
Non. Il faut cesser de les considérer comme des problèmes en soi et commencer à les lire comme des signaux. Une urgence isolée se traite ; une urgence qui revient indique une décision de fond à prendre.

**Qu'est-ce qu'une décision stratégique dans ce contexte ?**
C'est une décision qui agit sur le système qui produit les urgences, et non sur l'urgence elle-même : redéfinir un rôle, clarifier une délégation, revoir un modèle. Elle est rarement urgente. Elle est presque toujours importante.`,
};

// ─────────────────────────────────────────────────────────────────────────────
// LES ARTICLES 2027 — un par mois, publié automatiquement le 8.
// Ordre stratégique de publication (différent de l'ordre des volumes).
// ─────────────────────────────────────────────────────────────────────────────

const janvier: Article = {
  slug: "pas-de-vacances-depuis-deux-ans",
  title: "« Pas de vacances depuis deux ans » — ce que ça dit vraiment",
  metaDescription:
    "82 % des dirigeants déclarent des troubles physiques ou psychologiques, 56 % ne peuvent pas s'arrêter quelques jours. Ne pas prendre de vacances n'est pas une preuve d'engagement : c'est un signal stratégique.",
  axe: "Santé du dirigeant",
  loi: "Les articles 2027",
  publication: "Janvier 2027",
  readingMinutes: 7,
  image: "/photos/tefery-06.webp",
  imageAlt: ALT,
  excerpt:
    "Les chiffres de la santé des dirigeants sont alarmants. Et vous êtes probablement dedans.",
  published: true,
  publishAt: "2027-01-08T04:00:00.000Z",
  body: `Vous l'avez dit à votre expert-comptable l'autre jour, entre deux portes : « Ça fait deux ans que je n'ai pas pris de vraies vacances. » Vous l'avez dit avec le sourire. Comme une plaisanterie.

**Ce n'est pas une plaisanterie. C'est un signal.**

## Ce que disent les chiffres

La Fondation MMA des Entrepreneurs du Futur et Bpifrance Le Lab ont interrogé 1 515 dirigeants de TPE, PME et ETI en 2025. Les résultats sont nets.

- **66 % des dirigeants travaillent plus de 45 heures par semaine.** 18 % font plus de 65 heures.
- **71 % dorment moins de 7 heures par nuit en semaine.**
- **82 % déclarent des troubles physiques ou psychologiques** — c'est 11 points de plus qu'en 2024.
- **34 % ont renoncé à consulter un médecin**, surtout par manque de temps.

Ces chiffres sont nationaux. Il n'existe pas de données spécifiques à la Martinique sur ce sujet. Mais rien ne laisse penser que les dirigeants martiniquais s'en sortent mieux. **Probablement moins bien.**

## Le chiffre qui dérange le plus

AG2R La Mondiale a interrogé plus de 300 dirigeants en septembre 2026. **56 % déclarent ne pas pouvoir s'arrêter quelques jours sans conséquences pour leur entreprise.** 64 % vivent un stress intense au moins de temps en temps.

Traduction : plus d'un dirigeant sur deux a bâti une entreprise qui ne peut pas fonctionner sans lui. Et en a payé le prix sur son sommeil, sa santé, sa vie familiale.

## Les congés que vous ne prenez pas vraiment

Le baromètre Fiducial des TPE (IFOP, été 2026) indique que les dirigeants de TPE prennent en moyenne **20,2 jours de congés par an, dont seulement 10,9 en été**. 3 patrons de TPE sur 10 ne prennent aucun congé d'été.

Et parmi ceux qui en prennent, l'enquête Swapn de juin 2026 (500 dirigeants) indique que **84 % restent connectés pendant leurs congés**. 58 % ont déjà renoncé à des vacances déjà planifiées à cause du travail.

> « Des "vacances" où vous répondez à vos mails deux fois par jour, ce ne sont pas des vacances. C'est du travail en maillot de bain. »

## Pourquoi c'est un problème stratégique, pas personnel

Un dirigeant épuisé prend de mauvaises décisions. C'est mécanique. Votre cerveau fatigué privilégie le court terme, surpondère le risque, et confond urgence et importance.

**Ce qui coûte à votre entreprise ce n'est pas votre absence quelques jours. C'est votre présence permanente en mode dégradé.**

Le baromètre Fondation MMA 2025 note que la surcharge de travail est la première cause de troubles du sommeil (48 %), devant l'incertitude économique (40 %). Autrement dit : ce qui vous empêche de dormir, ce n'est pas la conjoncture, c'est votre propre charge.

## Trois décisions à prendre maintenant

- **Bloquer 2 semaines consécutives dans votre agenda**, entre juin et août 2027, sans négocier avec vous-même.
- **Désigner la personne qui tient la boutique** pendant ces 2 semaines. Si cette personne n'existe pas, votre premier chantier des 6 prochains mois est de la créer — recruter, former, ou déléguer autrement.
- **Décider à l'avance ce qui peut vous joindre et ce qui ne peut pas.** Une urgence vraie, oui. Un client qui appelle parce qu'il préfère vous à votre équipe, non.

Si vous ne prenez pas ces 3 décisions, les chiffres de la fatigue dirigeante vont continuer de monter, et vous serez dedans.

---

### Sources

- Fondation MMA des Entrepreneurs du Futur et Bpifrance Le Lab, *Baromètre de la santé des dirigeants 2025*, enquête Occurrence, 1 515 dirigeants de TPE-PME-ETI
- AG2R La Mondiale, *Baromètre santé mentale des dirigeants et salariés*, Ipsos BVA, septembre 2026, 300+ dirigeants
- Fiducial, 84e baromètre des TPE, IFOP, été 2026
- Swapn, enquête juin 2026, 500 dirigeants`,
};

const fevrier: Article = {
  slug: "lire-son-bilan-en-20-minutes",
  title: "Lire son bilan en 20 minutes",
  metaDescription:
    "Trésorerie nette, capitaux propres, endettement, besoin en fonds de roulement, rémunération réelle : les 5 chiffres à regarder dans votre bilan, dans l'ordre, par quelqu'un qui en lit des centaines.",
  axe: "Chiffres & pilotage",
  loi: "Les articles 2027",
  publication: "Février 2027",
  readingMinutes: 8,
  image: "/photos/ambiance-carnet.webp",
  imageAlt: "Carnet ouvert, stylo et tasse de caf\u00e9 \u2014 l'\u00e9criture au calme",
  excerpt:
    "Le guide du dirigeant pressé, par quelqu'un qui en lit des centaines.",
  published: true,
  publishAt: "2027-02-08T04:00:00.000Z",
  body: `Vous recevez votre bilan de votre expert-comptable. Vous l'ouvrez. Vous voyez des tableaux, des lignes, des sigles. Vous le refermez. Vous vous dites que vous regarderez ça le week-end. Le week-end, vous ne regardez pas.

**Ce n'est pas que vous êtes paresseux. C'est que personne ne vous a jamais appris à lire votre bilan pour ce qu'il dit vraiment.**

## Pourquoi c'est urgent en 2026

Entre les 2e et 3e trimestres 2025, les défaillances d'entreprises en Martinique sont reparties à la hausse : +8,8 % puis +4,5 % sur un an d'après l'Insee. L'activité mesurée en heures rémunérées a reculé de 0,8 % sur l'année 2025.

Au niveau national, la Banque de France compte plus de 71 000 défaillances sur 12 mois à fin septembre 2026. La grande majorité sont des microentreprises.

Un bilan sain n'empêche pas les difficultés. **Mais un bilan lu à temps vous donne un an d'avance pour agir.**

## Les 5 choses à regarder, dans l'ordre

### 1. Votre trésorerie nette

C'est le premier chiffre à regarder. Prenez votre trésorerie, retirez vos dettes bancaires à court terme. Si c'est négatif, vous avez un problème. Si c'est positif et supérieur à trois mois de charges fixes, vous respirez.

### 2. Vos capitaux propres

Les capitaux propres, c'est ce que vaut votre entreprise sur le papier. S'ils baissent année après année, votre entreprise s'appauvrit, même si vous gagnez de l'argent. La Banque de France note qu'en 2025, les microentreprises françaises ont vu leurs capitaux propres augmenter de 7 %. Comparez votre évolution à ça.

### 3. Votre taux d'endettement net

Formule simple : (dette financière − trésorerie) ÷ capitaux propres. Au-delà de 1, vous êtes en zone sensible. Au-delà de 2, votre banquier commence à vous regarder différemment.

### 4. Votre besoin en fonds de roulement

C'est la trésorerie que vous bloquez en permanence pour faire tourner votre activité (stocks + clients à encaisser − fournisseurs à payer). S'il augmente plus vite que votre chiffre d'affaires, vous grandissez mal. Vous grandissez pour la banque, pas pour vous.

### 5. Votre rémunération réelle

Pas celle du bulletin de paie. Celle qui reste sur votre compte perso chaque mois, après avoir payé l'URSSAF, l'impôt et les charges sociales. Divisez par le nombre d'heures que vous passez dans l'entreprise. Vous aurez votre taux horaire réel.

> « Un dirigeant qui ne lit pas son bilan dirige à l'aveugle. Pendant que ça va. »

## Ce qu'il faut faire après

Si ces cinq chiffres vous paraissent inquiétants, ne les gardez pas pour vous. Prenez rendez-vous avec votre expert-comptable. Pas pour qu'il vous rassure. Pour qu'il vous explique. S'il n'explique pas, changez-en.

Et si vous ne comprenez toujours pas, c'est que vous avez besoin d'un regard extérieur sur votre entreprise. Pas un coach. Pas un consultant en stratégie. **Quelqu'un qui lit vraiment vos chiffres, et qui vous dit la vérité.**

---

### Sources

- Banque de France, *La situation financière des entreprises en 2025*, publié le 23 novembre 2026
- Banque de France, *Bulletin* juillet-août 2026 sur les PME et ETI
- Insee, *Conjoncture Martinique* n° 36 (septembre 2025) et n° 39 (avril 2026)
- Le Point, « Faillite d'entreprise », décembre 2026 — Données Banque de France sur les défaillances à fin septembre 2026`,
};

const mars: Article = {
  slug: "monter-ses-prix-sans-perdre-ses-clients",
  title: "Monter ses prix sans perdre ses clients",
  metaDescription:
    "La méthode en 5 étapes pour augmenter ses prix sans faire fuir ses clients. Pourquoi la peur de perdre des clients est démesurée, et comment tester le marché sans risque.",
  axe: "Prix & marge",
  loi: "Les articles 2027",
  publication: "Mars 2027",
  readingMinutes: 7,
  image: "/photos/tefery-10.webp",
  imageAlt: ALT,
  excerpt:
    "Le sujet qui fait transpirer tous les dirigeants. Et pourtant, il n'y a pas d'autre levier aussi rapide.",
  published: true,
  publishAt: "2027-03-08T04:00:00.000Z",
  body: `Vous savez qu'il faudrait monter vos prix. Vous le pensez depuis six mois. Peut-être même depuis deux ans. Et à chaque fois que vous êtes sur le point de le faire, la même peur revient : **je vais perdre mes clients.**

Cette peur est normale. Elle est aussi, dans la plupart des cas, démesurée par rapport à la réalité.

## Pourquoi c'est devenu urgent en Martinique

Le contexte martiniquais est particulier. Les prix alimentaires étaient 40 % plus élevés qu'en Hexagone en 2022, selon l'IEDOM. Et contre toute idée reçue, **les marges du commerce de détail en Martinique ne sont pas plus élevées que celles de l'Hexagone. Pour les petits commerces, elles sont plutôt inférieures.**

Ce paradoxe — tout coûte plus cher mais on gagne moins — s'explique par le coût des intrants, du transport, du foncier. Pour vous dirigeant, ça veut dire une chose : **vos marges sont structurellement serrées, et chaque augmentation de vos coûts rogne votre rentabilité sans que vous puissiez forcément répercuter.**

Sauf si vous le décidez.

## Ce que font vraiment les autres dirigeants

À l'échelle nationale, seuls 8 % des chefs d'entreprise de l'industrie déclaraient avoir augmenté leurs prix en octobre 2025, selon la Banque de France. L'inflation reste faible (+0,9 % en 2025 selon l'Insee). **Le marché ne vous pousse plus à augmenter. Mais vos coûts, eux, continuent de monter.**

Résultat : la plupart des dirigeants absorbent dans leur marge, année après année. Jusqu'au jour où il n'y a plus de marge à absorber.

> « Ne pas monter ses prix, ce n'est pas protéger ses clients. C'est se condamner à les servir avec une qualité qui baisse. »

## La méthode en 5 étapes

### 1. Faites l'inventaire honnête de vos prix actuels

Listez vos 5 principales offres. Pour chacune, écrivez : le prix d'il y a 3 ans, le prix aujourd'hui, le pourcentage d'augmentation. Si certains n'ont pas bougé depuis 2 ans, vous avez perdu entre 6 et 10 % de marge sans vous en rendre compte, juste à cause de l'inflation cumulée.

### 2. Identifiez vos clients non-sensibles au prix

Pas tous vos clients ont la même sensibilité. Vos clients fidèles depuis plus de 2 ans, ceux qui vous recommandent, ceux pour qui vous êtes devenu un partenaire — ces clients-là partent rarement pour 10 % de plus. **Ils négocient parfois. Ils ne quittent presque jamais.**

### 3. Augmentez d'abord sur les nouveaux contrats

C'est l'étape qui fait le moins peur. Tous vos nouveaux devis à partir de maintenant partent au nouveau prix. Vous ne touchez pas aux clients existants. Vous testez le marché sans risque. Si vos nouveaux clients signent au nouveau prix, c'est que le marché l'accepte.

### 4. Prévenez vos clients existants deux mois à l'avance

Un mail, un appel, peu importe. Expliquez clairement, sans vous justifier excessivement. Donnez la date d'effet. **N'offrez pas de contre-partie sauf si on vous en demande une.** Un professionnel qui monte ses prix est un professionnel sérieux, pas un fournisseur qu'on doit convaincre de rester gentil.

### 5. Acceptez que certains partent

C'est la partie la plus dure, et c'est aussi la plus saine. Si 10 % de vos clients partent après une hausse de 15 %, et que les 90 % restants acceptent, **votre chiffre d'affaires sur ces clients augmente de 3,5 % et votre charge de travail diminue de 10 %**. Vous gagnez sur deux tableaux.

Les clients qui partent pour 15 % de plus sont les clients qui ne reconnaissent pas la valeur de ce que vous faites. Ce ne sont pas les clients que vous voulez garder.

## Un mot sur le contexte local

En Martinique, le contexte « vie chère » rend les hausses de prix sensibles dans la distribution alimentaire — la DGCCRF a d'ailleurs relevé en décembre 2026 des baisses de 10,6 % sur certains produits du protocole. **Mais ces données concernent la grande distribution, pas les services aux entreprises.**

Si vous vendez un service, un conseil, une prestation à forte valeur ajoutée, vous n'êtes pas sur le même marché. Le cadre réglementaire sur la vie chère ne s'applique pas à vous. Votre contrainte est ailleurs : dans votre peur, pas dans la loi.

---

### Sources

- IEDOM, *Analyse des marges dans la chaîne de la distribution alimentaire en Martinique*, n° 860, février 2026 (données comptables 2023)
- Banque de France, *Enquête mensuelle de conjoncture*, novembre 2025 — 8 % des industriels ont augmenté leurs prix en octobre 2025
- Insee, inflation 2025 (+0,9 %), cité par l'Ordre des experts-comptables
- DGCCRF, 6e bilan de l'accord vie chère, 14 décembre 2026, cité par RCI`,
};

const avril: Article = {
  slug: "le-vrai-cout-de-vos-clients",
  title: "Le vrai coût de vos clients",
  metaDescription:
    "Tous vos clients ne vous rapportent pas. Retards de paiement, demandes hors contrat, rentabilité négative : la méthode simple pour savoir qui vous coûte vraiment, et quoi en faire.",
  axe: "Rentabilité",
  loi: "Les articles 2027",
  publication: "Avril 2027",
  readingMinutes: 7,
  image: "/photos/ambiance-cafe-laptop.webp",
  imageAlt: "Tasse de caf\u00e9 et ordinateur sur un bureau chaleureux",
  excerpt:
    "Tous ne vous rapportent pas. Certains vous coûtent — sans que vous le sachiez.",
  published: true,
  publishAt: "2027-04-08T04:00:00.000Z",
  body: `Vous avez un client qui vous appelle 15 fois par mois. Un autre qui paie toujours avec 45 jours de retard. Un troisième qui exige des devis gratuits à chaque demande. Vous les gardez parce que vous vous dites qu'ils contribuent au chiffre d'affaires.

**Vous vous trompez. Certains clients vous appauvrissent.**

## Les retards de paiement : un problème national

L'Observatoire des délais de paiement de la Banque de France publie chaque année des chiffres qui devraient faire réfléchir tout dirigeant.

En 2025, **les retards de paiement privent les PME et microentreprises de 13 milliards d'euros de trésorerie.** Le retard moyen est de 13,4 jours fin 2025, légèrement au-dessus de la moyenne européenne.

Pire : les 10 % d'entreprises aux délais les plus longs voient leur situation se dégrader. Et **moins d'une grande entreprise sur deux respecte le délai légal de 60 jours**.

L'enquête Coface de juin 2025 (690 sociétés) est plus sévère encore : **pour les TPE, le retard moyen monte à 46 jours. Et 58 % des TPE jugent l'impact « très important » ou « critique » sur leur activité.**

> « Quand un client paie en retard, c'est votre entreprise qui finance la sienne. Gratuitement. »

## Ce qu'il n'existe pas en statistiques — et qu'il faut calculer soi-même

Il n'existe aucune étude fiable sur la rentabilité réelle par client dans les TPE. Chaque dirigeant doit la calculer lui-même. Peu le font. Beaucoup découvrent, quand ils le font, que **20 % de leurs clients font 80 % de leur rentabilité — et que certains clients ont une rentabilité négative.**

## La méthode simple pour savoir qui vous coûte vraiment

Prenez une feuille, listez vos 10 plus gros clients de l'année 2026. Pour chacun, remplissez trois colonnes.

**Colonne 1 — Chiffre d'affaires annuel.** Le montant total qu'il vous a facturé en 2026, hors taxes.

**Colonne 2 — Heures passées pour lui.** Le temps que vous et votre équipe lui avez consacré. Pas que la prestation facturée. Tout : les relances, les appels, les demandes hors contrat, les réunions non facturées, les devis refaits.

**Colonne 3 — Délai de paiement moyen.** Combien de jours en moyenne entre l'émission de votre facture et l'encaissement. Pas le délai contractuel. Le délai réel.

Maintenant, divisez la colonne 1 par la colonne 2. Vous obtenez votre taux horaire réel par client. Comparez-le à votre taux horaire cible. **Les écarts vont vous surprendre.**

## Les 3 profils de clients à identifier

### Le client rentable et simple

Il paie à temps, il ne vous demande que ce qui est prévu, sa rentabilité est bonne. C'est votre socle. **Chouchoutez-le. Demandez-lui des recommandations. Fidélisez-le avec un service exceptionnel.** Vous avez peu de ces clients. Ils font votre entreprise.

### Le client rentable mais énergivore

Il paie bien, mais il vous bouffe. Beaucoup de demandes, beaucoup d'exigences, peu de reconnaissance. **Vous devez le recadrer, pas le perdre.** Cadre contractuel plus strict, horaires de disponibilité clairs, surcoûts pour les demandes hors contrat. S'il accepte, vous gagnez. S'il refuse, vous découvrez qu'il n'était pas si rentable que ça.

### Le client non rentable

Il paie peu, paie tard, demande beaucoup. Il vous épuise pour une marge quasi nulle. **Vous devez le quitter, proprement, ou augmenter votre prix de 30-40 % en prévenant à l'avance.** Dans les deux cas, vous gagnerez. Soit vous récupérez du temps, soit vous récupérez de la marge.

## Ce qui change quand vous faites l'exercice

Les dirigeants qui prennent le temps de faire ce calcul, une fois, découvrent qu'ils peuvent souvent **perdre 20 % de leurs clients et gagner 15 % de marge supplémentaire**. Parce que le temps libéré est réaffecté aux clients rentables.

C'est une décision stratégique simple. Elle demande juste le courage de regarder ses chiffres et d'accepter ce qu'ils disent.

---

### Sources

- Banque de France, *Observatoire des délais de paiement*, rapport annuel 2025
- Coface, enquête de juin 2025 sur les délais de paiement, 690 sociétés (données nationales)`,
};

const mai: Article = {
  slug: "trois-ans-ne-font-pas-de-vous-un-dirigeant-installe",
  title: "Trois ans ne font pas de vous un dirigeant installé",
  metaDescription:
    "En Martinique, 88 % des entreprises tiennent trois ans. Mais tenir n'est pas être installé. Les trois questions qui disent si votre entreprise est vraiment installée.",
  axe: "Le dirigeant",
  loi: "Les articles 2027",
  publication: "Mai 2027",
  readingMinutes: 6,
  image: "/photos/tefery-08.webp",
  imageAlt: ALT,
  excerpt:
    "Il y a une différence entre survivre trois ans et bâtir une entreprise. En Martinique, on la mesure mal.",
  published: true,
  publishAt: "2027-05-08T04:00:00.000Z",
  body: `Vous avez passé le cap des trois ans. Tout le monde vous félicite. On vous dit que c'est le signe d'un dirigeant installé. Statistiquement, c'est presque vrai. **Dans la réalité, ça ne veut rien dire.**

En Martinique, 88 % des entreprises créées au premier semestre 2018 étaient encore actives à trois ans. À cinq ans, elles étaient encore 80 %. Ces chiffres sont meilleurs qu'en France hexagonale, où à peine 7 sur 10 tiennent trois ans. C'est l'Insee qui le dit.

## Ce que ces chiffres ne disent pas

Être encore inscrit au registre, ce n'est pas être installé. C'est juste ne pas avoir fermé.

Sur ces entreprises qui ont tenu, combien gagnent correctement leur vie ? Combien ont des process qui tournent sans le dirigeant ? Combien pourraient se vendre demain à un prix décent ? On ne le sait pas. Les statistiques comptent les survivantes, pas les vraies entreprises.

Et pour celles qui ont perdu leur activité, sept sur dix citent la difficulté financière comme cause principale. Pas la stratégie, pas la vision. L'argent qui manque, au mauvais moment, pour la mauvaise raison.

> « Tenir trois ans, c'est une étape. Être installé, c'est une décision. »

## Les trois questions qui comptent vraiment

Si vous voulez savoir si vous êtes vraiment installé, ne regardez pas votre ancienneté. Posez-vous ces trois questions :

- **Est-ce que je me paie correctement** — au moins ce que je gagnerais comme salarié avec les mêmes compétences ?
- **Est-ce que mon entreprise tient sans moi** — au moins deux semaines d'affilée, sans que tout s'arrête ?
- **Est-ce que mes clients viennent d'ailleurs que de mon réseau direct** — et pas uniquement des gens que je connais personnellement ?

Si vous répondez oui aux trois, vous êtes installé. Si vous répondez non à une seule, vous êtes encore en train de construire. Ce n'est pas grave. C'est normal. **Mais appelez les choses par leur nom.**

## Ce qu'il faut regarder en 2027

L'Insee a recensé 8 104 créations d'entreprises en Martinique en 2025. Beaucoup vont franchir le cap des trois ans en 2028. La question n'est pas de savoir combien tiendront. C'est de savoir combien deviendront des vraies entreprises.

Pour vous qui êtes déjà passé par là, la question est différente. Vous avez tenu. Maintenant, qu'est-ce que vous voulez construire ?

---

### Sources

- Insee, *Insee Analyses Martinique* n° 85, octobre 2026 — Survie des entreprises créées en Martinique au 1er semestre 2018
- Insee, « Créations d'entreprises en 2025, Martinique (972) », 6 août 2026`,
};

const juin: Article = {
  slug: "arreter-une-activite-qui-ne-marche-plus",
  title: "Arrêter une activité qui ne marche plus",
  metaDescription:
    "Arrêter n'est pas faire faillite. Les 4 signaux qui doivent alerter, à qui en parler, et pourquoi décider d'arrêter à temps préserve votre capital — y compris votre capital psychique.",
  axe: "Décision",
  loi: "Les articles 2027",
  publication: "Juin 2027",
  readingMinutes: 7,
  image: "/photos/ambiance-ecrire.webp",
  imageAlt: "Une main qui \u00e9crit dans un carnet, \u00e0 c\u00f4t\u00e9 d'un caf\u00e9",
  excerpt: "Comment décider, quand, et à qui en parler.",
  published: true,
  publishAt: "2027-06-08T04:00:00.000Z",
  body: `Il y a un sujet dont personne ne parle quand on est dirigeant. **Arrêter.**

On vous a appris à démarrer. On vous a appris à persévérer. On vous a appris à rebondir. Personne ne vous a appris à savoir quand s'arrêter. Et pourtant, c'est une décision stratégique comme une autre. Peut-être la plus importante.

## Arrêter, ce n'est pas faire faillite

L'Insee fait une distinction qu'il est utile de comprendre. **Une défaillance**, c'est l'ouverture d'une procédure judiciaire — tribunal, mandataire, liquidation. **Une cessation**, c'est simplement l'arrêt volontaire de l'activité.

Toutes les défaillances ne mènent pas à une cessation. Toutes les cessations ne sont pas des défaillances. **Arrêter volontairement votre entreprise avant qu'elle ne s'effondre est une décision saine, pas un échec.**

## Les chiffres qui remettent les choses en perspective

Selon Bpifrance Le Lab, 52 000 entreprises disparaissent chaque année en France depuis l'an 2000. Un dirigeant sur deux a déjà connu une période « dans le rouge ».

Au 3e trimestre 2025, les radiations d'entreprises ont bondi de 35,7 % sur un an en France, selon Infogreffe. **En Martinique, de 76,1 %.** Attention : une radiation n'est pas forcément un échec. Elle inclut aussi des régularisations administratives et des arrêts volontaires.

> « Arrêter à temps, c'est préserver votre capital. Et le plus précieux, c'est votre capital psychique. »

## Les 4 signaux qui doivent vous alerter

- **Votre marge nette baisse depuis 3 exercices consécutifs**, malgré vos efforts commerciaux.
- **Vous ne vous payez plus correctement** depuis plus de 12 mois, et vous puisez dans votre épargne personnelle pour tenir.
- **Le secteur se transforme** et votre modèle économique n'a plus de place dedans — pas dans 5 ans, maintenant.
- **Vous n'avez plus envie** et ça dure depuis plus d'un an. Le désir d'entreprendre ne se force pas indéfiniment.

## À qui en parler

Pas à votre conjoint en premier. Il ou elle est trop proche, trop concerné émotionnellement, et vous allez le ou la contaminer de votre angoisse. Parlez-lui, oui, mais pas en premier.

Parlez d'abord à un dirigeant qui a déjà traversé ça. Pas un ami qui n'a jamais entrepris. Un pair. Si vous n'en connaissez pas, demandez à votre CCI ou à votre réseau professionnel. Ils ont tous des contacts.

Parlez ensuite à votre expert-comptable. Pas pour qu'il vous dise quoi faire. Pour qu'il vous aide à voir exactement où vous en êtes financièrement.

Enfin, si vous êtes en difficulté caractérisée, les dispositifs de prévention existent. **Le tribunal de commerce propose un mandataire ad hoc ou une conciliation. C'est confidentiel. C'est gratuit.** Et ça peut sauver votre entreprise ou vous permettre de l'arrêter proprement.

## Ce qui reste quand on arrête

Selon Bpifrance Le Lab, **63 % des entrepreneurs passés par une liquidation judiciaire se retrouvent en précarité financière**. C'est précisément pour éviter ça qu'il faut décider d'arrêter à temps, pas quand on n'a plus le choix.

Arrêter, c'est libérer du temps, du capital, de l'énergie mentale. C'est aussi, parfois, la décision qui vous permet de reconstruire autre chose. 80 % des cédants potentiels, d'après Bpifrance, préfèrent rester plus longtemps à la tête de leur entreprise plutôt que de la fermer. Souvent, ils auraient dû décider plus tôt.

---

### Sources

- Bpifrance Le Lab, *Rebondir — Les dirigeants face à l'échec entrepreneurial*, octobre 2025 (881 dirigeants interrogés)
- Bpifrance Le Lab, *Transmission en France*, novembre 2025
- Infogreffe, communiqué du 23 octobre 2025 sur les radiations au 3e trimestre 2025
- Insee, *Conjoncture Martinique* n° 35 et n° 36 — Distinction défaillance et cessation`,
};

const juillet: Article = {
  slug: "deleguer-pourquoi-vous-ne-le-faites-pas-vraiment",
  title: "Déléguer — pourquoi vous ne le faites pas vraiment",
  metaDescription:
    "Tous les dirigeants savent qu'il faut déléguer. Peu le font. Les 4 vrais freins (dont trois ne sont pas opérationnels) et la méthode pour commencer vraiment, une tâche par mois.",
  axe: "Organisation",
  loi: "Les articles 2027",
  publication: "Juillet 2027",
  readingMinutes: 8,
  image: "/photos/ambiance-plante.webp",
  imageAlt: "Plante en pot contre un mur \u00e0 l'enduit chaud",
  excerpt:
    "Le mot est dans toutes les bouches. La pratique, presque dans aucune entreprise.",
  published: true,
  publishAt: "2027-07-08T04:00:00.000Z",
  body: `Tous les dirigeants savent qu'il faut déléguer. Tous le répètent. Peu le font vraiment. **Ce n'est pas qu'ils sont paresseux ou incompétents. C'est que personne ne leur a jamais expliqué pourquoi ils ne le font pas.**

## Pas de grande étude disponible sur ce sujet

Il faut être honnête : il n'existe pas d'enquête institutionnelle de référence sur la délégation dans les TPE-PME françaises. Les articles disponibles sont majoritairement des blogs de conseil, sans données chiffrées exploitables.

Ce qu'on a de solide vient d'études adjacentes :

- Dans le baromètre SDI de septembre 2025 (1 608 dirigeants de TPE), « **pas besoin, préfère travailler seul(e)** » figure parmi les raisons invoquées pour ne pas recruter. C'est un indice fort.
- Bpifrance Le Lab identifie en novembre 2025 un nouveau profil de cédant : plus jeune, qui transmet à cause d'une **charge de travail ou psychologique trop forte**. Ces dirigeants ont préféré vendre plutôt que déléguer. Signal clinique.
- Le baromètre Fondation MMA 2025 (voir article de janvier) montre qu'**un dirigeant sur deux ne peut pas s'arrêter quelques jours sans conséquences**. C'est la preuve directe d'une délégation inexistante ou insuffisante.

## Les 4 vrais freins (dont trois ne sont pas opérationnels)

### Frein 1 — Le perfectionnisme qui déguise la peur

« Personne ne le fera aussi bien que moi. » C'est la phrase que tous les dirigeants prononcent. C'est aussi un mensonge qu'ils se racontent. **En vérité, ils ont peur de voir leur travail fait différemment, parce que si quelqu'un d'autre peut le faire, alors leur valeur personnelle se trouble.**

Cette peur n'est pas opérationnelle. Elle est identitaire. Et tant qu'elle n'est pas nommée, elle commande.

### Frein 2 — L'illusion du temps court

« Le temps de lui expliquer, je l'ai fait dix fois. » Vrai sur une fois. Faux sur 100 fois. Si une tâche se répète 100 fois dans l'année, former quelqu'un 10 heures une fois pour toutes vous fait économiser 90 heures. **C'est de l'arithmétique.** Ceux qui ne délèguent pas ne refusent pas d'investir — ils refusent de voir ce que cet investissement rapporte.

### Frein 3 — L'absence de système

Vous ne pouvez pas déléguer ce qui n'est pas documenté. Si votre entreprise fonctionne grâce à votre tête et à vos habitudes, elle ne se délègue pas, elle se transmet par osmose. **Déléguer sans système, c'est juste donner du travail en espérant que ça passe.** Ça ne passe presque jamais.

### Frein 4 — La peur de l'identité perdue

Si votre entreprise tourne sans vous, qui êtes-vous ? Cette question est inconsciente, mais elle gouverne beaucoup de dirigeants. **Ils maintiennent leur indispensabilité pour maintenir leur raison d'être.** Elle les épuise. Elle les emprisonne. Mais elle les rassure sur ce qu'ils sont.

> « Déléguer n'est pas une compétence managériale. C'est un travail intérieur qu'on déguise en question d'organisation. »

## La méthode pour commencer vraiment

### Étape 1 — Tenir un journal de temps pendant 2 semaines

Notez tout ce que vous faites par tranches de 30 minutes. Ne trichez pas. À la fin, vous aurez la vraie photo de votre semaine, pas celle que vous imaginez.

### Étape 2 — Classer en 4 catégories

Pour chaque tâche, demandez-vous : seulement moi peux le faire (**Faire**) ? Quelqu'un d'autre pourrait le faire si je lui apprenais (**Former**) ? Quelqu'un d'autre pourrait le faire tout de suite si je lui transférais (**Déléguer**) ? Personne ne devrait le faire du tout (**Supprimer**) ?

### Étape 3 — Commencer par Supprimer

Avant de déléguer, supprimez. Beaucoup de tâches que vous faites n'ont pas besoin d'être faites du tout. **C'est la délégation la plus efficace du monde : celle qui n'a plus besoin d'exister.**

### Étape 4 — Choisir une tâche par mois à transférer

Pas dix. Une. La délégation est un muscle qui se construit, pas une décision qui se prend en une fois. Une tâche par mois pendant un an, c'est 12 tâches transférées. **Un dirigeant qui tient ce rythme libère entre 15 et 20 heures par semaine en 12 mois.**

Et si après avoir essayé, vous sentez que le vrai blocage n'est ni dans votre équipe ni dans vos process, c'est que le travail est ailleurs. Dans votre identité de dirigeant. Ça aussi, ça se travaille.

---

### Sources

- Baromètre SDI, septembre 2025, 1 608 dirigeants de TPE
- Bpifrance Le Lab, *Transmission en France*, novembre 2025 (profil du nouveau cédant)
- Fondation MMA des Entrepreneurs du Futur et Bpifrance Le Lab, *Baromètre santé des dirigeants 2025*
- Précision : aucune enquête institutionnelle dédiée à la délégation dans les TPE-PME n'était disponible à la rédaction de cet article (décembre 2026).`,
};

const aout: Article = {
  slug: "travailler-beaucoup-pour-gagner-peu",
  title: "Travailler beaucoup pour gagner peu",
  metaDescription:
    "Le piège silencieux des dirigeants martiniquais : travailler plus pour compenser une marge qui baisse. Pourquoi le vrai levier n'est pas de travailler plus, mais d'arrêter ce qui ne paie pas.",
  axe: "Rentabilité",
  loi: "Les articles 2027",
  publication: "Août 2027",
  readingMinutes: 6,
  image: "/photos/tefery-11.webp",
  imageAlt: ALT,
  excerpt: "Le piège silencieux des dirigeants martiniquais.",
  published: true,
  publishAt: "2027-08-08T04:00:00.000Z",
  body: `Vous travaillez 60 heures par semaine. Vous êtes au bureau le samedi. Vous répondez aux mails le dimanche soir. Et à la fin du mois, ce qui reste sur votre compte personnel ressemble à un salaire de cadre moyen.

**Vous n'êtes pas seul.** Vous êtes même dans la norme d'une économie martiniquaise que l'IEDOM décrit en 2025 comme « stabilisée, mais sans nouveau souffle ».

## Ce que dit vraiment la conjoncture

Au troisième trimestre 2025, l'activité en Martinique a reculé de 1,5 % sur un an, d'après l'Insee. Ça peut sembler peu. Pour un dirigeant qui a déjà des marges serrées, c'est beaucoup.

L'IEDOM, dans son rapport annuel 2025, note que **l'incertitude reste forte pour les chefs d'entreprise**. Traduction concrète : vous ne savez pas si le mois prochain ressemblera à celui-ci. Donc vous ne décidez pas. Donc vous subissez.

> « Travailler plus pour compenser une marge qui baisse, ce n'est pas une stratégie. C'est une fuite. »

## Pourquoi le travail en plus ne règle rien

Quand votre marge se contracte, il y a deux façons de réagir. La première : travailler plus pour faire plus de chiffre. C'est celle que choisissent 9 dirigeants sur 10. Elle épuise.

La seconde : regarder vos chiffres, identifier ce qui rapporte vraiment, et arrêter le reste. Elle demande du courage. Elle change tout.

Si vous vendez 15 prestations différentes, il y en a probablement 3 qui font 80 % de votre marge. Les 12 autres vous occupent, vous fatiguent, et vous rapportent peu. **Le vrai levier n'est pas de travailler plus. C'est d'arrêter ce qui ne paie pas.**

## Trois décisions à prendre ce mois-ci

- **Faire la liste de vos offres** et noter à côté de chacune sa vraie rentabilité (pas le chiffre d'affaires, la marge nette après votre temps passé).
- **Identifier les 3 offres qui portent l'essentiel** — celles sans lesquelles votre entreprise s'effondrerait vraiment.
- **Décider ce que vous arrêtez d'ici fin mars** — et à qui vous le dites. Ce n'est pas de l'abandon, c'est de la concentration.

Travailler moins pour gagner plus n'est pas un slogan. C'est une décision stratégique que les chiffres de votre entreprise peuvent vous aider à prendre. Encore faut-il accepter de les regarder.

---

### Sources

- IEDOM, *Rapport annuel économique de la Martinique 2025*, publié le 30 juin 2026
- Insee, *Conjoncture Martinique* n° 37, janvier 2026 — Recul de l'activité de 1,5 % sur un an au 3e trimestre 2025`,
};

const septembre: Article = {
  slug: "preparer-la-rentree-du-dirigeant",
  title: "Préparer la rentrée du dirigeant",
  metaDescription:
    "La rentrée n'est pas la suite de l'été : c'est le début des quatre mois les plus stratégiques de l'année. Trois décisions à prendre avant septembre pour ne pas subir la fin d'année.",
  axe: "Stratégie",
  loi: "Les articles 2027",
  publication: "Septembre 2027",
  readingMinutes: 7,
  image: "/photos/ambiance-salon.webp",
  imageAlt: "Coin salon chaleureux, fauteuil et coussins terracotta",
  excerpt:
    "Trois décisions à prendre avant septembre, pour ne pas subir les trois derniers mois de l'année.",
  published: true,
  publishAt: "2027-09-08T04:00:00.000Z",
  body: `La rentrée des dirigeants ressemble trop souvent à la rentrée des salariés : on reprend là où on s'était arrêté. **C'est une erreur stratégique.** La fin d'année est le moment où se jouent les décisions les plus importantes — clôture, budget, investissements, embauches.

Si vous reprenez sur la lancée, vous passez votre automne en pilote automatique.

## Le contexte économique à avoir en tête

Le 82e baromètre semestriel de Bpifrance Le Lab (janvier 2026, 4 722 dirigeants interrogés) indique **une confiance en hausse pour 2026, après trois années de baisse**. L'indicateur d'activité gagne 7 points.

Mais les dirigeants restent prudents sur deux sujets : l'embauche et l'investissement. **42 % comptaient investir en 2026** selon le baromètre Bpifrance-Rexecode du 3e trimestre — c'est 3 points de moins qu'un an avant.

11 % des dirigeants ont eu des difficultés à financer leurs investissements. 2 % des bénéficiaires d'un PGE craignent de ne pas pouvoir le rembourser.

## Pourquoi la rentrée compte double

En septembre, votre tête est reposée (ou devrait l'être). Vous avez du recul. Les trois mois qui suivent décident d'une grande partie de l'année qui vient.

**Septembre-octobre, c'est quand vous engagez les investissements de 2027.** Les recrutements, les contrats fournisseurs, les lancements. Si vous reportez ces décisions à décembre, vous les prendrez dans le stress de la clôture et de la fatigue de fin d'année. Mauvais moment pour trancher.

> « La rentrée n'est pas la suite de l'été. C'est le début des quatre mois les plus stratégiques de l'année. »

## Les 3 décisions à prendre avant septembre

### 1. Décider ce que vous arrêtez d'ici fin 2026

Un contrat qui ne fonctionne pas. Une offre qui ne décolle pas. Un collaborateur qui n'est plus en phase. Un projet qui traîne depuis 18 mois. **Vous entrez en 2027 avec ce que vous n'avez pas arrêté en 2026.** Nommez une chose. Fixez une date. Prévenez les personnes concernées avant le 15 septembre.

### 2. Décider votre chantier principal de la fin d'année

Un seul. Pas trois. Un chantier qui change quelque chose de structurel dans votre entreprise. Un recrutement clé, une offre refondue, un système qui manque, un partenariat stratégique. **Ce que vous ne décidez pas en septembre, vous ne le ferez pas avant mars.**

### 3. Décider votre rythme personnel de septembre à décembre

Combien de jours de télétravail. Quels créneaux non négociables. Quels engagements extérieurs vous acceptez et lesquels vous refusez. **Si vous ne fixez pas votre cadre, vos clients et vos équipes le fixeront pour vous — et il ne vous conviendra pas.**

## Ce que les dirigeants qui réussissent leur rentrée font différemment

- Ils prennent un vrai week-end hors du quotidien fin août, pour réfléchir sans urgence.
- Ils prennent une décision importante avant le 10 septembre, pour donner le ton de l'automne.
- Ils regardent leurs chiffres au 30 juin avant d'engager quoi que ce soit, pas ceux de l'année précédente.
- Ils préviennent leurs équipes des changements à venir dès la deuxième semaine de septembre, pas en novembre.

La rentrée est un privilège stratégique. Elle ne se joue pas dans les jours qui suivent, mais dans la semaine qui les précède. **Ce que vous décidez fin août détermine votre septembre. Ce que vous faites en septembre détermine votre 2027.**

---

### Sources

- Bpifrance Le Lab, 82e baromètre semestriel de conjoncture TPE-PME, janvier 2026, 4 722 dirigeants interrogés
- Bpifrance Le Lab et Rexecode, baromètre trésorerie, investissement et croissance des PME-TPE, 3e trimestre 2026
- Les Échos, « Les trois priorités des dirigeants de TPE pour la rentrée 2026 », juillet 2026, citant le baromètre Fiducial`,
};

const octobre: Article = {
  slug: "ce-que-vaut-votre-entreprise-quand-elle-tourne-sans-vous",
  title: "Ce que vaut votre entreprise quand elle tourne sans vous",
  metaDescription:
    "La décote « homme clé » est reconnue par la DGFiP et a déjà été portée à 40 % en jurisprudence. Les 5 facteurs qui font chuter la valeur de votre entreprise, et quoi faire dès cette année.",
  axe: "Valorisation",
  loi: "Les articles 2027",
  publication: "Octobre 2027",
  readingMinutes: 8,
  image: "/photos/ambiance-texture.webp",
  imageAlt: "Texture d'enduit dans les tons terracotta et bordeaux",
  excerpt:
    "La décote « homme clé » est réelle. Elle peut atteindre 40 % de la valeur de votre entreprise.",
  published: true,
  publishAt: "2027-10-08T04:00:00.000Z",
  body: `Vous dirigez votre entreprise depuis 10 ans. Vous connaissez chaque client. Vous validez chaque devis. Vous êtes le premier interlocuteur de vos équipes. **Vous pensez que c'est une force. En termes de valorisation, c'est votre plus grande faiblesse.**

## La décote « homme clé » existe officiellement

Le guide d'évaluation 2026 de la Direction générale des Finances publiques (DGFiP) reconnaît officiellement la décote « homme clé » dans la valorisation des entreprises. Il ne la chiffre pas précisément — c'est au cas par cas.

**Une décision de la cour administrative d'appel de Bordeaux l'a déjà portée à 40 %** sur des titres non cotés. Autrement dit : une entreprise qui dépend trop de son dirigeant peut perdre jusqu'à 40 % de sa valeur au moment de la vente.

Les multiples d'EBE (excédent brut d'exploitation) classiques pour les TPE varient de 4 à 7 fois selon la récurrence du chiffre d'affaires et, précisément, la dépendance au dirigeant. Ces chiffres viennent de cabinets de conseil en transmission, pas de sources institutionnelles — à prendre comme ordre de grandeur.

## Un chiffre qui dit tout

Bpifrance Le Lab a publié en novembre 2025 une statistique qui résume le drame : **70 % des dirigeants qui prévoient de transmettre dans plus d'un an n'ont pas commencé la préparation ou n'en sont qu'à la réflexion.**

Traduction : la majorité des dirigeants qui vont vendre dans les 2 à 5 ans vendront moins cher qu'ils ne pourraient, parce qu'ils n'auront pas eu le temps de rendre leur entreprise moins dépendante d'eux.

> « La question n'est pas "combien vaut mon entreprise". C'est "combien vaudrait mon entreprise si je partais demain". »

## Les 5 facteurs qui font chuter la valeur

### 1. Le dirigeant tient les relations clients

Si vos clients principaux viennent vous voir vous, pas votre entreprise, un acquéreur va craindre leur départ. **Une relation client transférée à un collaborateur ou formalisée dans un contrat long vaut deux fois plus qu'une relation personnelle.**

### 2. La concentration client

Si vos 3 plus gros clients font 50 % de votre chiffre d'affaires, chaque départ est catastrophique. Un acquéreur applique une décote de concentration. **Aucun client ne devrait faire plus de 15 à 20 % du CA.**

### 3. L'absence de process documentés

Si votre entreprise fonctionne grâce à votre mémoire et à vos habitudes, elle ne se transmet pas. Elle s'éteint quand vous partez. **Un acquéreur veut des procédures écrites, pas des connaissances implicites.**

### 4. L'équipe sous-staffée en niveau 2

Si vous n'avez personne qui peut prendre des décisions importantes à votre place, votre entreprise est une pyramide à un seul sommet. Elle s'effondre si on retire la pointe. **Un bras droit identifié et formé augmente significativement la valeur.**

### 5. L'absence de contrats pluriannuels

Un chiffre d'affaires récurrent et contractualisé vaut beaucoup plus qu'un chiffre d'affaires projet par projet. **Chaque contrat annuel ou pluriannuel renforce la valorisation.**

## Un nouveau profil de vendeur qui doit vous alerter

Bpifrance Le Lab identifie en 2025 un nouveau type de cédant : **plus jeune que par le passé, qui vend non pas pour partir à la retraite, mais à cause d'une charge de travail ou psychologique trop forte**, ou pour « changer d'air ».

Ces dirigeants vendent dans l'urgence, souvent après avoir craqué. Ils vendent mal. Ils vendent moins cher. **Et ils vendent surtout parce qu'ils n'ont pas construit une entreprise qui tourne sans eux.**

## Ce que vous pouvez faire dès cette année

- **Faire évaluer votre entreprise** par un professionnel, aujourd'hui, pour avoir un point de départ chiffré.
- **Lister les décisions que vous prenez seul** et qui pourraient être documentées en procédure.
- **Identifier un bras droit potentiel** — à recruter ou à faire monter — qui prend 30 % de vos décisions dans l'année.
- **Formaliser vos relations clients principales** : présenter votre équipe, co-signer les contrats, rendre visible la structure, pas que vous.

Augmenter la valeur de votre entreprise n'est pas une opération financière. **C'est le même travail que de reprendre du temps pour vous. Rendre votre entreprise indépendante de vous vous libère d'un côté, et augmente votre patrimoine de l'autre.**

Les deux avancent ensemble. Ou pas du tout.

---

### Sources

- DGFiP, *Guide de l'évaluation des entreprises*, édition 2026 — Reconnaissance de la décote « homme clé » (non chiffrée)
- Cour administrative d'appel de Bordeaux — Décote « homme clé » appliquée à 40 % sur titres non cotés (jurisprudence citée par France Capital Transmission)
- Bpifrance Le Lab, *Transmission en France*, novembre 2025 — Statistique des 70 % de dirigeants non préparés, nouveau profil de cédant
- Précision : les multiples d'EBE (4 à 7 fois) cités proviennent de cabinets de conseil en transmission, non d'études institutionnelles.`,
};

const novembre: Article = {
  slug: "transmettre-son-entreprise",
  title: "Transmettre son entreprise avant qu'il soit trop tard",
  metaDescription:
    "40 % des dirigeants veulent transmettre dans les 5 ans, soit 370 000 entreprises. Préparer une cession prend 3 à 5 ans. Ce qui change en 2027, et pourquoi la Martinique est un angle mort.",
  axe: "Transmission",
  loi: "Les articles 2027",
  publication: "Novembre 2027",
  readingMinutes: 8,
  image: "/photos/ambiance-carnet.webp",
  imageAlt: "Carnet et caf\u00e9, pause d'\u00e9criture",
  excerpt: "Ce qui change en 2027, et pourquoi la Martinique est un angle mort.",
  published: true,
  publishAt: "2027-11-08T04:00:00.000Z",
  body: `40 % des dirigeants de TPE, PME et ETI françaises veulent transmettre leur entreprise dans les 5 ans. Ça représente environ 370 000 entreprises et 3 millions d'emplois. **C'est Bpifrance qui le dit, avec CCI France, CMA France et le CRA, après avoir interrogé 5 000 dirigeants en 2025.**

Pour la Martinique, aucune donnée territoriale fiable n'existe à ce jour. L'Insee Martinique et l'IEDOM ne publient pas de chiffres sur la cession. **C'est un angle mort statistique.** Ce qui veut dire que personne ne saura dire combien d'entreprises martiniquaises cherchent un repreneur en ce moment. Ni combien vont fermer faute d'en trouver un.

## Pourquoi ça devient urgent

Le départ à la retraite motive 64 % des cédants potentiels. Et chez les 60-64 ans, cette intention monte à 69 %. La génération des dirigeants fondateurs de ces vingt dernières années arrive au moment de passer la main. **Et la plupart ne sont pas prêts.**

> « 70 % des dirigeants qui prévoient de transmettre dans plus d'un an n'ont pas commencé la préparation, ou n'en sont qu'à la réflexion. »

C'est encore Bpifrance qui donne ce chiffre. **Préparer une cession prend 3 à 5 ans.** Pas 6 mois. Si vous voulez transmettre dans 5 ans, vous auriez dû commencer hier.

## Le nouveau profil du cédant

Bpifrance note en novembre 2025 l'apparition d'**un nouveau profil de cédant** : plus jeune, qui transmet à cause d'une charge de travail ou psychologique trop forte, ou simplement pour « changer d'air ».

Ce n'est plus seulement le dirigeant qui part à la retraite. C'est aussi le patron de 45 ou 50 ans qui n'en peut plus, et qui préfère vendre moins cher que continuer à y laisser sa santé.

## Un marché beaucoup moins fluide qu'on ne le dit

Le rythme actuel de transmission est de 26 000 entreprises par an avec au moins un salarié (Bpifrance, 2024). La presse parle plutôt de 37 000 par an pour la période 2023-2025, d'après BPCE L'Observatoire. Dans tous les cas, **au rythme actuel, seules 130 000 entreprises seraient transmises sur 5 ans. Loin des 370 000 nécessaires.**

Traduction : beaucoup d'entreprises qui cherchent un repreneur n'en trouveront pas. Elles fermeront. Avec leurs emplois, leur savoir-faire, leur clientèle.

## Les 4 décisions à prendre maintenant

- **Fixer une date butoir réaliste** pour votre sortie. Pas une envie vague. Une date.
- **Faire évaluer votre entreprise** par un professionnel. Pour savoir ce qu'elle vaut vraiment aujourd'hui, pas ce que vous aimeriez qu'elle vaille.
- **Identifier ce qui fait baisser la valeur** : dépendance au dirigeant, concentration client, retards de paiement, absence de process documentés. Et commencer à corriger.
- **Préparer psychologiquement la sortie.** Ce n'est pas qu'une transaction. C'est un deuil, une transition, une nouvelle identité à construire.

## Et en Martinique spécifiquement ?

Sans données territoriales, impossible de dire combien d'entreprises martiniquaises sont à vendre. Mais quelques faits locaux comptent.

**Le vivier de repreneurs est plus réduit qu'en Hexagone.** Les cessions familiales dominent, mais les enfants ne veulent pas toujours reprendre. Les repreneurs externes sont rares et souvent venus d'ailleurs. Le prix de vente s'en ressent.

**Les dispositifs institutionnels existent.** La CCI Martinique, la Chambre de Métiers, l'ADIE, l'AFE accompagnent la transmission. Encore faut-il aller les voir assez tôt.

Si vous avez entre 50 et 65 ans et que vous dirigez une entreprise en Martinique, 2027 est l'année où vous devez poser la question. Pas la décider. La poser.

---

### Sources

- Bpifrance Le Lab, *Transmission en France — Perspectives 2025*, novembre 2025 (environ 5 000 dirigeants interrogés avec CCI France, CMA France et le CRA)
- Le Figaro, « Partir à la retraite quand on est patron », 15 décembre 2026, citant BPCE L'Observatoire`,
};

const decembre: Article = {
  slug: "sept-questions-avant-de-tourner-la-page",
  title: "Sept questions à se poser avant de tourner la page de l'année",
  metaDescription:
    "Le bilan annuel du dirigeant — pour vous, pas pour le fisc. Sept questions honnêtes à se poser avant d'ouvrir 2028, loin du simple relevé de chiffre d'affaires.",
  axe: "Bilan",
  loi: "Les articles 2027",
  publication: "Décembre 2027",
  readingMinutes: 7,
  image: "/photos/tefery-05.webp",
  imageAlt: ALT,
  excerpt: "Le bilan annuel du dirigeant — pour vous, pas pour le fisc.",
  published: true,
  publishAt: "2027-12-08T04:00:00.000Z",
  body: `À la fin de l'année, tous les dirigeants font le même exercice. On regarde le chiffre d'affaires. On compare avec l'année d'avant. On se dit « on a fait mieux » ou « on a fait moins bien ». Et on passe à autre chose.

**Ce n'est pas un bilan. C'est un relevé de compte.** Un vrai bilan annuel, c'est un moment où vous vous posez les bonnes questions avant d'ouvrir la page suivante.

## Le contexte 2026 à avoir en tête

L'année 2026 se termine sur un paysage contrasté. D'après l'IEDOM, la Martinique a vécu **une reprise progressive après les mouvements sociaux de fin 2024**. Le bâtiment reste en difficulté. Le tourisme est mieux orienté, surtout grâce aux croisiéristes.

L'Insee a enregistré 8 104 créations d'entreprises en Martinique en 2025, contre 7 317 en 2024. L'économie martiniquaise crée, mais elle crée dans un contexte où **dans les Outre-mer, les défaillances d'entreprises restent supérieures à celles de l'Hexagone**, selon l'IEDOM-IEOM.

Autrement dit : il y a plus d'énergie, et plus de risque. C'est dans ce paysage que vous allez évoluer en 2027. Il mérite qu'on s'y arrête avant d'avancer.

## Les 7 questions du bilan annuel du dirigeant

### 1. Est-ce que je gagne vraiment ma vie ?

Combien a réellement atterri sur votre compte perso cette année ? Divisé par 12 mois, qu'est-ce que ça donne ? Divisé par les heures travaillées, qu'est-ce que ça donne ? Si vous ne pouvez pas répondre, c'est votre premier chantier 2027.

### 2. Qu'est-ce que j'ai arrêté cette année ?

Un vrai dirigeant qui grandit arrête des choses. Si vous n'avez rien arrêté en 2026, vous avez accumulé. L'accumulation épuise. L'arbitrage libère.

### 3. Est-ce que mon entreprise tient sans moi ?

Vous avez pris combien de jours de vacances cette année ? Sans téléphone, sans mails. Si la réponse est zéro ou quelques jours en pointillé, votre entreprise ne tient pas sans vous. C'est un signal.

### 4. Qu'est-ce que j'ai appris que je ne savais pas en janvier ?

Une année sans apprentissage, c'est une année perdue pour le dirigeant. Pas forcément des formations. Des erreurs qui vous ont appris. Des conversations qui ont changé votre regard. Si vous ne trouvez rien, c'est que vous n'avez pas pris le temps d'être attentif à vous-même.

### 5. Qui compte vraiment dans mon écosystème ?

Listez les personnes — clients, partenaires, collaborateurs, pairs — qui font vraiment une différence dans votre entreprise. Pas plus de 10 noms. Est-ce que vous leur avez dit merci cette année ? Est-ce que vous les avez vus ? Vos vraies relations professionnelles sont un actif.

### 6. Qu'est-ce que je repousse depuis plus d'un an ?

Il y a toujours une décision qu'on repousse. Un salarié qu'on ne devrait plus garder. Un prix qu'on devrait monter. Un client qu'on devrait quitter. Une offre qu'on devrait arrêter. Nommez-la. Elle vous coûte plus cher chaque mois où vous ne la prenez pas.

### 7. Qu'est-ce que je veux vraiment de 2027 ?

Pas un chiffre d'affaires. Un état. Travailler moins ? Gagner mieux ? Déléguer ? Vendre ? Lancer autre chose ? Prendre une année sabbatique ? **La question n'est pas ce que vous êtes capable de faire. C'est ce que vous voulez vraiment vivre.**

> « Une entreprise qui ne sert pas la vie de son dirigeant n'a pas rempli son rôle. »

## Ce que vous pouvez faire concrètement ce mois-ci

Prenez deux heures. Pas plus. Deux heures, un carnet, un café. Loin du bureau, sans téléphone. Répondez par écrit aux 7 questions. Honnêtement. Sans vous juger.

Puis gardez ce document. Rouvrez-le le 1er juillet 2027. Vous verrez ce qui a avancé et ce qui a stagné. C'est la meilleure boussole que vous puissiez vous donner.

Et si en relisant ces 7 questions vous sentez que **vous avez besoin d'un regard extérieur pour voir clair**, ce n'est pas un signe de faiblesse. C'est un signe de lucidité. La plupart des dirigeants qui prennent les meilleures décisions ne les prennent pas seuls.

---

### Sources

- IEDOM, *Rapport annuel économique de la Martinique 2025*, 30 juin 2026
- IEDOM-IEOM, rapports d'activité 2025, publiés le 23 juin 2026
- Insee, « Créations d'entreprises en 2025, Martinique (972) », 6 août 2026`,
};

// Ordre du tableau = ordre de publication dans l'année.
export const ARTICLES: Article[] = [
  urgence,
  janvier,
  fevrier,
  mars,
  avril,
  mai,
  juin,
  juillet,
  aout,
  septembre,
  octobre,
  novembre,
  decembre,
];

// Un article est « en ligne » s'il est publié ET si sa date de mise en ligne est atteinte.
export function isArticleLive(a: Article, now: Date = new Date()): boolean {
  if (!a.published) return false;
  if (!a.publishAt) return true;
  return new Date(a.publishAt).getTime() <= now.getTime();
}

// Articles visibles maintenant, le plus récent d'abord.
export function getLiveArticles(now: Date = new Date()): Article[] {
  return ARTICLES.filter((a) => isArticleLive(a, now)).sort(
    (x, y) =>
      new Date(y.publishAt ?? 0).getTime() - new Date(x.publishAt ?? 0).getTime()
  );
}

// Articles programmés mais pas encore en ligne, le plus proche d'abord.
export function getUpcomingArticles(now: Date = new Date()): Article[] {
  return ARTICLES.filter((a) => a.published && !isArticleLive(a, now)).sort(
    (x, y) =>
      new Date(x.publishAt ?? 0).getTime() - new Date(y.publishAt ?? 0).getTime()
  );
}

// Tous les articles destinés à être publiés (quelle que soit la date) :
// sert à pré-générer les routes, pour que chaque article s'affiche le jour venu.
export const publishableArticles = ARTICLES.filter((a) => a.published);

// Rétrocompat : certains imports attendent un tableau d'articles en ligne.
export const publishedArticles = getLiveArticles();

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
