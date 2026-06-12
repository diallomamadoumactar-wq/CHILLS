/* ===========================================================
   CONSTELLATION NARRATIVE CHILLS · DATA · VERSION 3
   PAMOJA Bénin 2026 · ONG RAES
   Source : Document maître Constellation Narrative V3 (juin 2026)
   Cadre : « Avoir 20 ans au Bénin » · 6 thèmes · 6 valeurs · 60 récits
   Tout est exposé sous un seul objet global : window.CHILLS_DATA
   =========================================================== */

window.CHILLS_DATA = (function () {

  const QUESTION_MERE = "Qu'est-ce que c'est qu'avoir 20 ans aujourd'hui au Bénin ?";

  const INSIGHT =
    "Les femmes au Bénin n'avortent pas dans l'ignorance par choix : elles ignorent leurs droits, " +
    "et savent qu'elles seront jugées si elles en parlent. Le problème n'est pas la conviction, " +
    "c'est l'accès à l'information sécurisée et à la parole protégée.";

  const PRINCIPE =
    "Parler de CHILLS, c'est parler de ces valeurs. Parler de ces valeurs, c'est parler de PAMOJA.";

  /* ----- LES 6 THÈMES CULTURELS (cadre direction d'écriture) ----- */
  const THEMES = [
    {
      id: "T1", name: "L'amour et l'amitié", color: "#E91E63",
      question: "Est-ce que l'amour et l'amitié peuvent triompher des différences ?",
      value: "Acceptation, aimer l'autre dans son entièreté",
      opposes: "Rejet, conformité forcée, peur du regard",
      movements: [
        "Les liens qui sauvent : la team Chill se construit entre des trajectoires que rien ne destinait à se croiser.",
        "Les premiers amours et les amitiés vraies : la jeunesse qui s'autorise à aimer.",
        "Les différences et les secrets qui fissurent : l'amour à l'épreuve du réel.",
        "Goumin et éloignement : le moment où aimer devient se blesser.",
        "La remise en question et le pardon : l'acceptation comme travail quotidien."
      ],
      pollinisation: "Porte d'entrée la plus large du dispositif. C'est par T1 que les audiences massives entrent dans l'univers, y compris celles qui se braqueraient sur T4 ou T6. Le teasing et le lancement s'appuient en priorité sur cette constellation."
    },
    {
      id: "T2", name: "La solidarité de la GenZ", color: "#2E9D8B",
      question: "Comment continuer à tendre la main quand on lutte déjà pour soi-même ?",
      value: "Compassion et solidarité",
      opposes: "Chacun pour soi, jugement, indifférence",
      movements: [
        "Les débrouillards qui se reconnaissent : personne ne s'en sort seul.",
        "L'énergie collective : le cri « praaaa ! » d'une jeunesse qui refuse de sombrer.",
        "Les réalités qui épuisent la solidarité : l'argent manque, les déceptions s'accumulent.",
        "Trahisons, colère et désillusion : le moment où la solidarité semble naïve.",
        "Réapprendre à porter les autres : la compassion comme choix, pas comme évidence."
      ],
      pollinisation: "Constellation dédiée à l'arc Normaliser. Elle désamorce la stigmatisation sans débat frontal et ouvre la porte la plus délicate du dispositif : A5 religieux. Sans transformation des regards, les autres contenus restent inaudibles."
    },
    {
      id: "T3", name: "Les relations intergénérationnelles", color: "#3498DB",
      question: "Est-il possible de concilier développement personnel et attentes familiales ?",
      value: "Écoute et respect mutuel",
      opposes: "Autoritarisme, silence imposé, fossé culturel",
      movements: [
        "Les adultes comme repères, et comme pression : des attentes qu'on n'a pas choisies.",
        "Le besoin de devenir soi-même : le décalage se creuse.",
        "Les conflits et les humiliations : le coût social de la singularité.",
        "La peur de ne jamais être compris : la solitude face aux générations précédentes.",
        "Construire un dialogue possible : la preuve que le dialogue n'est pas mort."
      ],
      pollinisation: "Porte d'entrée privilégiée pour l'entourage familial (A2). C'est par cette constellation qu'on transforme les adultes en alliés, étape sans laquelle aucune transformation profonde n'est possible."
    },
    {
      id: "T4", name: "La violence", color: "#C0392B",
      question: "Peut-on guérir de la violence ?",
      value: "Justice et espoir (valeur de résistance)",
      opposes: "Impunité, fatalisme, loi du plus fort",
      movements: [
        "Les violences invisibles du quotidien : la violence comme normalité.",
        "Le basculement : certaines violences deviennent irréversibles.",
        "La honte, le silence et l'isolement : la violence se prolonge dans le silence.",
        "Chercher une issue : le numéro vert, la sage-femme alliée, le premier acte de courage.",
        "Reconstruire malgré les cicatrices : l'espoir comme acte de résistance."
      ],
      pollinisation: "Constellation centrale du mandat PAMOJA : loi 2021-12, posture soignante, numéro vert. Elle active les trois arcs et se déploie en deuxième ou troisième vague, jamais en première intention."
    },
    {
      id: "T5", name: "La joie de vivre", color: "#EC6A2C",
      question: "Qu'est-ce qui rend heureux quand on est jeune ?",
      value: "Liberté",
      opposes: "Culpabilisation du plaisir, surveillance sociale",
      movements: [
        "Les petits bonheurs du quotidien : le bonheur comme matière première.",
        "La génération qui met l'ambiance : DJ sets, BBQ, danses, mode, style.",
        "Refuser de laisser les difficultés voler la jeunesse : le plaisir comme résistance.",
        "Faire de la joie un acte de liberté : affirmer le droit au plaisir et au futur.",
        "Inventer son propre bonheur : la liberté comme aboutissement."
      ],
      pollinisation: "Constellation prioritaire pour les hommes jeunes (A3), attirés par les codes culturels sans confrontation. C'est la couche désirable du dispositif : sans elle, le reste risque de paraître austère ou militant."
    },
    {
      id: "T6", name: "La lutte pour s'en sortir", color: "#5B2A86",
      question: "Est-ce qu'il suffit d'être intelligent pour s'en sortir ?",
      value: "Courage et détermination",
      opposes: "Découragement, déterminisme social, débrouille toxique",
      movements: [
        "Vouloir une vie meilleure : l'ambition comme moteur.",
        "Se heurter au réel : le talent et l'intelligence ne suffisent pas.",
        "Faire des choix risqués : le moment où chacun joue gros.",
        "S'en sortir, c'est ensemble : l'entraide comme stratégie de survie.",
        "Réinventer ses chemins de réussite : le courage, c'est continuer."
      ],
      pollinisation: "Ouvre le segment populaire des hommes jeunes, celui que les dispositifs SBC traditionnels ne touchent jamais. Crée le pont avec T4 sans nommer PAMOJA en première intention. C'est par cette constellation qu'on touche les vrais quartiers."
    }
  ];

  /* ----- LES 6 PERSONNAGES (portes d'entrée vers les thèmes) ----- */
  const CHARACTERS = [
    { id: "gloria", name: "Gloria", age: 23, tagline: "L'épreuve", themes: ["T4", "T6"],
      note: "La femme qu'on juge sans rien savoir de ce qu'elle a traversé. Son parcours porte le cœur du mandat : du silence au soin, de la honte à la reconstruction." },
    { id: "shade", name: "Shadé", age: 23, tagline: "La transformation", themes: ["T3", "T1"],
      note: "Coincée entre ce qu'elle veut et ce que sa famille attend. Elle porte le scandale, le pardon, et le projet Chill qui rassemble la team." },
    { id: "kennedy", name: "Kennedy", age: 22, tagline: "L'amour qui doute", themes: ["T1", "T2"],
      note: "Les mensonges sur ses origines, l'amour avec Pam, les références mangas qui motivent la team. Le talent réel derrière les magouilles." },
    { id: "prynce", name: "Prynce", age: 24, tagline: "La paternité libre", themes: ["T5", "T1"],
      note: "Le DJ, le père moderne, celui qui assume sans détour. C'est par lui que la joie de vivre devient un acte de liberté." },
    { id: "pam", name: "Pam", age: 26, tagline: "L'adulte qui protège", themes: ["T3", "T2"],
      note: "La prof qui pousse ses élèves à s'entraider, désavouée par son institution. L'adulte allié que le dispositif veut multiplier." },
    { id: "femi", name: "Fèmi", age: 25, tagline: "La dérive", themes: ["T6", "T4"],
      note: "L'énergie de survivant, les paris, le petit banditisme comme choix rationnel dans son contexte. Et la remise en question qui le ramène." }
  ];

  /* ----- LES 5 AUDIENCES ----- */
  const AUDIENCES = [
    { id: "A1", name: "Jeunes femmes 15-30 ans",
      who: "Jeunes femmes urbaines et périurbaines : étudiantes, jeunes actives, travailleuses de l'informel.",
      where: "TikTok, Instagram, Facebook, WhatsApp, radios FM jeunes, espaces de quartier.",
      role: "Audience prioritaire absolue. La stratégie PAMOJA existe d'abord pour elles." },
    { id: "A2", name: "Entourage familial",
      who: "Parents, partenaires, frères et sœurs, proches. L'entourage qui accueille, ou qui rejette, la confidence.",
      where: "Facebook, radios généralistes et religieuses, TV, lieux de culte, conversations familiales.",
      role: "Fort effet de levier : toucher l'entourage, c'est toucher indirectement l'audience principale." },
    { id: "A3", name: "Hommes jeunes 18-35 ans",
      who: "Cadres jeunes, actifs de l'informel, jeunes des quartiers populaires.",
      where: "TikTok, YouTube, radios musicales et sportives, terrains de sport, bars, kiosques.",
      role: "Audience historiquement sous-servie. PAMOJA Bénin 2026 corrige ce vide structurel." },
    { id: "A4", name: "Professionnels de santé",
      who: "Médecins, sages-femmes, infirmiers, agents communautaires, étudiants en santé.",
      where: "Formations institutionnelles, ateliers RAES, podcasts pro, WhatsApp pro, écoles de santé.",
      role: "Audience clé de l'arc Orienter : c'est par eux que passe l'accès effectif au soin sécurisé." },
    { id: "A5", name: "Leaders d'opinion",
      who: "Figures culturelles, religieuses, médiatiques, artistiques, sportives.",
      where: "Plateaux TV, tribunes presse, podcasts d'idées, réseaux sociaux à forte audience, prêches.",
      role: "Amplification et légitimation : quand A5 prend position, A1 et A2 écoutent." }
  ];

  /* ----- MATRICE AUDIENCES × THÈMES D'ENTRÉE ----- */
  const MATRIX = {
    A1: { main: "T1", secondary: "T5", avoid: "T4", avoidNote: "T4 sans porte d'entrée préalable" },
    A2: { main: "T3", secondary: "T2", avoid: "T4", avoidNote: "T4 frontal" },
    A3: { main: "T5", secondary: "T6", avoid: "T4", avoidNote: "T4 sur les VBG en frontal" },
    A4: { main: "T2", secondary: "T6", avoid: "T4", avoidNote: "T4 sans cadre formation",
          mainNote: "posture", secondaryNote: "parcours" },
    A5: { main: "T2", secondary: "T3", avoid: "T4", avoidNote: "T4 sans angle culturel" }
  };

  const MATRIX_PRINCIPLE =
    "Toutes les audiences finissent par toucher tous les thèmes. La différence entre une campagne " +
    "qui touche et une campagne qui braque ne tient pas aux contenus produits : elle tient à l'ordre " +
    "dans lequel on les présente.";

  /* ----- LES 3 ARCS DE TRANSFORMATION ----- */
  const ARCS = [
    { id: "Révéler", color: "#E91E63",
      audience: "Le public qui ignore : la loi, les ressources, les droits.",
      formats: "Info factuelle, capsules pédagogiques, statistiques." },
    { id: "Normaliser", color: "#5B2A86",
      audience: "Le public qui sait mais a peur du jugement et de la stigmatisation.",
      formats: "Témoignages, contre-narratifs, dialogue communautaire." },
    { id: "Orienter", color: "#2E9D8B",
      audience: "Le public qui cherche concrètement un soin ou une information protégée.",
      formats: "Numéros verts, cartes des structures, spots opérationnels." }
  ];

  /* ----- BOUSSOLE DE VALIDATION ----- */
  const BOUSSOLE = [
    "Ce récit incarne-t-il fidèlement la valeur portée par son thème ?",
    "Ce récit, à terme et par capillarité, contribue-t-il à rendre plus accessible l'information ou le soin sécurisé pour les femmes du Bénin ?"
  ];

  /* ----- LES 60 RÉCITS SATELLITES -----
     theme, num, title, desc, format, audiences[], arcs[] */
  const RECITS = [
    /* T1 · Acceptation */
    { theme: "T1", num: 1, title: "C'est quoi l'amour à 20 ans ?", format: "Capsule vidéo", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Micro-trottoir vidéo dans Cotonou : hommes et femmes 18-25 ans répondent. Authenticité, diversité des réponses, ton léger." },
    { theme: "T1", num: 2, title: "Goumin Chronicles", format: "Reel TikTok", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Des créateurs partenaires racontent leur pire goumin et ce qu'ils en ont appris. Format viral, identification immédiate." },
    { theme: "T1", num: 3, title: "Aimer quelqu'un qui ne te ressemble pas", format: "Chronique radio", audiences: ["A2","A5"], arcs: ["Normaliser"],
      desc: "Chronique sur les amours mixtes (origine, religion, classe, âge). Témoignages anonymisés et regard de sociologue." },
    { theme: "T1", num: 4, title: "Les amitiés filles-garçons existent-elles vraiment ?", format: "Plateau TV", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Plateau TV jeunesse avec influenceurs, sociologue et duos d'amis. Débat décomplexé sur un tabou persistant." },
    { theme: "T1", num: 5, title: "S'aimer soi-même au Bénin en 2026", format: "Carrousel social", audiences: ["A1"], arcs: ["Révéler","Normaliser"],
      desc: "Carrousel sur la pression esthétique, les complexes, le regard des autres. Codifie une norme de bienveillance envers soi." },
    { theme: "T1", num: 6, title: "Quand demander pardon devient un acte d'amour", format: "Capsule vidéo", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Capsule intime : des personnes racontent un pardon qui a tout changé. Renvoie à l'arc Shadé-Gloria." },
    { theme: "T1", num: 7, title: "Lettre à mon ami(e)", format: "UGC social", audiences: ["A1","A2","A5"], arcs: ["Normaliser"],
      desc: "Gabarit UGC : écrire une lettre publique à l'ami(e) qui vous a sauvé. Format participatif viral." },
    { theme: "T1", num: 8, title: "Aimer un parent qu'on ne comprend pas", format: "Post Facebook", audiences: ["A2"], arcs: ["Normaliser"],
      desc: "Post long sur l'amour familial complexe : aimer malgré l'incompréhension. Touche l'entourage adulte." },
    { theme: "T1", num: 9, title: "Stickers Pamamiche & Co", format: "Stickers / mèmes", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Pack de stickers WhatsApp avec les surnoms et formules cultes des couples et amitiés de CHILLS." },
    { theme: "T1", num: 10, title: "L'acceptation comme nouveau cool", format: "Article presse", audiences: ["A5"], arcs: ["Normaliser"],
      desc: "Article culturel : comment la GenZ redéfinit ce que veut dire aimer sans juger. Angle générationnel." },

    /* T2 · Compassion et solidarité */
    { theme: "T2", num: 1, title: "Les héros qu'on ne voit pas", format: "Mini-doc YouTube", audiences: ["A1","A2","A5"], arcs: ["Normaliser"],
      desc: "Mini-documentaire 8 min : cinq personnes ordinaires qui aident leur communauté sans rien attendre en retour." },
    { theme: "T2", num: 2, title: "Le cri PRAAAA !", format: "UGC TikTok", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Gabarit UGC viral : chacun partage son cri de guerre face aux galères. Le symbole CHILLS devient un mouvement." },
    { theme: "T2", num: 3, title: "Quand mon amie m'a dit...", format: "Outil ciné-débat", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Guide de facilitation pour groupes de discussion, centré sur l'écoute non-jugeante quand un proche se confie." },
    { theme: "T2", num: 4, title: "Matthieu 7:1, la compassion comme acte de foi", format: "Post Facebook", audiences: ["A2","A5"], arcs: ["Normaliser"],
      desc: "Post long écrit par un leader religieux progressiste partenaire : le jugement comme contradiction spirituelle." },
    { theme: "T2", num: 5, title: "À sa place, duo perspectif", format: "Reel TikTok", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Un même dialogue rejoué deux fois : côté juge, côté jugé. L'empathie comme exercice mental concret." },
    { theme: "T2", num: 6, title: "VCAT, atelier de clarification des valeurs", format: "Atelier formation", audiences: ["A4"], arcs: ["Normaliser"],
      desc: "Atelier Values Clarification pour soignants : travailler la compassion professionnelle face aux situations sensibles." },
    { theme: "T2", num: 7, title: "La compassion comme superpower", format: "Chronique radio", audiences: ["A2","A5"], arcs: ["Normaliser"],
      desc: "Chronique confessionnelle : pourquoi écouter sans juger est l'acte le plus puissant et le plus rare." },
    { theme: "T2", num: 8, title: "Les 7 phrases qu'on dit sans penser au mal", format: "Carrousel social", audiences: ["A1","A2"], arcs: ["Révéler","Normaliser"],
      desc: "Carrousel sur les micro-violences verbales du quotidien (slut-shaming, jugement implicite). Format viral pair-à-pair." },
    { theme: "T2", num: 9, title: "J'ai changé d'avis, podcast", format: "Podcast", audiences: ["A5","A1"], arcs: ["Normaliser"],
      desc: "Mini-série 4 × 18 min : quatre personnalités béninoises racontent un revirement éthique majeur." },
    { theme: "T2", num: 10, title: "Capsule leaders religieux, registre compassion", format: "Capsule briefing", audiences: ["A5"], arcs: ["Normaliser"],
      desc: "Capsule 2 min clé en main pour leaders religieux : aborder la compassion sans entrer dans le débat IVG." },

    /* T3 · Écoute et respect mutuel */
    { theme: "T3", num: 1, title: "La conversation que je n'ai jamais eue avec mon père", format: "Capsule vidéo", audiences: ["A3","A1","A2"], arcs: ["Normaliser"],
      desc: "Micro-trottoir 20-35 ans sur les non-dits intergénérationnels. Format émotionnel mais digne." },
    { theme: "T3", num: 2, title: "Maman, j'ai un truc à te dire", format: "Reel TikTok", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Des jeunes racontent comment ils ont annoncé quelque chose de difficile à leurs parents. Diversité des résolutions." },
    { theme: "T3", num: 3, title: "Les parents qui écoutent vraiment", format: "Mini-doc YouTube", audiences: ["A2","A5"], arcs: ["Normaliser"],
      desc: "Portraits de parents qui ont appris à écouter leurs enfants jeunes adultes. Crée la norme positive." },
    { theme: "T3", num: 4, title: "Quand l'institution juge la victime", format: "Plateau TV", audiences: ["A4","A5","A2"], arcs: ["Révéler","Normaliser"],
      desc: "À partir de la dynamique Pam / directeur : comment les institutions protègent l'agresseur au nom de la neutralité." },
    { theme: "T3", num: 5, title: "Premiers gestes face à une confidence", format: "Guide formation", audiences: ["A2","A4"], arcs: ["Normaliser","Orienter"],
      desc: "Guide pratique pour adultes : quoi faire quand un jeune se confie. Transférable de l'école à la santé." },
    { theme: "T3", num: 6, title: "Que faire quand ta nièce vit ça", format: "Chronique radio", audiences: ["A2"], arcs: ["Révéler","Normaliser"],
      desc: "Angle entourage adulte qui découvre une situation difficile chez une jeune proche." },
    { theme: "T3", num: 7, title: "Les phrases qu'on doit arrêter de dire aux jeunes filles", format: "Carrousel social", audiences: ["A1","A2"], arcs: ["Révéler","Normaliser"],
      desc: "Le slut-shaming verbal du quotidien, transmis sans intention par les adultes. Fort engagement." },
    { theme: "T3", num: 8, title: "Mon père m'a dit / je dirai à mon fils", format: "Capsule vidéo", audiences: ["A2","A3"], arcs: ["Normaliser"],
      desc: "Capsule intergénérationnelle : ce qu'on a reçu, ce qu'on transmettra différemment. Brise la chaîne." },
    { theme: "T3", num: 9, title: "Quand mon prof / soignant m'a sauvé(e)", format: "Capsule vidéo", audiences: ["A2","A4","A5"], arcs: ["Normaliser"],
      desc: "Micro-trottoir : l'adulte qui a fait la différence dans leur jeunesse. Valorise la posture d'écoute." },
    { theme: "T3", num: 10, title: "La nouvelle parentalité béninoise", format: "Plateau TV", audiences: ["A5","A2"], arcs: ["Normaliser"],
      desc: "Plateau culturel avec parents jeunes, sociologue et anthropologue : la parentalité qui se réinvente en 2026." },

    /* T4 · Justice et espoir */
    { theme: "T4", num: 1, title: "Avant Gloria, websérie témoignage", format: "Websérie documentaire", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "3 × 4 min : trois femmes anonymes racontent le moment où elles n'avaient plus de choix. Aucune mention de l'IVG dans les épisodes 1 et 2." },
    { theme: "T4", num: 2, title: "Le silence du bureau", format: "Reel TikTok", audiences: ["A1","A3"], arcs: ["Révéler"],
      desc: "Reel sur le harcèlement au travail au Bénin : statistiques nationales et question ouverte. Sans mention de CHILLS." },
    { theme: "T4", num: 3, title: "Le CDD comme arme", format: "Chronique radio", audiences: ["A2","A5"], arcs: ["Révéler","Normaliser"],
      desc: "La précarité économique comme levier d'abus. Sociologue et témoignage anonymisé." },
    { theme: "T4", num: 4, title: "Que dit la loi 2021-12 ?", format: "Carrousel social", audiences: ["A1"], arcs: ["Révéler","Orienter"],
      desc: "Carrousel 8 slides, factuel et clair, déclenché après l'épisode 7 de CHILLS. Information sur les droits." },
    { theme: "T4", num: 5, title: "Le soignant face à la patiente", format: "Plateau TV", audiences: ["A4","A5"], arcs: ["Normaliser"],
      desc: "Avec une sage-femme partenaire et un représentant de l'Ordre. Débat sur la posture soignante, pas sur l'IVG." },
    { theme: "T4", num: 6, title: "Une femme entre dans un hôpital", format: "Doc YouTube", audiences: ["A1","A4"], arcs: ["Normaliser","Orienter"],
      desc: "Documentaire long : reconstitution d'un parcours patient anonymisé, du premier mal-être au soin reçu." },
    { theme: "T4", num: 7, title: "Quand le soignant juge", format: "Outil formation", audiences: ["A4"], arcs: ["Normaliser"],
      desc: "Outil de ciné-débat à partir de la scène hôpital. Format de formation pour écoles de sages-femmes et IDE." },
    { theme: "T4", num: 8, title: "Numéro vert PAMOJA, spot opérationnel", format: "Spot radio", audiences: ["A1"], arcs: ["Orienter"],
      desc: "Spot factuel, sans émotion, sans CHILLS. Juste l'information utile et un numéro à composer." },
    { theme: "T4", num: 9, title: "Stickers Gloria, phrases qui libèrent", format: "Stickers", audiences: ["A1"], arcs: ["Normaliser"],
      desc: "Pack WhatsApp avec phrases-clés : « Je ne suis pas seule », « J'ai le droit de savoir ». Amplification pair-à-pair." },
    { theme: "T4", num: 10, title: "Reconnaître les signes, guide entourage", format: "Carrousel social", audiences: ["A2"], arcs: ["Révéler","Normaliser"],
      desc: "Comment reconnaître qu'une proche traverse une situation de violence, et agir sans aggraver." },

    /* T5 · Liberté */
    { theme: "T5", num: 1, title: "Avoir 20 ans à Cotonou, mini-doc", format: "Mini-doc YouTube", audiences: ["A1","A3","A5"], arcs: ["Normaliser"],
      desc: "10 min sur ce que c'est qu'être jeune à Cotonou en 2026 : lieux, codes, sons, rêves. Pure célébration sans agenda." },
    { theme: "T5", num: 2, title: "Les bonnes recettes de Shadé", format: "Reel TikTok", audiences: ["A1","A2"], arcs: ["Normaliser"],
      desc: "Recettes filmées rapidement, ambiance maison, ton GenZ. Brand content culture culinaire jeunesse." },
    { theme: "T5", num: 3, title: "Le DJ set Prynce", format: "Mix · activation live", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Mix officiel et activation live lors de THE BIG CHILL. Asset transmédia entre la série et la scène musicale béninoise." },
    { theme: "T5", num: 4, title: "Les Chills spots de Cotonou", format: "Carrousel social", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Les endroits où la jeunesse béninoise se retrouve vraiment. Crée la carte culturelle CHILLS." },
    { theme: "T5", num: 5, title: "Le style de Pam, fashion edit", format: "Reel TikTok", audiences: ["A1"], arcs: ["Normaliser"],
      desc: "Compilation des looks de Pam à travers la saison, avec tutoriels accessibles. Mode désirable et inclusive." },
    { theme: "T5", num: 6, title: "PRAAAA ! le cri qui dit non au découragement", format: "UGC TikTok", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Gabarit UGC : partager son propre cri de guerre. Reprise du symbole CHILLS, fonction motivationnelle." },
    { theme: "T5", num: 7, title: "Mon dimanche idéal à Cotonou", format: "Capsule vidéo", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Micro-trottoir : des jeunes 20-25 ans racontent leur dimanche idéal. Normalisation du droit au repos." },
    { theme: "T5", num: 8, title: "Manga, basket, ambiance, Kennedy mood", format: "Article presse", audiences: ["A5","A3"], arcs: ["Normaliser"],
      desc: "La place des références pop globales (mangas, NBA) dans l'identité GenZ béninoise. Angle anthropologie pop." },
    { theme: "T5", num: 9, title: "Notre génération en 60 secondes", format: "Reel TikTok", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Reel d'ouverture de saison : montage festif des meilleurs moments de chill, danses, rires. Pose le ton." },
    { theme: "T5", num: 10, title: "Stickers ambiance CHILLS", format: "Stickers", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Pack WhatsApp avec les expressions de joie, les danses et les fous rires de la team. Amplification organique." },

    /* T6 · Courage et détermination */
    { theme: "T6", num: 1, title: "Les paris en ligne, l'épidémie silencieuse", format: "Doc YouTube", audiences: ["A3"], arcs: ["Révéler"],
      desc: "Mini-documentaire 8 min : témoignages anonymes, statistiques Bénin, mécanismes psychologiques de l'addiction." },
    { theme: "T6", num: 2, title: "La côte 4", format: "Reel TikTok", audiences: ["A3"], arcs: ["Révéler","Normaliser"],
      desc: "Reel 60 s en voix off, ton intime : un homme raconte le moment où il a misé son dernier billet." },
    { theme: "T6", num: 3, title: "Mon premier boulot, ce que personne ne m'avait dit", format: "Capsule vidéo", audiences: ["A1","A3"], arcs: ["Révéler"],
      desc: "Micro-trottoir 20-28 ans : récits honnêtes de premières expériences pro. Démystifie le marché du travail." },
    { theme: "T6", num: 4, title: "Entreprendre à 22 ans, Cotonou Edition", format: "Mini-doc YouTube", audiences: ["A1","A3","A5"], arcs: ["Normaliser"],
      desc: "Portraits de 4 jeunes entrepreneurs béninois : échecs, pivots, victoires. Inspirant et réaliste." },
    { theme: "T6", num: 5, title: "Hommes et pression économique", format: "Groupe pair-à-pair", audiences: ["A3"], arcs: ["Normaliser"],
      desc: "Espace de parole communautaire sur la honte de ne pas pourvoir. Animation par pair, sans ONG visible." },
    { theme: "T6", num: 6, title: "Doukpè", format: "BD digitale", audiences: ["A2"], arcs: ["Révéler","Normaliser"],
      desc: "Bande dessinée digitale : la petite sœur qui voit son grand frère changer face à la pression économique." },
    { theme: "T6", num: 7, title: "Numéro vert addictions, spot opérationnel", format: "Spot radio", audiences: ["A3"], arcs: ["Orienter"],
      desc: "Spot 30 s : le numéro et l'info utile. Diffusion sur radios populaires. Arc Orienter pur." },
    { theme: "T6", num: 8, title: "L'économie du pari, qui gagne vraiment ?", format: "Doc YouTube", audiences: ["A3","A5"], arcs: ["Révéler"],
      desc: "Vidéo 12 min, angle data et sociologie : la mécanique des plateformes de paris. Démystifie sans moraliser." },
    { theme: "T6", num: 9, title: "Les jeunes qu'on ne perd pas", format: "Atelier communautaire", audiences: ["A2"], arcs: ["Normaliser"],
      desc: "Atelier de dialogue pour OSC de quartier : comment ramener ceux qui dérivent, sans les stigmatiser." },
    { theme: "T6", num: 10, title: "S'en sortir ensemble, récits collectifs", format: "Websérie", audiences: ["A1","A3"], arcs: ["Normaliser"],
      desc: "Websérie 4 épisodes : quatre collectifs de jeunes racontent leur aventure. La solidarité comme stratégie." }
  ];

  /* Statut de production : prévu pour le futur outil de pilotage (Niveau 3).
     Valeurs possibles : "a_produire" | "en_production" | "publie". Non affiché pour l'instant. */
  RECITS.forEach(function (r) { r.status = "a_produire"; r.id = r.theme + "R" + r.num; });

  return {
    QUESTION_MERE: QUESTION_MERE,
    INSIGHT: INSIGHT,
    PRINCIPE: PRINCIPE,
    THEMES: THEMES,
    CHARACTERS: CHARACTERS,
    AUDIENCES: AUDIENCES,
    MATRIX: MATRIX,
    MATRIX_PRINCIPLE: MATRIX_PRINCIPLE,
    ARCS: ARCS,
    BOUSSOLE: BOUSSOLE,
    RECITS: RECITS
  };
})();
