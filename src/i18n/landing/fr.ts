import type en from './en';

const fr: typeof en = {
  slugs: {
    citizens: 'logiciel-assemblee-citoyenne',
    nextcloud: 'application-nextcloud-assemblee-citoyenne',
    stack: 'assemblee-citoyenne-auto-hebergement',
    polis: 'polis',
    movements: 'assemblees-pour-mouvements',
  },
  nav: { citizens: 'Citizens', polis: 'Polis', stack: 'Auto-hébergement', nextcloud: 'Application Nextcloud', docs: 'Documentation', scope: 'Ce que nous faisons', movements: 'Pour les mouvements' },
  ui: {
    viewDocs: 'Lire la documentation',
    faqTitle: 'Questions et réponses',
    docsTitle: 'Dans la documentation',
    relatedTitle: 'Pour aller plus loin',
    footerTools: 'Outils',
    footerMore: 'Projet',
    documentation: 'Documentation',
    more: 'En savoir plus sur {name}',
    statusLabel: 'État',
  },
  pages: {
    citizens: {
      metaTitle: 'Logiciel open source pour assemblées citoyennes',
      metaDescription:
        'Citizens, logiciel libre et gratuit pour assemblées citoyennes en présentiel : un téléphone par table, transcription, constats étayés, rapport relu. Auto-hébergé, AGPL-3.0.',
      eyebrow: 'Citizens',
      h1: 'Logiciel open source pour assemblées citoyennes',
      lede: "Commencez par une question. Une fois que chacun a donné son accord, un téléphone enregistre la discussion à chaque table. Citizens la transcrit et rédige des constats provisoires. Vous vérifiez les propos à l’origine de chaque constat avant de le retenir pour le rapport.",
      note: "Citizens est en version bêta. La chaîne de traitement est testée de bout en bout ; faites une répétition avec les vrais téléphones et le réseau du lieu avant une assemblée à fort enjeu.",
      featuresTitle: "Téléphones, enregistrements et vérification des propos",
      features: [
        { title: 'Un enregistrement qui résiste à un mauvais réseau', text: "L'audio est sauvegardé sur le téléphone avant d'être envoyé, avec sommes de contrôle et nouvelles tentatives : une connexion faible ne fait pas perdre une discussion." },
        { title: "Un téléphone en panne n'arrête pas une table", text: "Un facilitateur peut confier une table à un autre téléphone. Ce qui a déjà été enregistré est transcrit et analysé avec le reste." },
        { title: 'Des constats vérifiables', text: "Chaque constat cite les passages de la transcription qui l'étayent : intervenant, horodatage et mots exacts. Un constat sans preuve est écarté." },
      ],
      stepsTitle: 'Une assemblée, étape par étape',
      steps: [
        { title: 'Préparer les sessions', text: 'Rédigez la question de chaque session et choisissez le fonctionnement de la salle : toutes les tables en même temps, chaque table à son rythme, ou une seule plénière.' },
        { title: 'Se connecter avec un code QR', text: "L'organisateur affiche les codes sur un téléphone ou un écran, ou les imprime. Chaque appareil scanne son code et ouvre l'enregistreur dans le navigateur. En plénière, un seul code partagé fait entrer tous les téléphones, et un téléphone déjà connecté peut montrer le code au suivant." },
        { title: "Le consentement d'abord", text: "Avant que rien ne soit enregistré, le téléphone explique ce qu'il advient de l'audio et chaque personne consigne son consentement, sur le téléphone de la table ou sur le sien." },
        { title: 'Enregistrer aux tables ou en plénière', text: "Un téléphone par table, ou plusieurs téléphones autour d'une même plénière, dont les transcriptions sont fusionnées en une seule. Chaque téléphone garde une copie locale jusqu'à ce que l'envoi soit confirmé." },
        { title: 'Suivre la salle en direct', text: "L'organisateur voit chaque table : connexion, envoi et batterie. Si un téléphone tombe en panne, la table continue avec un autre et rien de ce qui a déjà été enregistré n'est perdu." },
        { title: 'Des paroles aux constats', text: "Les enregistrements deviennent des transcriptions avec intervenants et horodatage, puis des synthèses par table et des constats transversaux. Chaque constat renvoie aux mots exacts qui l'étayent." },
        { title: 'Une personne relit', text: "Les constats restent des brouillons tant que l'organisateur n'a pas approuvé, modifié ou rejeté chacun d'eux." },
        { title: 'Le rapport et la suite', text: 'Exportez le rapport en PDF, Markdown ou JSON, publiez-le sur les téléphones de la salle et envoyez les affirmations approuvées à Polis pour un vote plus large.' },
      ],
      sections: [
        {
          title: 'La transcription à vos conditions',
          paragraphs: [
            "Citizens prend en charge quatre moteurs de transcription, dont deux fonctionnent entièrement sur votre propre matériel : Vosk, qui peut tourner dans l'application elle-même, et un serveur Whisper que vous hébergez. Deepgram et Mistral sont disponibles si vous préférez un service cloud.",
            "Rien ne quitte votre serveur tant qu'un administrateur n'a pas configuré de prestataire. L'étape d'analyse ne reçoit que le texte des transcriptions, jamais l'audio, et les noms indiqués pour l'assemblée sont d'abord remplacés par des pseudonymes.",
          ],
        },
        {
          title: 'Pourquoi open source et auto-hébergé',
          paragraphs: [
            "La participation publique ne devrait pas supposer de confier la parole des citoyens à une plateforme. Comme Citizens est publié sous licence AGPL-3.0, une institution peut lire le code, le faire fonctionner sur son propre serveur et y conserver les enregistrements, les transcriptions et les rapports.",
          ],
        },
      ],
      docs: [
        { label: 'Une première assemblée en 15 minutes', text: 'Créer une session, connecter les téléphones, enregistrer, relire et publier.' },
        { label: 'Mener une assemblée', text: 'Ce qu\'il faut faire avant, pendant et après la journée.' },
        { label: "Le consentement et la notice d'information", text: 'Ce qui est dit aux participants et comment le consentement est enregistré.' },
        { label: 'Les prestataires et ce qui quitte le serveur', text: "Ce que reçoit exactement chaque prestataire de transcription ou d'analyse." },
        { label: 'Rapports', text: "Ce que contient le rapport et les formats dans lesquels il s'exporte." },
      ],
      faq: [
        { q: 'Citizens est-il gratuit ?', a: "Oui. Il est open source sous licence AGPL-3.0 et n'entraîne aucun frais de licence. Vous payez votre propre serveur et, si vous choisissez une transcription ou une analyse dans le cloud, les prestataires correspondants." },
        { q: "L'audio quitte-t-il notre serveur ?", a: "Seulement si un administrateur configure un moteur de transcription dans le cloud. Avec Vosk ou un serveur Whisper auto-hébergé, les enregistrements ne quittent jamais votre infrastructure." },
        { q: "Est-ce l'IA qui rédige le rapport ?", a: "L'IA rédige des brouillons de synthèses et de constats. Un organisateur les relit, et seuls les constats approuvés sont présentés comme des constats dans le rapport." },
        { q: 'Dans quelles langues fonctionne-t-il ?', a: "L'enregistreur et l'écran de consentement que voient les participants sont aujourd'hui disponibles en anglais et en italien, et s'affichent dans la langue de l'assemblée. Les langues que vous pouvez transcrire dépendent du moteur choisi." },
        { q: 'Quelle taille de serveur faut-il ?', a: 'La configuration de référence documentée est de 4 Go de RAM, 2 vCPU et 20 Go de disque avec une reconnaissance vocale dans le cloud ou de petits modèles locaux, et de 8 Go de RAM et 4 vCPU avec de grands modèles locaux.' },
      ],
    },
    nextcloud: {
      metaTitle: 'Application Nextcloud pour assemblées citoyennes',
      metaDescription:
        "Citizens est une ExApp Nextcloud : enregistrez et analysez vos assemblées citoyennes à côté de vos fichiers et comptes. Open source, AGPL-3.0. App Store : en attente.",
      eyebrow: 'Citizens pour Nextcloud',
      h1: 'Des assemblées citoyennes dans votre Nextcloud',
      lede: "Citizens fonctionne comme une ExApp Nextcloud : un conteneur placé à côté de votre Nextcloud, qui s'ouvre depuis le menu supérieur. Si votre organisation confie déjà ses fichiers à Nextcloud, vous pouvez y ajouter des assemblées sans ajouter une plateforme de plus.",
      note: "<strong>Disponible aujourd'hui :</strong> l'installation à partir de l'image de conteneur publiée, avec une seule commande <code>occ</code>. <strong>En attente :</strong> le référencement dans l'App Store de Nextcloud, qui apportera l'installation en un clic.",
      featuresTitle: 'Ce que vous obtenez',
      features: [
        { title: 'Dans le menu de Nextcloud', text: 'Une fois installé, Citizens apparaît dans le menu supérieur, et les organisateurs utilisent le compte Nextcloud qu\'ils ont déjà.' },
        { title: 'À côté de Nextcloud, pas dans vos fichiers', text: "L'application tourne dans son propre conteneur, géré par AppAPI, le composant de Nextcloud. L'audio, les transcriptions et les rapports restent dans l'espace de stockage propre à l'application, jamais dans les fichiers Nextcloud des utilisateurs." },
        { title: 'Aucun compte pour les participants', text: "Les téléphones des tables se connectent en scannant un code QR. Les personnes présentes dans la salle n'ont pas besoin de compte Nextcloud." },
        { title: 'La même application que la version autonome', text: "C'est la même image de conteneur que celle qui fonctionne seule avec Docker Compose, avec le même enregistrement, la même transcription, la même relecture et les mêmes rapports." },
      ],
      stepsTitle: "Installez-le dès aujourd'hui",
      steps: [
        { title: 'Vérifiez les prérequis', text: "Nextcloud 32 ou une version plus récente, l'application AppAPI activée avec un daemon de déploiement (Docker Socket Proxy ou HaRP), et HTTPS sur l'adresse publique." },
        { title: "Enregistrez l'application", text: "Une seule commande occ enregistre Citizens à partir de son fichier info.xml. AppAPI télécharge l'image, démarre le conteneur et active l'application." },
        { title: 'Donnez-lui de la mémoire', text: 'Par défaut, AppAPI ne fixe aucune limite de mémoire. La documentation attribue 2 Go au conteneur pour une assemblée réelle.' },
        { title: 'Configurez les prestataires', text: "Ouvrez Citizens, allez dans les Paramètres et ajoutez un moteur de transcription et un point d'accès pour l'analyse. Tant que ce n'est pas fait, l'application enregistre mais n'envoie rien nulle part." },
      ],
      sections: [
        {
          title: 'À qui il s\'adresse',
          paragraphs: [
            'Aux communes, aux universités et aux associations qui utilisent déjà Nextcloud et veulent des outils de délibération sous le même toit, avec les mêmes administrateurs et le même serveur.',
            "Aux hébergeurs et aux équipes informatiques qui proposent Nextcloud à des organismes publics et veulent un outil d'assemblée qu'ils peuvent installer et mettre à jour comme n'importe quelle autre application.",
          ],
        },
      ],
      docs: [
        { label: 'Prérequis', text: "Les prérequis côté serveur, réseau et téléphones pour les deux modes d'installation." },
        { label: 'Installer comme ExApp Nextcloud', text: 'Daemon de déploiement, enregistrement, mémoire et vérifications, étape par étape.' },
        { label: 'Mises à jour et versions', text: 'Comment passer à une nouvelle version.' },
        { label: 'Dépannage', text: 'Ce qu\'il faut vérifier quand quelque chose ne démarre pas ou ne se connecte pas.' },
      ],
      faq: [
        { q: "Citizens est-il dans l'App Store de Nextcloud ?", a: "Pas encore. La publication est en attente. D'ici là, vous l'installez en ligne de commande à partir de l'image publiée, ce que la documentation décrit étape par étape." },
        { q: 'Quelles versions de Nextcloud sont prises en charge ?', a: "Nextcloud 32 ou une version plus récente, avec l'application AppAPI et un daemon de déploiement. Les daemons Docker Socket Proxy et HaRP fonctionnent tous les deux." },
        { q: 'Les enregistrements sont-ils stockés dans les fichiers de Nextcloud ?', a: "Non. L'audio, les transcriptions, les constats et les rapports restent dans l'espace de stockage propre à l'application, sur votre serveur." },
        { q: 'Les participants ont-ils besoin d\'un compte Nextcloud ?', a: 'Non. Les téléphones des tables se connectent en scannant un code QR. Seuls les organisateurs se connectent avec un compte.' },
        { q: 'Peut-on utiliser Citizens sans Nextcloud ?', a: 'Oui. La même application fonctionne seule, dans un unique conteneur Docker, avec ses propres comptes.' },
      ],
    },
    stack: {
      metaTitle: "Logiciels d'assemblée citoyenne auto-hébergés avec Docker Compose",
      metaDescription:
        "Citizens et Polis sur votre serveur avec Docker Compose : des outils de délibération open source, de la salle d'assemblée au vote public, derrière votre reverse proxy.",
      eyebrow: 'Auto-hébergement',
      h1: "Installer Citizens ou Polis",
      lede: "Citizens et Polis se lancent chacun avec Docker Compose sur un serveur que vous maîtrisez, derrière votre propre reverse proxy. Ce sont deux programmes distincts, reliés par une passerelle à sens unique : vous pouvez donc utiliser l'un, l'autre ou les deux.",
      note: "Il ne s'agit pas d'un installateur unique tout-en-un. Citizens et Polis ont chacun leurs fichiers Compose et s'installent séparément ; la passerelle entre les deux est un réglage, pas un troisième service.",
      archTitle: "Comment les éléments s'articulent",
      arch: {
        phones: 'Téléphones des tables',
        proxy: 'Votre reverse proxy',
        proxyNote: "HTTPS s'arrête ici",
        citizens: 'Citizens',
        citizensNote: 'un conteneur',
        bridge: 'Affirmations approuvées, texte seul',
        polis: 'Polis',
        polisNote: 'quatre services',
        voters: 'Navigateurs des votants',
      },
      featuresTitle: 'Ce qui tourne où',
      features: [
        { title: 'Citizens : un conteneur', text: "Il a sa propre connexion, sa propre base de données et sa propre page organisateur, et n'écoute que sur l'adresse de bouclage. La configuration de référence est de 4 Go de RAM, 2 vCPU et 20 Go de disque." },
        { title: 'Polis : quatre services', text: "Le serveur d'API, le service de calcul, PostgreSQL et un serveur de fichiers pour les clients web. Leurs plafonds de mémoire totalisent environ 1,7 Go." },
        { title: 'Une passerelle à sens unique', text: "Citizens appelle Polis avec une clé d'API pour créer une conversation à partir des affirmations approuvées. Polis n'appelle jamais Citizens." },
        { title: 'Votre reverse proxy', text: 'Aucun des deux programmes ne gère lui-même HTTPS. La documentation fournit des exemples fonctionnels pour nginx et Caddy.' },
        { title: "En option : garder l'IA en interne", text: "Utilisez Vosk ou votre propre serveur Whisper pour la transcription et un point d'accès à un modèle auto-hébergé pour l'analyse : aucun enregistrement ni aucune transcription ne quitte alors votre infrastructure." },
      ],
      sections: [
        {
          title: "Avant d'y mettre des données réelles",
          paragraphs: [
            "Prévoyez d'abord les sauvegardes. Le kit de déploiement de Polis ne fait pas de sauvegardes à votre place : organisez vos propres exports de la base de données. Pour Citizens, la documentation explique ce qu'il faut sauvegarder, y compris le secret qui chiffre les clés stockées.",
            "Faites la répétition d'une assemblée avec les vrais téléphones et le vrai réseau, et lisez ce que reçoit chaque prestataire avant de choisir un service de transcription ou d'analyse.",
          ],
        },
      ],
      docs: [
        { label: 'Prérequis', text: 'Taille du serveur, réseau et téléphones.' },
        { label: 'Installer Citizens avec Docker Compose', text: 'Reverse proxy, premier démarrage et comptes.' },
        { label: 'Référence de configuration', text: "Toutes les variables d'environnement." },
        { label: 'Sauvegardes et restauration', text: 'Ce qu\'il faut sauvegarder et comment le restaurer.' },
        { label: 'Mises à jour et versions', text: 'Passer à une nouvelle version.' },
        { label: 'Dépannage', text: 'Ce qu\'il faut vérifier quand quelque chose échoue.' },
        { label: 'Déployer Polis', text: "Le kit d'auto-hébergement : construire, démarrer, exposer et mettre à niveau." },
        { label: 'Connecter Citizens à Polis', text: "Mettre en place la passerelle et sa clé d'API." },
        { label: 'Architecture', text: "Comment Citizens est construit à l'intérieur." },
      ],
      faq: [
        { q: 'Peut-on utiliser seulement Citizens, ou seulement Polis ?', a: 'Oui. Chacun fonctionne seul. La passerelle est facultative.' },
        { q: "Le logiciel contacte-t-il de lui-même un serveur extérieur ?", a: "Une installation neuve de Citizens n'envoie rien nulle part. Les données ne partent que vers les services de transcription, d'analyse ou Polis qu'un administrateur configure. L'installation d'un modèle de langue Vosk intégré télécharge le fichier du modèle depuis le serveur qui l'héberge." },
        { q: 'Avons-nous besoin de Nextcloud ?', a: "Non. Nextcloud est une façon de faire fonctionner Citizens ; Docker Compose est l'autre." },
        { q: 'Qui est responsable des données ?', a: "Vous. L'auto-hébergement signifie que les enregistrements, les transcriptions et les votes se trouvent sur votre serveur, dans le cadre de vos propres dispositions en matière de protection des données." },
      ],
    },
    polis: {
      metaTitle: 'Polis : consultation en ligne open source et cartographie des opinions',
      metaDescription:
        "Polis open source et auto-hébergeable, adapté aux assemblées citoyennes : vote sur de courtes affirmations, carte des groupes d'opinion et du consensus. Basé sur Polis et PolisOrbis, AGPL-3.0.",
      eyebrow: 'Polis',
      h1: 'Polis, adapté aux assemblées citoyennes',
      lede: "Ouvrez une consultation indépendante ou reprenez les propositions d’une assemblée Citizens. Les participants peuvent approuver un énoncé, le rejeter, passer ou en proposer un autre. Les résultats montrent où les groupes de votants se rejoignent et où leurs avis divergent.",
      note: '',
      featuresTitle: 'Ce que nous avons changé',
      features: [
        { title: 'Des pages organisateur plus simples', text: 'Une liste de conversations sous forme de cartes et, pour chacune, trois sections : préparer, modérer et résultats.' },
        { title: "Rédaction assistée par IA, en option", text: "Un organisateur peut demander à un modèle de rédiger des projets d'affirmations, puis il les relit et les modifie. La fonction est désactivée tant qu'aucun prestataire n'est configuré." },
        { title: 'Un kit de déploiement', text: 'Des scripts pour construire, démarrer, exposer et mettre à niveau une instance sur votre propre serveur.' },
      ],
      stepsTitle: 'Une consultation, étape par étape',
      steps: [
        { title: 'Les affirmations arrivent', text: "Les constats approuvés arrivent d'une assemblée Citizens sous forme de courtes affirmations. Vous pouvez aussi importer un fichier CSV, coller une liste, ou demander à un modèle des projets que vous relisez ensuite." },
        { title: 'Chacun vote', text: "Sur un téléphone, balayez vers la droite si vous êtes d'accord et vers la gauche si vous ne l'êtes pas, ou passez. Toute personne disposant du lien peut participer." },
        { title: 'Chacun ajoute les siennes', text: "Les participants peuvent rédiger de nouvelles affirmations. L'organisateur modère ce qui entre dans la conversation." },
        { title: "Les groupes d'opinion apparaissent", text: 'Le calcul regroupe les personnes qui ont voté de façon semblable et repère les affirmations qui rassemblent les groupes et celles qui les divisent.' },
        { title: 'Un rapport lisible par tous', text: "Une synthèse d'abord, avec le consensus le plus fort et l'affirmation qui divise le plus, puis chaque affirmation sous forme de barres par groupe d'opinion et une carte des groupes." },
      ],
      sections: [
        {
          title: 'Rendre à chacun ce qui lui revient',
          paragraphs: [
            '<a href="https://github.com/compdemocracy/polis" rel="noopener">Polis</a> a été créé par le Computational Democracy Project. L\'association italienne Copernicani maintient <a href="https://gitlab.com/copernicani/polisorbis/codebase" rel="noopener">PolisOrbis</a>, qui en est un fork. Notre version, Citizen-polis-orbis, part de PolisOrbis 1.5.0.',
            "Les calculs, le modèle de données et l'API sont les leurs, et leurs mentions de droit d'auteur restent dans les fichiers qu'ils ont écrits. Ce que nous avons reconstruit se trouve autour de ce moteur : la page de vote, les pages organisateur, le rapport, le déploiement et la manière dont les affirmations y entrent. Il s'agit d'un fork indépendant, pas du Polis d'origine.",
          ],
        },
        {
          title: 'Ce qu\'il ne fait pas encore',
          paragraphs: [
            "Les résultats de Polis ne sont pas réintégrés automatiquement dans le rapport de Citizens. Aujourd'hui, les deux se lisent en regard l'un de l'autre.",
          ],
        },
      ],
      docs: [
        { label: "Vue d'ensemble de Polis", text: "Ce que c'est, d'où il vient et ce que le fork change." },
        { label: 'Mener une consultation', text: 'Pour les organisateurs : des affirmations aux résultats.' },
        { label: 'Citizens + Polis', text: 'Comment fonctionne la passerelle entre les deux.' },
        { label: 'Déployer Polis', text: "Le kit d'auto-hébergement et ses mises en garde." },
        { label: 'Confidentialité', text: 'Ce que Polis conserve au sujet des votants.' },
      ],
      faq: [
        { q: 'Peut-on l\'utiliser sans Citizens ?', a: 'Oui. Vous pouvez mener une consultation en rédigeant ou en important vous-même les affirmations.' },
        { q: "Peut-on l'héberger nous-mêmes ?", a: "Oui. Il est sous licence AGPL-3.0 et fourni avec un kit de déploiement. Organisez vos propres sauvegardes : le kit n'en fait pas." },
      ],
    },
    movements: {
      metaTitle: "Outils d'assemblée pour mouvements et collectifs",
      metaDescription:
        'Outils open source pour mouvements, collectifs et associations : enregistrer une plénière avec les téléphones de la salle, se répartir en petites tables pour que chacun parle, restituer les constats. Auto-hébergé, AGPL-3.0.',
      eyebrow: 'Pour les mouvements',
      h1: "De l'assemblée plénière aux tables, et retour",
      lede: "Les mouvements, les collectifs et les associations décident déjà en plénière. Citizens enregistre une plénière avec les téléphones de la salle, vous permet de vous répartir en petites tables quand vous voulez que tout le monde prenne la parole, et restitue à l'ensemble du groupe ce que les tables ont dit.",
      note: '',
      featuresTitle: 'Pourquoi cela convient à un mouvement',
      features: [],
      stepsTitle: 'Dégager le sens dans un groupe plus nombreux',
      steps: [
        { title: 'Partez de la plénière que vous tenez déjà', text: "Plusieurs téléphones répartis dans la salle enregistrent une même discussion, et leurs transcriptions sont fusionnées en une seule. Mais en plénière, seules quelques personnes parviennent à prendre la parole." },
        { title: 'Répartissez-vous en petites tables', text: "Les mêmes personnes s'installent à des tables de quelques personnes, avec un téléphone par table et la même question." },
        { title: 'Dégagez-en le sens ensemble', text: "Chaque table reçoit sa synthèse, et les constats transversaux montrent ce qui est revenu partout et ce qu'une seule table a dit. Une personne du groupe les relit avant qu'ils ne comptent." },
        { title: 'Retour en plénière, et au-delà', text: 'Lisez le rapport sur les téléphones de la salle et décidez ensemble, ou envoyez les affirmations à Polis pour que les personnes absentes puissent voter elles aussi.' },
      ],
      sections: [
        {
          title: "Ce qu'il ne fait pas",
          paragraphs: [
            'Il ne rend personne anonyme. Les voix sont enregistrées : convenez donc au sein du groupe de la façon dont les enregistrements sont traités, et choisissez de ne rien conserver ou de transcrire sur votre propre matériel si cela compte pour vous.',
            "Il lui faut un serveur dont quelqu'un du groupe s'occupe, et la transcription et l'analyse exigent soit un prestataire, soit votre propre matériel. Citizens est en version bêta : faites une répétition avant une réunion importante.",
          ],
        },
      ],
      docs: [
        { label: 'Une première assemblée en 15 minutes', text: "D'une nouvelle session à un rapport publié." },
        { label: "Concepts et modes d'enregistrement", text: 'Les sessions, les tables, les enregistreurs, et les modes en direct, indépendant et plénière.' },
        { label: "Le consentement et la notice d'information", text: 'Ce qui est dit aux personnes et comment le consentement est enregistré.' },
        { label: 'Installer avec Docker Compose', text: 'Faire fonctionner Citizens sur votre propre serveur, sans Nextcloud.' },
        { label: 'Les prestataires et ce qui quitte le serveur', text: "Ce que reçoit un service de transcription ou d'analyse." },
      ],
      faq: [
        { q: 'Combien cela coûte-t-il ?', a: 'Le logiciel est gratuit, sous licence AGPL-3.0. Vous payez un serveur et, seulement si vous les choisissez, une transcription ou une analyse dans le cloud.' },
        { q: 'Faut-il une connexion internet dans la salle ?', a: "Les téléphones doivent pouvoir joindre votre serveur pour se connecter et pour envoyer les enregistrements. Ils enregistrent d'abord en local : une connexion faible pendant la discussion ne fait donc pas perdre d'audio." },
        { q: 'Qui détient les enregistrements ?', a: "La personne ou l'équipe qui gère votre serveur. Si vous choisissez de ne rien conserver, l'audio et les transcriptions sont supprimés une fois le rapport rédigé et seul le rapport est gardé." },
        { q: "Peut-on l'utiliser seulement pour une plénière ?", a: 'Oui. Le mode plénière enregistre une salle avec plusieurs téléphones et produit une seule transcription fusionnée et ses constats.' },
      ],
    },
  },
};
export default fr;
