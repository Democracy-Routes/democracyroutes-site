import type en from './en';

const it: typeof en = {
  slugs: {
    citizens: 'software-assemblee-cittadine',
    nextcloud: 'app-nextcloud-assemblee-cittadine',
    stack: 'assemblee-cittadine-self-hosted',
    polis: 'polis',
    movements: 'assemblee-per-movimenti',
  },
  nav: { citizens: 'Citizens', polis: 'Polis', stack: 'Self-hosting', nextcloud: 'App Nextcloud', docs: 'Documentazione', scope: 'Cosa facciamo', movements: 'Per i movimenti' },
  ui: {
    viewDocs: 'Leggi la documentazione',
    faqTitle: 'Domande e risposte',
    docsTitle: 'Nella documentazione',
    relatedTitle: 'Continua',
    footerTools: 'Strumenti',
    footerMore: 'Progetto',
    documentation: 'Documentazione',
    more: 'Scopri di più su {name}',
    statusLabel: 'Stato',
  },
  pages: {
    citizens: {
      metaTitle: 'Software open source per assemblee cittadine',
      metaDescription:
        'Citizens è un software open source e gratuito per assemblee cittadine in presenza: un telefono per tavolo, trascrizione, risultati con evidenze, report rivisto da una persona. Self-hosted, AGPL-3.0.',
      eyebrow: 'Citizens',
      h1: 'Software open source per assemblee cittadine',
      lede: "Parti da una domanda. Ogni tavolo registra la conversazione con un telefono dopo aver raccolto il consenso di tutti. Citizens la trascrive e prepara una bozza delle conclusioni. Puoi verificare i passaggi che sostengono ogni conclusione prima di inserirla nel rapporto.",
      note: "Citizens è in beta. L'intero flusso è testato dall'inizio alla fine; prima di un'assemblea importante fai una prova con i telefoni veri e con la rete della sede.",
      featuresTitle: "Telefoni, registrazioni e riscontri",
      features: [
        { title: 'Una registrazione che resiste a una rete scadente', text: "L'audio viene salvato sul telefono prima di essere caricato, con checksum e nuovi tentativi, così una connessione debole non fa perdere una discussione." },
        { title: 'Un telefono scarico non ferma un tavolo', text: 'Un facilitatore può passare un tavolo a un altro telefono. Ciò che era già stato registrato viene trascritto e analizzato insieme al resto.' },
        { title: 'Risultati che puoi verificare', text: 'Ogni risultato cita i passaggi della trascrizione su cui si basa: chi ha parlato, il momento e le parole esatte. Un risultato senza evidenze viene scartato.' },
      ],
      stepsTitle: "Un'assemblea, passo per passo",
      steps: [
        { title: 'Pianifica le sessioni', text: "Scrivi la domanda di ogni sessione e scegli come lavora la sala: tutti i tavoli insieme, ogni tavolo con i propri tempi, oppure un'unica plenaria." },
        { title: 'Si entra con un codice QR', text: "L'organizzatore mostra i codici su un telefono o su uno schermo, oppure li stampa. Ogni dispositivo inquadra il proprio codice e apre il registratore nel browser. In plenaria un unico codice condiviso fa entrare tutti i telefoni, e un telefono già entrato può mostrare il codice al successivo." },
        { title: 'Prima viene il consenso', text: "Prima che si registri qualcosa, il telefono spiega che cosa succede all'audio e ogni persona registra il proprio consenso, sul telefono del tavolo o sul proprio." },
        { title: 'Registra ai tavoli o in plenaria', text: "Un telefono per tavolo, oppure più telefoni attorno a un'unica plenaria, le cui trascrizioni vengono unite in una sola. Ogni telefono conserva una copia locale finché il caricamento non è confermato." },
        { title: 'Segui la sala in tempo reale', text: "L'organizzatore vede ogni tavolo: connessione, caricamento e batteria. Se un telefono si spegne, il tavolo prosegue con un altro e nulla di ciò che era già stato registrato va perso." },
        { title: 'Dalle parole ai risultati', text: 'Le registrazioni diventano trascrizioni con chi ha parlato e quando, poi sintesi per tavolo e risultati trasversali ai tavoli. Ogni risultato rimanda alle parole esatte su cui si basa.' },
        { title: 'Una persona rivede', text: "I risultati restano bozze finché l'organizzatore non approva, modifica o respinge ciascuno." },
        { title: 'Report e passo successivo', text: 'Esporta il report in PDF, Markdown o JSON, pubblicalo sui telefoni in sala e invia a Polis le affermazioni approvate per un voto più ampio.' },
      ],
      sections: [
        {
          title: 'La trascrizione alle tue condizioni',
          paragraphs: [
            "Citizens supporta quattro motori di trascrizione, e due funzionano interamente sul tuo hardware: Vosk, che può girare dentro l'app stessa, e un server Whisper ospitato da te. Deepgram e Mistral sono disponibili se preferisci un servizio cloud.",
            "Nulla esce dal tuo server finché un amministratore non configura un fornitore. La fase di analisi riceve soltanto il testo delle trascrizioni, mai l'audio, e i nomi indicati per l'assemblea vengono prima sostituiti con pseudonimi.",
          ],
        },
        {
          title: 'Perché open source e self-hosted',
          paragraphs: [
            "La partecipazione pubblica non dovrebbe dipendere dal consegnare le parole dei cittadini a una piattaforma. Poiché Citizens è distribuito con licenza AGPL-3.0, un'istituzione può leggere il codice, farlo girare sul proprio server e tenere lì registrazioni, trascrizioni e report.",
          ],
        },
      ],
      docs: [
        { label: 'La prima assemblea in 15 minuti', text: 'Crea una sessione, collega i telefoni, registra, rivedi e pubblica.' },
        { label: "Condurre un'assemblea", text: 'Cosa fare prima, durante e dopo la giornata.' },
        { label: "Il consenso e l'informativa", text: 'Che cosa viene detto ai partecipanti e come viene registrato il consenso.' },
        { label: 'I fornitori e cosa esce dal server', text: 'Che cosa riceve esattamente ogni fornitore di trascrizione o di analisi.' },
        { label: 'Report', text: 'Che cosa contiene il report e in quali formati si esporta.' },
      ],
      faq: [
        { q: 'Citizens è gratuito?', a: 'Sì. È open source con licenza AGPL-3.0 e non ha costi di licenza. Paghi il tuo server e, se scegli la trascrizione o l’analisi in cloud, i relativi fornitori.' },
        { q: "L'audio esce dal nostro server?", a: 'Solo se un amministratore configura un motore di trascrizione in cloud. Con Vosk o con un server Whisper ospitato in proprio, le registrazioni non lasciano mai la tua infrastruttura.' },
        { q: "Il report lo scrive l'IA?", a: "L'IA prepara la bozza delle sintesi e dei risultati. Un organizzatore li rivede, e nel report compaiono come risultati soltanto quelli approvati." },
        { q: 'In quali lingue funziona?', a: "Il registratore e la schermata del consenso che vedono i partecipanti sono oggi disponibili in inglese e in italiano, e vengono mostrati nella lingua dell'assemblea. Le lingue che puoi trascrivere dipendono dal motore che scegli." },
        { q: 'Che server ci serve?', a: 'La configurazione di base documentata è di 4 GB di RAM, 2 vCPU e 20 GB di disco con il riconoscimento vocale in cloud o con modelli locali piccoli, e di 8 GB di RAM e 4 vCPU con modelli locali grandi.' },
      ],
    },
    nextcloud: {
      metaTitle: 'App Nextcloud per assemblee cittadine',
      metaDescription:
        'Citizens funziona come ExApp di Nextcloud: registra e analizza assemblee cittadine in presenza accanto ai tuoi file e account. Open source, AGPL-3.0. In attesa di pubblicazione sull’App Store.',
      eyebrow: 'Citizens per Nextcloud',
      h1: 'Le assemblee cittadine dentro il tuo Nextcloud',
      lede: "Citizens funziona come ExApp di Nextcloud: un container accanto al tuo Nextcloud, che si apre dal menu in alto. Se la tua organizzazione affida già i propri file a Nextcloud, puoi aggiungere le assemblee senza aggiungere un'altra piattaforma.",
      note: "<strong>Disponibile oggi:</strong> l'installazione dall'immagine del container pubblicata, con un solo comando <code>occ</code>. <strong>In attesa:</strong> la pubblicazione sull'App Store di Nextcloud, che aggiungerà l'installazione con un clic.",
      featuresTitle: 'Cosa ottieni',
      features: [
        { title: 'Nel menu di Nextcloud', text: "Una volta installato, Citizens compare nel menu in alto, e gli organizzatori usano l'account Nextcloud che hanno già." },
        { title: 'Accanto a Nextcloud, non dentro i tuoi file', text: "L'app gira in un container proprio, gestito da AppAPI di Nextcloud. Audio, trascrizioni e report restano nello spazio di archiviazione dell'app, mai tra i file Nextcloud degli utenti." },
        { title: 'Nessun account per i partecipanti', text: 'I telefoni dei tavoli si collegano inquadrando un codice QR. Le persone in sala non hanno bisogno di un account Nextcloud.' },
        { title: 'La stessa app della versione autonoma', text: "È la stessa immagine del container che funziona da sola con Docker Compose, con la stessa registrazione, la stessa trascrizione, la stessa revisione e gli stessi report." },
      ],
      stepsTitle: 'Installalo oggi',
      steps: [
        { title: 'Controlla i requisiti', text: "Nextcloud 32 o successivo, l'app AppAPI attiva con un deploy daemon (Docker Socket Proxy o HaRP) e HTTPS sull'indirizzo pubblico." },
        { title: "Registra l'app", text: "Un solo comando occ registra Citizens a partire dal suo info.xml. AppAPI scarica l'immagine, avvia il container e attiva l'app." },
        { title: 'Assegnagli memoria', text: "Per impostazione predefinita AppAPI non imposta alcun limite di memoria. La documentazione assegna al container 2 GB per un'assemblea vera." },
        { title: 'Configura i fornitori', text: "Apri Citizens, vai nelle Impostazioni e aggiungi un motore di trascrizione e un endpoint di analisi. Finché non lo fai, l'app registra ma non invia nulla da nessuna parte." },
      ],
      sections: [
        {
          title: 'Per chi è',
          paragraphs: [
            'Comuni, università e associazioni che usano già Nextcloud e vogliono gli strumenti di deliberazione sotto lo stesso tetto, con gli stessi amministratori e lo stesso server.',
            "Fornitori di hosting e team IT che offrono Nextcloud agli enti pubblici e vogliono uno strumento per le assemblee da installare e aggiornare come qualsiasi altra app.",
          ],
        },
      ],
      docs: [
        { label: 'Requisiti', text: 'Requisiti di server, rete e telefoni per entrambe le modalità di installazione.' },
        { label: 'Installare come ExApp di Nextcloud', text: 'Deploy daemon, registrazione, memoria e verifiche, passo per passo.' },
        { label: 'Aggiornamenti e versioni', text: 'Come passare a una nuova versione.' },
        { label: 'Risoluzione dei problemi', text: 'Cosa controllare quando qualcosa non si avvia o non si collega.' },
      ],
      faq: [
        { q: "Citizens è nell'App Store di Nextcloud?", a: "Non ancora. La pubblicazione è in attesa. Fino ad allora si installa da riga di comando con l'immagine pubblicata, come la documentazione spiega passo per passo." },
        { q: 'Quali versioni di Nextcloud sono supportate?', a: "Nextcloud 32 o successivo, con l'app AppAPI e un deploy daemon. Funzionano sia Docker Socket Proxy sia HaRP." },
        { q: 'Le registrazioni vengono salvate nei File di Nextcloud?', a: "No. Audio, trascrizioni, risultati e report restano nello spazio di archiviazione dell'app, sul tuo server." },
        { q: 'I partecipanti hanno bisogno di un account Nextcloud?', a: 'No. I telefoni dei tavoli si collegano inquadrando un codice QR. Accedono con un account soltanto gli organizzatori.' },
        { q: 'Possiamo usare Citizens senza Nextcloud?', a: 'Sì. La stessa app funziona da sola come singolo container Docker, con account propri.' },
      ],
    },
    stack: {
      metaTitle: 'Stack self-hosted per assemblee cittadine con Docker Compose',
      metaDescription:
        "Citizens e Polis sul tuo server con Docker Compose: uno stack open source per la deliberazione, dalla sala dell'assemblea al voto pubblico, dietro il tuo reverse proxy.",
      eyebrow: 'Self-hosting',
      h1: "Installare Citizens o Polis",
      lede: "Citizens e Polis si avviano ciascuno con Docker Compose su un server che controlli tu, dietro il tuo reverse proxy. Sono due programmi distinti, collegati da un ponte a senso unico: puoi usare l'uno, l'altro o entrambi.",
      note: 'Non è un unico programma di installazione che comprende tutto. Citizens e Polis hanno ciascuno i propri file Compose e si installano separatamente; il ponte tra i due è un’impostazione, non un terzo servizio.',
      archTitle: 'Come si incastrano i pezzi',
      arch: {
        phones: 'Telefoni dei tavoli',
        proxy: 'Il tuo reverse proxy',
        proxyNote: 'HTTPS termina qui',
        citizens: 'Citizens',
        citizensNote: 'un container',
        bridge: 'Affermazioni approvate, solo testo',
        polis: 'Polis',
        polisNote: 'quattro servizi',
        voters: 'Browser di chi vota',
      },
      featuresTitle: 'Cosa gira dove',
      features: [
        { title: 'Citizens: un container', text: "Ha il proprio accesso, il proprio database e la propria pagina per l'organizzatore, e ascolta soltanto sull'indirizzo di loopback. La configurazione di base è di 4 GB di RAM, 2 vCPU e 20 GB di disco." },
        { title: 'Polis: quattro servizi', text: 'Il server API, il servizio di calcolo, PostgreSQL e un file server per i client web. I loro limiti di memoria sommati arrivano a circa 1,7 GB.' },
        { title: 'Un ponte a senso unico', text: 'Citizens chiama Polis con una chiave API per creare una conversazione a partire dalle affermazioni approvate. Polis non chiama mai Citizens.' },
        { title: 'Il tuo reverse proxy', text: 'Nessuno dei due programmi gestisce HTTPS da sé. La documentazione contiene esempi funzionanti per nginx e Caddy.' },
        { title: "Facoltativo: tenere l'IA in casa", text: "Usa Vosk o un tuo server Whisper per la trascrizione e un endpoint con un modello ospitato in proprio per l'analisi: nessuna registrazione e nessuna trascrizione lascia la tua infrastruttura." },
      ],
      sections: [
        {
          title: 'Prima di metterci dati veri',
          paragraphs: [
            'Pensa prima di tutto ai backup. Il kit di installazione di Polis non fa i backup al posto tuo, quindi organizza tu i dump del database. Per Citizens la documentazione spiega di che cosa fare il backup, compreso il segreto che cifra le chiavi salvate.',
            "Fai la prova di un'assemblea con i telefoni e la rete veri, e leggi che cosa riceve ogni fornitore prima di scegliere un servizio di trascrizione o di analisi.",
          ],
        },
      ],
      docs: [
        { label: 'Requisiti', text: 'Dimensioni del server, rete e telefoni.' },
        { label: 'Installare Citizens con Docker Compose', text: 'Reverse proxy, primo avvio e account.' },
        { label: 'Riferimento della configurazione', text: "Tutte le variabili d'ambiente." },
        { label: 'Backup e ripristino', text: 'Di che cosa fare il backup e come ripristinarlo.' },
        { label: 'Aggiornamenti e versioni', text: 'Passare a una nuova versione.' },
        { label: 'Risoluzione dei problemi', text: 'Cosa controllare quando qualcosa non funziona.' },
        { label: 'Installare Polis', text: 'Il kit per il self-hosting: compilare, avviare, esporre e aggiornare.' },
        { label: 'Collegare Citizens a Polis', text: 'Configurare il ponte e la sua chiave API.' },
        { label: 'Architettura', text: "Com'è fatto Citizens al suo interno." },
      ],
      faq: [
        { q: 'Possiamo usare solo Citizens, o solo Polis?', a: 'Sì. Ciascuno funziona da solo. Il ponte è facoltativo.' },
        { q: "Il software contatta qualcuno all'esterno per conto suo?", a: "Un'installazione nuova di Citizens non invia nulla da nessuna parte. I dati escono soltanto verso i servizi di trascrizione, di analisi o verso Polis che un amministratore configura. Installare un modello linguistico Vosk integrato scarica il file del modello dal server che lo ospita." },
        { q: 'Ci serve Nextcloud?', a: "No. Nextcloud è un modo per usare Citizens; Docker Compose è l'altro." },
        { q: 'Chi è responsabile dei dati?', a: 'Tu. Ospitare in proprio significa che registrazioni, trascrizioni e voti stanno sul tuo server, secondo le tue misure di protezione dei dati.' },
      ],
    },
    polis: {
      metaTitle: 'Polis: consultazione online open source e mappa delle opinioni',
      metaDescription:
        'Un Polis open source, da ospitare in proprio, adattato alle assemblee cittadine: si vota su brevi affermazioni e si mappano gruppi di opinione e consenso. Basato su Polis e PolisOrbis, AGPL-3.0.',
      eyebrow: 'Polis',
      h1: 'Polis, adattato alle assemblee cittadine',
      lede: "Puoi avviare una consultazione da zero o partire dalle proposte di un’assemblea Citizens. Chi partecipa può votare a favore o contro, passare o scrivere una proposta. Nei risultati si vede su quali punti concordano gruppi diversi e quali li dividono.",
      note: '',
      featuresTitle: 'Cosa abbiamo cambiato',
      features: [
        { title: "Pagine più semplici per l'organizzatore", text: 'Un elenco a schede delle conversazioni e tre sezioni per ciascuna: preparazione, moderazione e risultati.' },
        { title: "Bozze con l'IA, facoltative", text: 'Un organizzatore può chiedere a un modello di preparare una bozza delle affermazioni, poi le rivede e le modifica. La funzione è disattivata finché non viene configurato un fornitore.' },
        { title: 'Un kit di installazione', text: "Script per compilare, avviare, esporre e aggiornare un'istanza sul tuo server." },
      ],
      stepsTitle: 'Una consultazione, passo per passo',
      steps: [
        { title: 'Arrivano le affermazioni', text: "I risultati approvati di un'assemblea con Citizens arrivano come brevi affermazioni. Puoi anche caricare un CSV, incollare un elenco o chiedere a un modello delle bozze, che poi rivedi." },
        { title: 'Le persone votano', text: "Sul telefono si scorre a destra per dirsi d'accordo e a sinistra per dirsi in disaccordo, oppure si passa. Può partecipare chiunque abbia il link." },
        { title: 'Le persone aggiungono le proprie', text: "I partecipanti possono scrivere nuove affermazioni. L'organizzatore modera ciò che entra nella conversazione." },
        { title: 'Emergono i gruppi di opinione', text: 'La matematica raggruppa le persone che hanno votato in modo simile e individua le affermazioni che uniscono i gruppi e quelle che li dividono.' },
        { title: 'Un report che chiunque può leggere', text: "Prima una sintesi, con il consenso più forte e l'affermazione che divide di più, poi ogni affermazione come barre per gruppo di opinione e una mappa dei gruppi." },
      ],
      sections: [
        {
          title: 'A ciascuno il suo',
          paragraphs: [
            `<a href="https://github.com/compdemocracy/polis" rel="noopener">Polis</a> è stato creato dal Computational Democracy Project. L'associazione italiana Copernicani ne mantiene un fork, <a href="https://gitlab.com/copernicani/polisorbis/codebase" rel="noopener">PolisOrbis</a>. La nostra versione, Citizen-polis-orbis, parte da PolisOrbis 1.5.0.`,
            "La matematica, il modello dei dati e l'API sono loro, e le loro note di copyright restano nei file che hanno scritto. Ciò che abbiamo ricostruito sta attorno a quel motore: la pagina di voto, le pagine per l'organizzatore, il report, l'installazione e il modo in cui entrano le affermazioni. È un fork indipendente, non il Polis originale.",
          ],
        },
        {
          title: 'Cosa non fa ancora',
          paragraphs: [
            "I risultati di Polis non rientrano automaticamente nel report di Citizens. Oggi i due si leggono l'uno accanto all'altro.",
          ],
        },
      ],
      docs: [
        { label: 'Panoramica di Polis', text: "Che cos'è, da dove viene e che cosa cambia il fork." },
        { label: 'Condurre una consultazione', text: 'Per gli organizzatori: dalle affermazioni ai risultati.' },
        { label: 'Citizens + Polis', text: 'Come funziona il ponte tra i due.' },
        { label: 'Installare Polis', text: 'Il kit per il self-hosting e le sue avvertenze.' },
        { label: 'Privacy', text: 'Che cosa conserva Polis su chi vota.' },
      ],
      faq: [
        { q: 'Possiamo usarlo senza Citizens?', a: 'Sì. Puoi condurre una consultazione scrivendo o caricando tu le affermazioni.' },
        { q: 'Possiamo ospitarlo in proprio?', a: 'Sì. È AGPL-3.0 e include un kit di installazione. Organizza tu i backup: il kit non li fa.' },
      ],
    },
    movements: {
      metaTitle: 'Strumenti per le assemblee di movimenti e collettivi',
      metaDescription:
        'Strumenti open source per movimenti, collettivi e associazioni: registra una plenaria con i telefoni presenti in sala, dividi il gruppo in piccoli tavoli perché parlino tutti e riporta i risultati in plenaria. Self-hosted, AGPL-3.0.',
      eyebrow: 'Per i movimenti',
      h1: 'Dalla plenaria ai tavoli, e ritorno',
      lede: 'Movimenti, collettivi e associazioni decidono già in plenaria. Citizens registra una plenaria con i telefoni presenti in sala, ti permette di dividere il gruppo in piccoli tavoli quando vuoi che parlino tutti, e riporta a tutto il gruppo ciò che i tavoli hanno detto.',
      note: '',
      featuresTitle: 'Perché è adatto a un movimento',
      features: [],
      stepsTitle: 'Capire insieme che cosa pensa un gruppo numeroso',
      steps: [
        { title: 'Parti dalla plenaria che fai già', text: "Più telefoni distribuiti nella sala registrano un'unica discussione, e le loro trascrizioni vengono unite in una sola. In plenaria, però, riescono a parlare solo in pochi." },
        { title: 'Dividi il gruppo in piccoli tavoli', text: 'Le stesse persone si spostano in tavoli da poche persone ciascuno, con un telefono per tavolo e la stessa domanda.' },
        { title: 'Capire insieme che cosa è emerso', text: 'Ogni tavolo riceve la propria sintesi, e i risultati trasversali ai tavoli mostrano che cosa è emerso ovunque e che cosa ha detto un solo tavolo. Qualcuno del gruppo li rivede prima che contino.' },
        { title: 'Ritorno in plenaria, e oltre', text: "Il report si legge sui telefoni in sala e si decide insieme, oppure si inviano le affermazioni a Polis perché possa votare anche chi non c'era." },
      ],
      sections: [
        {
          title: 'Cosa non fa',
          paragraphs: [
            "Non rende anonimo nessuno. Le voci vengono registrate: decidi insieme al gruppo come gestire le registrazioni, e scegli di non conservare affatto l'audio o di trascrivere sul tuo hardware, se per te è importante.",
            "Serve un server di cui qualcuno nel gruppo si occupi, e per la trascrizione e l'analisi serve un fornitore oppure il tuo hardware. Citizens è in beta: fai una prova prima di un incontro importante.",
          ],
        },
      ],
      docs: [
        { label: 'La prima assemblea in 15 minuti', text: 'Da una nuova sessione a un report pubblicato.' },
        { label: 'Concetti e modalità di registrazione', text: 'Sessioni, tavoli, registratori, e le modalità dal vivo, indipendente e plenaria.' },
        { label: "Il consenso e l'informativa", text: 'Che cosa viene detto alle persone e come viene registrato il consenso.' },
        { label: 'Installare con Docker Compose', text: 'Far girare Citizens sul tuo server, senza Nextcloud.' },
        { label: 'I fornitori e cosa esce dal server', text: 'Che cosa riceve un servizio di trascrizione o di analisi.' },
      ],
      faq: [
        { q: 'Quanto costa?', a: "Il software è gratuito, con licenza AGPL-3.0. Paghi un server e, solo se li scegli, la trascrizione o l'analisi in cloud." },
        { q: 'Serve internet in sala?', a: "I telefoni devono raggiungere il tuo server per entrare e per caricare. Registrano prima in locale, così una connessione debole durante la discussione non fa perdere l'audio." },
        { q: 'Chi ha le registrazioni?', a: 'Chi gestisce il tuo server. Se scegli di non conservarli, audio e trascrizioni vengono cancellati una volta scritto il report e resta soltanto il report.' },
        { q: 'Possiamo usarlo solo per una plenaria?', a: "Sì. La modalità plenaria registra un'unica sala con più telefoni e produce un'unica trascrizione unita e i relativi risultati." },
      ],
    },
  },
};
export default it;
