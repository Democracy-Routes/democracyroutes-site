// Product landing pages. English is the reference: the other language files in this
// folder must have the same shape, the same number of items in every list, and the same
// order (docs links are matched by position with src/data/landing.ts).
// `html` strings may contain <strong>, <em>, <code> and <a href> to external sites.
export default {
  slugs: {
    citizens: 'citizens-assembly-software',
    nextcloud: 'nextcloud-citizens-assembly-app',
    stack: 'self-hosted-citizen-assembly-stack',
    polis: 'polis',
    movements: 'assemblies-for-movements',
  },
  nav: { citizens: 'Citizens', polis: 'Polis', stack: 'Self-hosting', nextcloud: 'Nextcloud app', docs: 'Docs', scope: 'Scope', movements: 'For movements' },
  ui: {
    viewDocs: 'Read the docs',
    faqTitle: 'Questions and answers',
    docsTitle: 'In the documentation',
    relatedTitle: 'Keep going',
    footerTools: 'Tools',
    footerMore: 'Project',
    documentation: 'Documentation',
    more: 'More about {name}',
    statusLabel: 'Status',
  },
  pages: {
    citizens: {
      metaTitle: "Open-source citizens' assembly software",
      metaDescription:
        "Citizens is free, open-source software for in-person citizens' assemblies: one phone per table, transcription, evidence-linked findings and a human-reviewed report. Self-hosted, AGPL-3.0.",
      eyebrow: 'Citizens',
      h1: "Open-source citizens' assembly software",
      lede: "Start with a question. Each table records its conversation with a phone, after everyone has given consent. Citizens transcribes the recording and drafts findings. You check the passages behind each finding before it goes in the report.",
      note: 'Citizens is in beta. The pipeline is tested end to end; rehearse on the real phones and the venue network before a high-stakes assembly.',
      featuresTitle: "Phones, recordings and evidence",
      features: [
        { title: 'Recording that survives a bad network', text: 'Audio is saved on the phone before it is uploaded, with checksums and retries, so a weak connection does not lose a discussion.' },
        { title: 'A dead phone does not end a table', text: 'A facilitator can hand a table to another phone. What was already recorded is transcribed and analysed with the rest.' },
        { title: 'Findings you can check', text: 'Every finding cites the transcript passages behind it: speaker, timestamp and exact words. A finding with no evidence is discarded.' },
      ],
      stepsTitle: 'An assembly, step by step',
      steps: [
        { title: 'Plan the sessions', text: 'Write the question for each session and choose how the room works: every table at once, each table on its own schedule, or one plenary.' },
        { title: 'Join with a QR code', text: 'The organiser shows the codes on a phone or a screen, or prints them. Each device scans its code and opens the recorder in the browser. In a plenary one shared code lets every phone in, and a phone that has joined can show the code to the next one.' },
        { title: 'Consent comes first', text: 'Before anything is recorded, the phone explains what happens to the audio and each person registers their consent, on the table phone or on their own.' },
        { title: 'Record at tables or in plenary', text: 'One phone per table, or several phones around one plenary whose transcripts are merged into one. Each phone keeps a local copy until the upload is confirmed.' },
        { title: 'Follow the room live', text: 'The organiser sees every table: connection, upload and battery. If a phone dies, the table carries on with another one and nothing already recorded is lost.' },
        { title: 'From words to findings', text: 'Recordings become transcripts with speakers and timestamps, then per-table summaries and cross-table findings. Every finding points to the exact words behind it.' },
        { title: 'A person reviews', text: 'Findings are drafts until the organiser approves, edits or rejects each one.' },
        { title: 'Report and next step', text: 'Export the report as PDF, Markdown or JSON, publish it back to the phones in the room, and send the approved statements to Polis for a wider vote.' },
      ],
      sections: [
        {
          title: 'Transcription on your terms',
          paragraphs: [
            'Citizens supports four transcription engines, and two of them run entirely on your own hardware: Vosk, which can run inside the app itself, and a Whisper server you host. Deepgram and Mistral are available if you prefer a cloud service.',
            'Nothing leaves your server until an administrator configures a provider. The analysis step receives transcript text only, never audio, and names listed for the assembly are replaced with pseudonyms first.',
          ],
        },
        {
          title: 'Why open source and self-hosted',
          paragraphs: [
            "Public participation should not depend on handing citizens' words to a platform. Because Citizens is released under the AGPL-3.0, an institution can read the code, run it on its own server and keep the recordings, transcripts and reports there.",
          ],
        },
      ],
      docs: [
        { label: 'First assembly in 15 minutes', text: 'Create a session, join phones, record, review and publish.' },
        { label: 'Running an assembly', text: 'What to do before, during and after the day.' },
        { label: 'Consent and the notice', text: 'What participants are told and how consent is recorded.' },
        { label: 'Providers and what leaves the server', text: 'Exactly what each transcription or analysis provider receives.' },
        { label: 'Reports', text: 'What the report contains and the formats it exports to.' },
      ],
      faq: [
        { q: 'Is Citizens free?', a: 'Yes. It is open source under the AGPL-3.0 and has no licence fee. You pay for your own server and, if you choose cloud transcription or analysis, for those providers.' },
        { q: 'Does the audio leave our server?', a: 'Only if an administrator configures a cloud transcription engine. With Vosk or a self-hosted Whisper server, recordings never leave your infrastructure.' },
        { q: 'Does AI write the report?', a: 'AI drafts the summaries and findings. An organiser reviews them, and only approved findings are presented as findings in the report.' },
        { q: 'Which languages does it work in?', a: 'The recorder and the consent screen that participants see are available in English and Italian today, and are shown in the language of the assembly. The languages you can transcribe depend on the engine you choose.' },
        { q: 'How big a server do we need?', a: 'The documented baseline is 4 GB of RAM, 2 vCPU and 20 GB of disk with cloud speech-to-text or small local models, and 8 GB of RAM and 4 vCPU with large local models.' },
      ],
    },
    nextcloud: {
      metaTitle: "Nextcloud app for citizens' assemblies",
      metaDescription:
        "Citizens runs as a Nextcloud ExApp: record and analyse in-person citizens' assemblies next to the files and accounts you already have. Open source, AGPL-3.0. App Store listing pending.",
      eyebrow: 'Citizens for Nextcloud',
      h1: "Citizens' assemblies inside your Nextcloud",
      lede: 'Citizens runs as a Nextcloud ExApp: a container next to your Nextcloud, opened from the top menu. If your organisation already trusts Nextcloud with its files, you can add assemblies without adding another platform.',
      note: '<strong>Available today:</strong> install from the published container image with one <code>occ</code> command. <strong>Pending:</strong> the listing in the Nextcloud App Store, which will add one-click install.',
      featuresTitle: 'What you get',
      features: [
        { title: 'In the Nextcloud menu', text: 'Once installed, Citizens appears in the top menu, and organisers use the Nextcloud account they already have.' },
        { title: 'Beside Nextcloud, not inside your files', text: "The app runs in its own container, managed by Nextcloud's AppAPI. Audio, transcripts and reports stay in the app's own storage, never in users' Nextcloud files." },
        { title: 'No accounts for participants', text: 'Table phones join by scanning a QR code. The people in the room do not need a Nextcloud account.' },
        { title: 'The same app as standalone', text: 'It is the same container image that runs on its own with Docker Compose, with the same recording, transcription, review and reporting.' },
      ],
      stepsTitle: 'Install it today',
      steps: [
        { title: 'Check the requirements', text: 'Nextcloud 32 or newer, the AppAPI app enabled with a deploy daemon (Docker Socket Proxy or HaRP), and HTTPS on the public address.' },
        { title: 'Register the app', text: "One occ command registers Citizens from its info.xml. AppAPI pulls the image, starts the container and enables the app." },
        { title: 'Give it memory', text: 'AppAPI sets no memory limit by default. The documentation gives the container 2 GB for a real assembly.' },
        { title: 'Configure providers', text: 'Open Citizens, go to Settings and add a transcription engine and an analysis endpoint. Until you do, the app records but sends nothing anywhere.' },
      ],
      sections: [
        {
          title: 'Who it is for',
          paragraphs: [
            'Municipalities, universities and associations that already run Nextcloud and want deliberation tools under the same roof, with the same administrators and the same server.',
            'Hosting providers and IT teams that offer Nextcloud to public bodies and want an assembly tool they can install and update like any other app.',
          ],
        },
      ],
      docs: [
        { label: 'Requirements', text: 'Server, network and phone requirements for both install modes.' },
        { label: 'Install as a Nextcloud ExApp', text: 'Deploy daemon, registration, memory and checks, step by step.' },
        { label: 'Updates and releases', text: 'How to move to a new version.' },
        { label: 'Troubleshooting', text: 'What to check when something does not start or connect.' },
      ],
      faq: [
        { q: 'Is Citizens in the Nextcloud App Store?', a: 'Not yet. Publication is pending. Until then you install it from the command line with the published image, which the documentation covers step by step.' },
        { q: 'Which Nextcloud versions are supported?', a: 'Nextcloud 32 or newer, with the AppAPI app and a deploy daemon. Both Docker Socket Proxy and HaRP daemons work.' },
        { q: 'Are recordings stored in Nextcloud Files?', a: "No. Audio, transcripts, findings and reports stay in the app's own storage on your server." },
        { q: 'Do participants need a Nextcloud account?', a: 'No. Table phones join by scanning a QR code. Only organisers sign in.' },
        { q: 'Can we use Citizens without Nextcloud?', a: 'Yes. The same app runs on its own as a single Docker container with its own accounts.' },
      ],
    },
    stack: {
      metaTitle: "Self-hosted citizens' assembly stack with Docker Compose",
      metaDescription:
        'Run Citizens and Polis on your own server with Docker Compose: an open-source deliberation stack from the assembly room to the public vote, behind your own reverse proxy.',
      eyebrow: 'Self-hosting',
      h1: "Install Citizens or Polis",
      lede: 'Citizens and Polis each run from Docker Compose on a server you control, behind your own reverse proxy. They are two separate programs joined by a one-way bridge, so you can run one, the other, or both.',
      note: 'This is not a single bundled installer. Citizens and Polis have their own Compose files and are installed separately; the bridge between them is a setting, not a third service.',
      archTitle: 'How the pieces fit',
      arch: {
        phones: 'Table phones',
        proxy: 'Your reverse proxy',
        proxyNote: 'HTTPS ends here',
        citizens: 'Citizens',
        citizensNote: 'one container',
        bridge: 'Approved statements, text only',
        polis: 'Polis',
        polisNote: 'four services',
        voters: "Voters' browsers",
      },
      featuresTitle: 'What runs where',
      features: [
        { title: 'Citizens: one container', text: 'It has its own sign-in, its own database and its own organiser page, and listens on the loopback address only. The baseline is 4 GB of RAM, 2 vCPU and 20 GB of disk.' },
        { title: 'Polis: four services', text: 'The API server, the maths service, PostgreSQL and a file server for the web clients. Their memory caps add up to about 1.7 GB.' },
        { title: 'A one-way bridge', text: 'Citizens calls Polis with an API key to create a conversation from approved statements. Polis never calls Citizens.' },
        { title: 'Your reverse proxy', text: 'Neither program handles HTTPS itself. The documentation has working examples for nginx and Caddy.' },
        { title: 'Optional: keep AI in-house', text: 'Use Vosk or your own Whisper server for transcription and a self-hosted model endpoint for analysis, and no recording or transcript leaves your infrastructure.' },
      ],
      sections: [
        {
          title: 'Before you put real data on it',
          paragraphs: [
            'Plan backups first. The Polis deployment kit does not make backups for you, so arrange your own database dumps. For Citizens, the documentation explains what to back up, including the secret that encrypts stored keys.',
            'Rehearse an assembly on the real phones and network, and read what each provider receives before you choose a transcription or analysis service.',
          ],
        },
      ],
      docs: [
        { label: 'Requirements', text: 'Server size, network and phones.' },
        { label: 'Install Citizens with Docker Compose', text: 'Reverse proxy, first start and accounts.' },
        { label: 'Configuration reference', text: 'Every environment variable.' },
        { label: 'Backups and restore', text: 'What to back up and how to restore it.' },
        { label: 'Updates and releases', text: 'Moving to a new version.' },
        { label: 'Troubleshooting', text: 'What to check when something fails.' },
        { label: 'Deploy Polis', text: 'The self-hosting kit: build, start, expose and upgrade.' },
        { label: 'Connect Citizens to Polis', text: 'Setting up the bridge and its API key.' },
        { label: 'Architecture', text: 'How Citizens is built inside.' },
      ],
      faq: [
        { q: 'Can we run only Citizens, or only Polis?', a: 'Yes. Each works alone. The bridge is optional.' },
        { q: 'Does anything call home?', a: 'A fresh Citizens install sends nothing anywhere. Data leaves only for the transcription, analysis or Polis services an administrator configures. Installing a built-in Vosk language model downloads the model file from its host.' },
        { q: 'Do we need Nextcloud?', a: 'No. Nextcloud is one way to run Citizens; Docker Compose is the other.' },
        { q: 'Who is responsible for the data?', a: 'You are. Self-hosting means the recordings, transcripts and votes sit on your server under your own data-protection arrangements.' },
      ],
    },
    polis: {
      metaTitle: 'Polis: open-source online consultation and opinion mapping',
      metaDescription:
        "A self-hostable, open-source Polis adapted for citizens' assemblies: people vote on short statements and the maths maps opinion groups and consensus. Based on Polis and PolisOrbis, AGPL-3.0.",
      eyebrow: 'Polis',
      h1: "Polis, adapted for citizens' assemblies",
      lede: "Run a consultation on its own or start with proposals from a Citizens assembly. Participants can agree, disagree, pass or write a statement of their own. The results show where groups of voters agree and where their views differ.",
      note: '',
      featuresTitle: 'What we changed',
      features: [
        { title: 'Simpler organiser pages', text: 'A card list of conversations and three sections for each: set up, moderate and results.' },
        { title: 'Optional AI drafting', text: 'An organiser can ask a model to draft statements, then reviews and edits them. It is off until a provider is configured.' },
        { title: 'A deployment kit', text: 'Scripts to build, start, expose and upgrade an instance on your own server.' },
      ],
      stepsTitle: 'A consultation, step by step',
      steps: [
        { title: 'Statements come in', text: 'Approved findings arrive from a Citizens assembly as short statements. You can also upload a CSV, paste a list, or ask a model for drafts that you then review.' },
        { title: 'People vote', text: 'On a phone, swipe right to agree and left to disagree, or pass. Anyone with the link can take part.' },
        { title: 'People add their own', text: 'Participants can write new statements. The organiser moderates what joins the conversation.' },
        { title: 'Opinion groups appear', text: 'The maths groups people who voted alike and finds the statements that unite the groups and those that divide them.' },
        { title: 'A report anyone can read', text: 'A summary first, with the strongest consensus and the most divisive statement, then each statement as bars per opinion group and a map of the groups.' },
      ],
      sections: [
        {
          title: 'Credit where it is due',
          paragraphs: [
            '<a href="https://github.com/compdemocracy/polis" rel="noopener">Polis</a> was created by the Computational Democracy Project. The Italian association Copernicani maintains <a href="https://gitlab.com/copernicani/polisorbis/codebase" rel="noopener">PolisOrbis</a>, a fork of it. Our version, Citizen-polis-orbis, starts from PolisOrbis 1.5.0.',
            'The maths, the data model and the API are theirs, and their copyright notices stay in the files they wrote. What we rebuilt is around that engine: the voting page, the organiser pages, the report, the deployment and the way statements get in. This is an independent fork, not the original Polis.',
          ],
        },
        {
          title: 'What it does not do yet',
          paragraphs: [
            'Polis results do not flow back into the Citizens report automatically. Today the two are read side by side.',
          ],
        },
      ],
      docs: [
        { label: 'Polis overview', text: 'What it is, its lineage and what the fork changes.' },
        { label: 'Running a consultation', text: 'For organisers: from statements to results.' },
        { label: 'Citizens + Polis', text: 'How the bridge between the two works.' },
        { label: 'Deploy Polis', text: 'The self-hosting kit and its warnings.' },
        { label: 'Privacy', text: 'What Polis stores about voters.' },
      ],
      faq: [
        { q: 'Can we use it without Citizens?', a: 'Yes. You can run a consultation by writing or uploading the statements yourself.' },
        { q: 'Can we host it ourselves?', a: 'Yes. It is AGPL-3.0 and comes with a deployment kit. Arrange your own backups: the kit does not make them.' },
      ],
    },
    movements: {
      metaTitle: 'Assembly tools for movements and collectives',
      metaDescription:
        'Open-source tools for movements, collectives and associations: record a plenary with the phones in the room, split into small tables so everyone speaks, and bring the findings back. Self-hosted, AGPL-3.0.',
      eyebrow: 'For movements',
      h1: 'From the plenary to the tables, and back',
      lede: 'Movements, collectives and associations already decide in plenaries. Citizens records a plenary with the phones in the room, lets you split into small tables when you want everyone to speak, and brings what the tables said back to the whole group.',
      note: '',
      featuresTitle: 'Why it fits a movement',
      features: [],
      stepsTitle: 'Sensemaking in a larger group',
      steps: [
        { title: 'Start from the plenary you already hold', text: 'Several phones around the room record one discussion, and their transcripts are merged into one. In a plenary, though, only a few people get to speak.' },
        { title: 'Split into small tables', text: 'The same people move to tables of a handful each, with one phone per table and the same question.' },
        { title: 'Make sense of it together', text: 'Each table gets its summary, and cross-table findings show what came up everywhere and what only one table said. Someone from the group reviews them before they count.' },
        { title: 'Back to the plenary, and beyond', text: 'Read the report on the phones in the room and decide together, or send the statements to Polis so the people who were not there can vote too.' },
      ],
      sections: [
        {
          title: 'What it does not do',
          paragraphs: [
            'It does not make anyone anonymous. Voices are recorded, so agree in the group how recordings are handled, and choose zero retention or transcription on your own hardware if that matters to you.',
            'It needs a server that someone in the group looks after, and transcription and analysis need either a provider or your own hardware. Citizens is in beta: rehearse before a meeting that matters.',
          ],
        },
      ],
      docs: [
        { label: 'First assembly in 15 minutes', text: 'From a new session to a published report.' },
        { label: 'Concepts and recording modes', text: 'Sessions, tables, recorders, and the live, independent and plenary modes.' },
        { label: 'Consent and the notice', text: 'What people are told and how consent is recorded.' },
        { label: 'Install with Docker Compose', text: 'Running Citizens on your own server, without Nextcloud.' },
        { label: 'Providers and what leaves the server', text: 'What a transcription or analysis service receives.' },
      ],
      faq: [
        { q: 'What does it cost?', a: 'The software is free under the AGPL-3.0. You pay for a server and, only if you choose them, for cloud transcription or analysis.' },
        { q: 'Do we need internet in the room?', a: 'Phones need to reach your server to join and to upload. They record locally first, so a weak connection during the discussion does not lose audio.' },
        { q: 'Who has the recordings?', a: 'Whoever runs your server. With zero retention, the audio and transcripts are deleted once the report is written and only the report is kept.' },
        { q: 'Can we use it for a plenary only?', a: 'Yes. Plenary mode records one room with several phones and produces one merged transcript and its findings.' },
      ],
    },
  },
};