import type en from './en';

const de: typeof en = {
  slugs: {
    citizens: 'buergerrat-software',
    nextcloud: 'nextcloud-buergerrat-app',
    stack: 'buergerrat-software-selbst-hosten',
    polis: 'polis',
    movements: 'versammlungen-fuer-bewegungen',
  },
  nav: { citizens: 'Citizens', polis: 'Polis', stack: 'Self-Hosting', nextcloud: 'Nextcloud-App', docs: 'Doku', scope: 'Was wir tun', movements: 'Für Bewegungen' },
  ui: {
    viewDocs: 'Dokumentation lesen',
    faqTitle: 'Fragen und Antworten',
    docsTitle: 'In der Dokumentation',
    relatedTitle: 'Weiterlesen',
    footerTools: 'Werkzeuge',
    footerMore: 'Projekt',
    documentation: 'Dokumentation',
    more: 'Mehr über {name}',
    statusLabel: 'Status',
  },
  pages: {
    citizens: {
      metaTitle: 'Open-Source-Software für Bürgerräte',
      metaDescription:
        'Citizens ist freie Open-Source-Software für Bürgerräte vor Ort: ein Telefon pro Tisch, Transkription, belegte Erkenntnisse, geprüfter Bericht. Selbst gehostet, AGPL-3.0.',
      eyebrow: 'Citizens',
      h1: 'Bürgerrat-Software, Open Source und selbst gehostet',
      lede: "Beginnen Sie mit einer Frage. An jedem Tisch zeichnet ein Handy das Gespräch auf, sobald alle zugestimmt haben. Citizens transkribiert die Aufnahme und formuliert vorläufige Ergebnisse. Sie prüfen die zugehörigen Textstellen, bevor ein Ergebnis in den Bericht kommt.",
      note: 'Citizens befindet sich in der Beta-Phase. Die Verarbeitungskette ist durchgängig getestet; proben Sie vor einem Bürgerrat, bei dem viel auf dem Spiel steht, mit den echten Telefonen und im Netz des Veranstaltungsorts.',
      featuresTitle: "Handys, Aufnahmen und Belege",
      features: [
        { title: 'Aufnahmen, die ein schlechtes Netz überstehen', text: 'Das Audio wird auf dem Telefon gespeichert, bevor es hochgeladen wird, mit Prüfsummen und Wiederholungsversuchen. So geht bei schwacher Verbindung keine Diskussion verloren.' },
        { title: 'Ein leerer Akku beendet keinen Tisch', text: 'Moderierende können einen Tisch an ein anderes Telefon übergeben. Was bereits aufgezeichnet wurde, wird zusammen mit dem Rest transkribiert und ausgewertet.' },
        { title: 'Erkenntnisse, die sich nachprüfen lassen', text: 'Jede Erkenntnis nennt die Transkriptpassagen, auf die sie sich stützt: wer gesprochen hat, den Zeitstempel und den genauen Wortlaut. Eine Erkenntnis ohne Beleg wird verworfen.' },
      ],
      stepsTitle: 'Ein Bürgerrat, Schritt für Schritt',
      steps: [
        { title: 'Die Sitzungen planen', text: 'Formulieren Sie die Frage für jede Sitzung und legen Sie fest, wie der Raum arbeitet: alle Tische gleichzeitig, jeder Tisch nach eigenem Zeitplan oder ein Plenum.' },
        { title: 'Beitreten per QR-Code', text: 'Die Organisatorin oder der Organisator zeigt die Codes auf einem Telefon oder einem Bildschirm oder druckt sie aus. Jedes Gerät scannt seinen Code und öffnet die Aufnahme im Browser. Im Plenum lässt ein gemeinsamer Code jedes Telefon herein, und ein Telefon, das beigetreten ist, kann den Code dem nächsten zeigen.' },
        { title: 'Zuerst die Einwilligung', text: 'Bevor irgendetwas aufgezeichnet wird, erklärt das Telefon, was mit dem Audio geschieht, und jede Person gibt ihre Einwilligung ab, auf dem Tischtelefon oder auf dem eigenen.' },
        { title: 'An Tischen oder im Plenum aufzeichnen', text: 'Ein Telefon pro Tisch oder mehrere Telefone rund um ein Plenum, deren Transkripte zu einem einzigen zusammengeführt werden. Jedes Telefon behält eine lokale Kopie, bis der Upload bestätigt ist.' },
        { title: 'Den Raum live verfolgen', text: 'Die Organisatorin oder der Organisator sieht jeden Tisch: Verbindung, Upload und Akku. Fällt ein Telefon aus, macht der Tisch mit einem anderen weiter, und nichts bereits Aufgezeichnetes geht verloren.' },
        { title: 'Von Worten zu Erkenntnissen', text: 'Aus den Aufnahmen werden Transkripte mit Sprechenden und Zeitstempeln, dann Zusammenfassungen je Tisch und tischübergreifende Erkenntnisse. Jede Erkenntnis verweist auf den genauen Wortlaut, auf den sie sich stützt.' },
        { title: 'Ein Mensch prüft', text: 'Erkenntnisse sind Entwürfe, bis die Organisatorin oder der Organisator jede einzelne freigibt, bearbeitet oder ablehnt.' },
        { title: 'Bericht und nächster Schritt', text: 'Exportieren Sie den Bericht als PDF, Markdown oder JSON, veröffentlichen Sie ihn auf den Telefonen im Raum und senden Sie die freigegebenen Aussagen für eine breitere Abstimmung an Polis.' },
      ],
      sections: [
        {
          title: 'Transkription zu Ihren Bedingungen',
          paragraphs: [
            'Citizens unterstützt vier Transkriptions-Engines, und zwei davon laufen vollständig auf Ihrer eigenen Hardware: Vosk, das in der App selbst laufen kann, und ein Whisper-Server, den Sie selbst hosten. Deepgram und Mistral stehen zur Verfügung, wenn Sie einen Cloud-Dienst bevorzugen.',
            'Nichts verlässt Ihren Server, solange keine Administratorin und kein Administrator einen Anbieter eingerichtet hat. Die Auswertung erhält nur den Text der Transkripte, niemals Audio, und die für den Bürgerrat hinterlegten Namen werden vorher durch Pseudonyme ersetzt.',
          ],
        },
        {
          title: 'Warum Open Source und selbst gehostet',
          paragraphs: [
            'Öffentliche Beteiligung sollte nicht davon abhängen, die Worte der Bürgerinnen und Bürger einer Plattform zu überlassen. Weil Citizens unter der AGPL-3.0 veröffentlicht ist, kann eine Institution den Code lesen, ihn auf dem eigenen Server betreiben und Aufnahmen, Transkripte und Berichte dort behalten.',
          ],
        },
      ],
      docs: [
        { label: 'Der erste Bürgerrat in 15 Minuten', text: 'Sitzung anlegen, Telefone verbinden, aufzeichnen, prüfen und veröffentlichen.' },
        { label: 'Einen Bürgerrat durchführen', text: 'Was vor, während und nach dem Tag zu tun ist.' },
        { label: 'Einwilligung und Hinweistext', text: 'Was den Teilnehmenden mitgeteilt wird und wie die Einwilligung festgehalten wird.' },
        { label: 'Anbieter und was den Server verlässt', text: 'Was jeder Anbieter für Transkription oder Auswertung genau erhält.' },
        { label: 'Berichte', text: 'Was der Bericht enthält und in welche Formate er exportiert wird.' },
      ],
      faq: [
        { q: 'Ist Citizens kostenlos?', a: 'Ja. Citizens ist Open Source unter der AGPL-3.0, Lizenzgebühren fallen nicht an. Sie zahlen für Ihren eigenen Server und, wenn Sie Transkription oder Auswertung in der Cloud wählen, für diese Anbieter.' },
        { q: 'Verlässt das Audio unseren Server?', a: 'Nur, wenn eine Administratorin oder ein Administrator eine Cloud-Transkription einrichtet. Mit Vosk oder einem selbst gehosteten Whisper-Server verlassen die Aufnahmen Ihre Infrastruktur nie.' },
        { q: 'Schreibt die KI den Bericht?', a: 'Die KI entwirft die Zusammenfassungen und Erkenntnisse. Eine Organisatorin oder ein Organisator prüft sie, und nur freigegebene Erkenntnisse erscheinen im Bericht als Erkenntnisse.' },
        { q: 'In welchen Sprachen funktioniert Citizens?', a: 'Die Aufnahme und der Einwilligungsbildschirm, die die Teilnehmenden sehen, sind heute auf Englisch und Italienisch verfügbar und werden in der Sprache des Bürgerrats angezeigt. Welche Sprachen Sie transkribieren können, hängt von der gewählten Engine ab.' },
        { q: 'Wie groß muss der Server sein?', a: 'Als Ausgangswert nennt die Dokumentation 4 GB RAM, 2 vCPU und 20 GB Speicherplatz mit Spracherkennung in der Cloud oder kleinen lokalen Modellen, und 8 GB RAM und 4 vCPU mit großen lokalen Modellen.' },
      ],
    },
    nextcloud: {
      metaTitle: 'Nextcloud-App für Bürgerräte',
      metaDescription:
        'Citizens läuft als Nextcloud ExApp: Bürgerräte vor Ort aufzeichnen und auswerten, neben Ihren Dateien und Konten. Open Source, AGPL-3.0. App-Store-Eintrag steht noch aus.',
      eyebrow: 'Citizens für Nextcloud',
      h1: 'Bürgerräte in Ihrer Nextcloud',
      lede: 'Citizens läuft als Nextcloud ExApp: ein Container neben Ihrer Nextcloud, der über das obere Menü geöffnet wird. Wenn Ihre Organisation Nextcloud bereits ihre Dateien anvertraut, können Sie Bürgerräte hinzufügen, ohne eine weitere Plattform einzuführen.',
      note: '<strong>Heute verfügbar:</strong> Installation aus dem veröffentlichten Container-Image mit einem einzigen <code>occ</code>-Befehl. <strong>Steht noch aus:</strong> der Eintrag im Nextcloud App Store, mit dem die Installation per Klick hinzukommt.',
      featuresTitle: 'Was Sie bekommen',
      features: [
        { title: 'Im Nextcloud-Menü', text: 'Nach der Installation erscheint Citizens im oberen Menü, und die Organisierenden nutzen das Nextcloud-Konto, das sie bereits haben.' },
        { title: 'Neben Nextcloud, nicht in Ihren Dateien', text: 'Die App läuft in einem eigenen Container, den die AppAPI von Nextcloud verwaltet. Audio, Transkripte und Berichte bleiben im eigenen Speicher der App, niemals in den Nextcloud-Dateien der Nutzerinnen und Nutzer.' },
        { title: 'Keine Konten für Teilnehmende', text: 'Tischtelefone treten bei, indem sie einen QR-Code scannen. Die Menschen im Raum brauchen kein Nextcloud-Konto.' },
        { title: 'Dieselbe App wie eigenständig', text: 'Es ist dasselbe Container-Image, das eigenständig mit Docker Compose läuft, mit derselben Aufnahme, Transkription, Prüfung und Berichterstellung.' },
      ],
      stepsTitle: 'Heute schon installieren',
      steps: [
        { title: 'Anforderungen prüfen', text: 'Nextcloud 32 oder neuer, die aktivierte App AppAPI mit einem Deploy-Daemon (Docker Socket Proxy oder HaRP) und HTTPS auf der öffentlichen Adresse.' },
        { title: 'Die App registrieren', text: 'Ein occ-Befehl registriert Citizens anhand seiner info.xml. AppAPI lädt das Image, startet den Container und aktiviert die App.' },
        { title: 'Arbeitsspeicher zuweisen', text: 'AppAPI setzt standardmäßig kein Speicherlimit. Die Dokumentation gibt dem Container für einen echten Bürgerrat 2 GB.' },
        { title: 'Anbieter einrichten', text: 'Öffnen Sie Citizens, gehen Sie zu den Einstellungen und tragen Sie eine Transkriptions-Engine und einen Endpunkt für die Auswertung ein. Bis dahin zeichnet die App auf, sendet aber nirgendwohin etwas.' },
      ],
      sections: [
        {
          title: 'Für wen es gedacht ist',
          paragraphs: [
            'Kommunen, Hochschulen und Vereine, die bereits Nextcloud betreiben und Werkzeuge für Deliberation unter demselben Dach haben möchten, mit denselben Administratorinnen und Administratoren und demselben Server.',
            'Hosting-Anbieter und IT-Teams, die öffentlichen Stellen Nextcloud bereitstellen und ein Werkzeug für Bürgerräte suchen, das sie wie jede andere App installieren und aktualisieren können.',
          ],
        },
      ],
      docs: [
        { label: 'Anforderungen', text: 'Anforderungen an Server, Netz und Telefone für beide Installationsarten.' },
        { label: 'Als Nextcloud ExApp installieren', text: 'Deploy-Daemon, Registrierung, Arbeitsspeicher und Prüfungen, Schritt für Schritt.' },
        { label: 'Updates und Releases', text: 'So wechseln Sie auf eine neue Version.' },
        { label: 'Fehlerbehebung', text: 'Was zu prüfen ist, wenn etwas nicht startet oder keine Verbindung bekommt.' },
      ],
      faq: [
        { q: 'Ist Citizens im Nextcloud App Store?', a: 'Noch nicht. Die Veröffentlichung steht noch aus. Bis dahin installieren Sie Citizens über die Kommandozeile mit dem veröffentlichten Image; die Dokumentation beschreibt das Schritt für Schritt.' },
        { q: 'Welche Nextcloud-Versionen werden unterstützt?', a: 'Nextcloud 32 oder neuer, mit der App AppAPI und einem Deploy-Daemon. Sowohl Docker Socket Proxy als auch HaRP funktionieren als Daemon.' },
        { q: 'Werden die Aufnahmen in den Nextcloud-Dateien gespeichert?', a: 'Nein. Audio, Transkripte, Erkenntnisse und Berichte bleiben im eigenen Speicher der App auf Ihrem Server.' },
        { q: 'Brauchen die Teilnehmenden ein Nextcloud-Konto?', a: 'Nein. Tischtelefone treten bei, indem sie einen QR-Code scannen. Nur die Organisierenden melden sich an.' },
        { q: 'Können wir Citizens ohne Nextcloud nutzen?', a: 'Ja. Dieselbe App läuft eigenständig als einzelner Docker-Container mit eigenen Konten.' },
      ],
    },
    stack: {
      metaTitle: 'Bürgerrat-Software selbst hosten mit Docker Compose',
      metaDescription:
        'Citizens und Polis mit Docker Compose auf dem eigenen Server: ein Open-Source-Stack für Deliberation, vom Bürgerrat bis zur öffentlichen Abstimmung, hinter Ihrem Reverse-Proxy.',
      eyebrow: 'Self-Hosting',
      h1: "Citizens oder Polis installieren",
      lede: 'Citizens und Polis laufen jeweils mit Docker Compose auf einem Server, den Sie kontrollieren, hinter Ihrem eigenen Reverse-Proxy. Es sind zwei getrennte Programme, verbunden durch eine Brücke in nur eine Richtung. Sie können also das eine, das andere oder beide betreiben.',
      note: 'Es gibt kein gemeinsames Installationspaket. Citizens und Polis haben eigene Compose-Dateien und werden getrennt installiert; die Brücke zwischen ihnen ist eine Einstellung, kein dritter Dienst.',
      archTitle: 'Wie die Teile zusammenspielen',
      arch: {
        phones: 'Tischtelefone',
        proxy: 'Ihr Reverse-Proxy',
        proxyNote: 'HTTPS endet hier',
        citizens: 'Citizens',
        citizensNote: 'ein Container',
        bridge: 'Freigegebene Aussagen, nur Text',
        polis: 'Polis',
        polisNote: 'vier Dienste',
        voters: 'Browser der Abstimmenden',
      },
      featuresTitle: 'Was wo läuft',
      features: [
        { title: 'Citizens: ein Container', text: 'Citizens hat eine eigene Anmeldung, eine eigene Datenbank und eine eigene Seite für Organisierende und lauscht nur auf der Loopback-Adresse. Der Ausgangswert sind 4 GB RAM, 2 vCPU und 20 GB Speicherplatz.' },
        { title: 'Polis: vier Dienste', text: 'Der API-Server, der Mathematik-Dienst, PostgreSQL und ein Dateiserver für die Web-Clients. Ihre Speicherlimits summieren sich auf etwa 1,7 GB.' },
        { title: 'Eine Brücke in eine Richtung', text: 'Citizens ruft Polis mit einem API-Schlüssel auf, um aus freigegebenen Aussagen eine Konversation anzulegen. Polis ruft Citizens nie auf.' },
        { title: 'Ihr Reverse-Proxy', text: 'Keines der beiden Programme kümmert sich selbst um HTTPS. Die Dokumentation enthält funktionierende Beispiele für nginx und Caddy.' },
        { title: 'Optional: KI im eigenen Haus', text: 'Nutzen Sie Vosk oder Ihren eigenen Whisper-Server für die Transkription und einen selbst gehosteten Modell-Endpunkt für die Auswertung, dann verlässt keine Aufnahme und kein Transkript Ihre Infrastruktur.' },
      ],
      sections: [
        {
          title: 'Bevor Sie echte Daten darauf speichern',
          paragraphs: [
            'Planen Sie zuerst die Backups. Das Deployment-Kit von Polis erstellt keine Backups für Sie, richten Sie also eigene Datenbank-Dumps ein. Für Citizens erklärt die Dokumentation, was zu sichern ist, einschließlich des Geheimnisses, mit dem gespeicherte Schlüssel verschlüsselt werden.',
            'Proben Sie einen Bürgerrat mit den echten Telefonen und im echten Netz, und lesen Sie, was jeder Anbieter erhält, bevor Sie einen Dienst für Transkription oder Auswertung wählen.',
          ],
        },
      ],
      docs: [
        { label: 'Anforderungen', text: 'Servergröße, Netz und Telefone.' },
        { label: 'Citizens mit Docker Compose installieren', text: 'Reverse-Proxy, erster Start und Konten.' },
        { label: 'Konfigurationsreferenz', text: 'Alle Umgebungsvariablen.' },
        { label: 'Backups und Wiederherstellung', text: 'Was zu sichern ist und wie Sie es wiederherstellen.' },
        { label: 'Updates und Releases', text: 'Der Wechsel auf eine neue Version.' },
        { label: 'Fehlerbehebung', text: 'Was zu prüfen ist, wenn etwas nicht funktioniert.' },
        { label: 'Polis bereitstellen', text: 'Das Kit zum Selbsthosten: bauen, starten, erreichbar machen und aktualisieren.' },
        { label: 'Citizens mit Polis verbinden', text: 'Die Brücke und ihren API-Schlüssel einrichten.' },
        { label: 'Architektur', text: 'Wie Citizens im Inneren aufgebaut ist.' },
      ],
      faq: [
        { q: 'Können wir nur Citizens oder nur Polis betreiben?', a: 'Ja. Jedes funktioniert für sich. Die Brücke ist optional.' },
        { q: 'Telefoniert irgendetwas nach Hause?', a: 'Eine frische Citizens-Installation sendet nirgendwohin etwas. Daten gehen nur an die Dienste für Transkription, Auswertung oder Polis, die eine Administratorin oder ein Administrator einrichtet. Wird ein eingebautes Vosk-Sprachmodell installiert, wird die Modelldatei von ihrem Host heruntergeladen.' },
        { q: 'Brauchen wir Nextcloud?', a: 'Nein. Nextcloud ist die eine Möglichkeit, Citizens zu betreiben, Docker Compose die andere.' },
        { q: 'Wer ist für die Daten verantwortlich?', a: 'Sie. Selbst hosten heißt: Aufnahmen, Transkripte und Stimmen liegen auf Ihrem Server und unterliegen Ihren eigenen Datenschutzregelungen.' },
      ],
    },
    polis: {
      metaTitle: 'Polis: Open-Source-Software für Online-Konsultation und Meinungsbilder',
      metaDescription:
        'Ein selbst hostbares Open-Source-Polis für Bürgerräte: Abstimmung über kurze Aussagen, Meinungsgruppen und Konsens. Basiert auf Polis und PolisOrbis, AGPL-3.0.',
      eyebrow: 'Polis',
      h1: 'Polis, angepasst für Bürgerräte',
      lede: "Starten Sie eine eigene Befragung oder übernehmen Sie Vorschläge aus einer Citizens-Versammlung. Teilnehmende können zustimmen, ablehnen, überspringen oder selbst eine Aussage einreichen. Die Auswertung zeigt, worin sich verschiedene Gruppen einig sind und wo ihre Ansichten auseinandergehen.",
      note: '',
      featuresTitle: 'Was wir geändert haben',
      features: [
        { title: 'Einfachere Seiten für Organisierende', text: 'Eine Kartenliste der Konversationen und für jede drei Bereiche: Einrichten, Moderieren und Ergebnisse.' },
        { title: 'Optional: Entwürfe mit KI', text: 'Organisierende können ein Modell Aussagen entwerfen lassen und prüfen und bearbeiten sie anschließend. Die Funktion ist ausgeschaltet, bis ein Anbieter eingerichtet ist.' },
        { title: 'Ein Deployment-Kit', text: 'Skripte, um eine Instanz auf dem eigenen Server zu bauen, zu starten, erreichbar zu machen und zu aktualisieren.' },
      ],
      stepsTitle: 'Eine Konsultation, Schritt für Schritt',
      steps: [
        { title: 'Die Aussagen kommen herein', text: 'Freigegebene Erkenntnisse aus einem Bürgerrat mit Citizens kommen als kurze Aussagen an. Sie können auch eine CSV-Datei hochladen, eine Liste einfügen oder ein Modell Entwürfe schreiben lassen, die Sie anschließend prüfen.' },
        { title: 'Die Menschen stimmen ab', text: 'Auf dem Telefon wischen Sie nach rechts, um zuzustimmen, und nach links, um abzulehnen, oder Sie überspringen die Aussage. Alle mit dem Link können teilnehmen.' },
        { title: 'Die Menschen ergänzen eigene Aussagen', text: 'Teilnehmende können neue Aussagen schreiben. Die Organisatorin oder der Organisator moderiert, was in die Konversation aufgenommen wird.' },
        { title: 'Meinungsgruppen werden sichtbar', text: 'Die Mathematik fasst Menschen zusammen, die ähnlich abgestimmt haben, und ermittelt die Aussagen, die die Gruppen verbinden, und jene, die sie trennen.' },
        { title: 'Ein Bericht, den alle lesen können', text: 'Zuerst eine Zusammenfassung mit dem stärksten Konsens und der umstrittensten Aussage, dann jede Aussage als Balken je Meinungsgruppe und eine Karte der Gruppen.' },
      ],
      sections: [
        {
          title: 'Ehre, wem Ehre gebührt',
          paragraphs: [
            '<a href="https://github.com/compdemocracy/polis" rel="noopener">Polis</a> wurde vom Computational Democracy Project entwickelt. Der italienische Verein Copernicani pflegt <a href="https://gitlab.com/copernicani/polisorbis/codebase" rel="noopener">PolisOrbis</a>, einen Fork davon. Unsere Version, Citizen-polis-orbis, geht von PolisOrbis 1.5.0 aus.',
            'Die Mathematik, das Datenmodell und die API stammen von ihnen, und ihre Urheberrechtsvermerke bleiben in den Dateien, die sie geschrieben haben. Neu gebaut haben wir, was um diese Engine herum liegt: die Abstimmungsseite, die Seiten für Organisierende, den Bericht, das Deployment und den Weg, auf dem Aussagen hineinkommen. Dies ist ein unabhängiger Fork, nicht das ursprüngliche Polis.',
          ],
        },
        {
          title: 'Was es noch nicht kann',
          paragraphs: [
            'Die Polis-Ergebnisse fließen nicht automatisch in den Citizens-Bericht zurück. Heute werden beide nebeneinander gelesen.',
          ],
        },
      ],
      docs: [
        { label: 'Polis im Überblick', text: 'Was es ist, woher es stammt und was der Fork ändert.' },
        { label: 'Eine Konsultation durchführen', text: 'Für Organisierende: von den Aussagen zu den Ergebnissen.' },
        { label: 'Citizens + Polis', text: 'Wie die Brücke zwischen beiden funktioniert.' },
        { label: 'Polis bereitstellen', text: 'Das Kit zum Selbsthosten und seine Warnhinweise.' },
        { label: 'Datenschutz', text: 'Was Polis über die Abstimmenden speichert.' },
      ],
      faq: [
        { q: 'Können wir es ohne Citizens nutzen?', a: 'Ja. Sie können eine Konsultation durchführen, indem Sie die Aussagen selbst schreiben oder hochladen.' },
        { q: 'Können wir es selbst hosten?', a: 'Ja. Es steht unter der AGPL-3.0 und bringt ein Deployment-Kit mit. Richten Sie eigene Backups ein: Das Kit erstellt keine.' },
      ],
    },
    movements: {
      metaTitle: 'Werkzeuge für Plenum und Versammlung in Bewegungen und Kollektiven',
      metaDescription:
        'Open-Source-Werkzeuge für Bewegungen, Kollektive und Vereine: das Plenum mit den Telefonen im Raum aufzeichnen, in kleine Tische aufteilen, damit alle zu Wort kommen, und die Erkenntnisse zurückbringen. Selbst gehostet, AGPL-3.0.',
      eyebrow: 'Für Bewegungen',
      h1: 'Vom Plenum an die Tische und zurück',
      lede: 'Bewegungen, Kollektive und Vereine entscheiden längst im Plenum. Citizens zeichnet ein Plenum mit den Telefonen im Raum auf, lässt Sie in kleine Tische aufteilen, wenn alle zu Wort kommen sollen, und bringt das, was an den Tischen gesagt wurde, zurück in die ganze Gruppe.',
      note: '',
      featuresTitle: 'Warum es zu einer Bewegung passt',
      features: [],
      stepsTitle: 'Sich in einer größeren Gruppe ein gemeinsames Bild machen',
      steps: [
        { title: 'Beginnen Sie mit dem Plenum, das Sie ohnehin abhalten', text: 'Mehrere Telefone im Raum zeichnen eine Diskussion auf, und ihre Transkripte werden zu einem einzigen zusammengeführt. Im Plenum kommen allerdings nur wenige zu Wort.' },
        { title: 'In kleine Tische aufteilen', text: 'Dieselben Menschen wechseln an Tische mit jeweils einer Handvoll Personen, mit einem Telefon pro Tisch und derselben Frage.' },
        { title: 'Gemeinsam einordnen, was gesagt wurde', text: 'Jeder Tisch erhält seine Zusammenfassung, und tischübergreifende Erkenntnisse zeigen, was überall zur Sprache kam und was nur ein Tisch gesagt hat. Jemand aus der Gruppe prüft sie, bevor sie gelten.' },
        { title: 'Zurück ins Plenum und darüber hinaus', text: 'Lesen Sie den Bericht auf den Telefonen im Raum und entscheiden Sie gemeinsam, oder senden Sie die Aussagen an Polis, damit auch diejenigen abstimmen können, die nicht dabei waren.' },
      ],
      sections: [
        {
          title: 'Was es nicht kann',
          paragraphs: [
            'Es macht niemanden anonym. Stimmen werden aufgezeichnet. Vereinbaren Sie also in der Gruppe, wie mit den Aufnahmen umgegangen wird, und wählen Sie die Null-Speicherung oder die Transkription auf eigener Hardware, wenn Ihnen das wichtig ist.',
            'Es braucht einen Server, um den sich jemand aus der Gruppe kümmert, und Transkription und Auswertung brauchen entweder einen Anbieter oder eigene Hardware. Citizens befindet sich in der Beta-Phase: Proben Sie vor einem Treffen, auf das es ankommt.',
          ],
        },
      ],
      docs: [
        { label: 'Der erste Bürgerrat in 15 Minuten', text: 'Von einer neuen Sitzung bis zum veröffentlichten Bericht.' },
        { label: 'Konzepte und Aufnahmemodi', text: 'Sitzungen, Tische, Aufnahmegeräte und die Modi Live, Unabhängig und Plenum.' },
        { label: 'Einwilligung und Hinweistext', text: 'Was den Menschen mitgeteilt wird und wie die Einwilligung festgehalten wird.' },
        { label: 'Mit Docker Compose installieren', text: 'Citizens auf dem eigenen Server betreiben, ohne Nextcloud.' },
        { label: 'Anbieter und was den Server verlässt', text: 'Was ein Dienst für Transkription oder Auswertung erhält.' },
      ],
      faq: [
        { q: 'Was kostet es?', a: 'Die Software ist frei unter der AGPL-3.0. Sie zahlen für einen Server und, nur wenn Sie sich dafür entscheiden, für Transkription oder Auswertung in der Cloud.' },
        { q: 'Brauchen wir Internet im Raum?', a: 'Die Telefone müssen Ihren Server erreichen, um beizutreten und hochzuladen. Sie zeichnen zuerst lokal auf, sodass bei schwacher Verbindung während der Diskussion kein Audio verloren geht.' },
        { q: 'Wer hat die Aufnahmen?', a: 'Wer Ihren Server betreibt. Bei Null-Speicherung werden Audio und Transkripte gelöscht, sobald der Bericht geschrieben ist, und nur der Bericht bleibt erhalten.' },
        { q: 'Können wir es nur für ein Plenum nutzen?', a: 'Ja. Der Plenumsmodus zeichnet einen Raum mit mehreren Telefonen auf und liefert ein zusammengeführtes Transkript und die Erkenntnisse daraus.' },
      ],
    },
  },
};
export default de;
