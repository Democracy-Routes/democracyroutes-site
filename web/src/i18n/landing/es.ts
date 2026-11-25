import type en from './en';

const es: typeof en = {
  slugs: {
    citizens: 'software-asambleas-ciudadanas',
    nextcloud: 'app-nextcloud-asambleas-ciudadanas',
    stack: 'asambleas-ciudadanas-autoalojado',
    polis: 'polis',
    movements: 'asambleas-para-movimientos',
  },
  nav: { citizens: 'Citizens', polis: 'Polis', stack: 'Autoalojamiento', nextcloud: 'App de Nextcloud', docs: 'Documentación', scope: 'Alcance', movements: 'Para movimientos' },
  ui: {
    viewDocs: 'Leer la documentación',
    faqTitle: 'Preguntas y respuestas',
    docsTitle: 'En la documentación',
    relatedTitle: 'Sigue leyendo',
    footerTools: 'Herramientas',
    footerMore: 'Proyecto',
    documentation: 'Documentación',
    more: 'Más sobre {name}',
    statusLabel: 'Estado',
  },
  pages: {
    citizens: {
      metaTitle: 'Software de código abierto para asambleas ciudadanas',
      metaDescription:
        'Citizens, software libre para asambleas ciudadanas presenciales: un teléfono por mesa, transcripción, conclusiones con evidencias e informe revisado. Autoalojado, AGPL-3.0.',
      eyebrow: 'Citizens',
      h1: 'Software de código abierto para asambleas ciudadanas',
      lede: "Empieza por una pregunta. En cada mesa, un teléfono graba la conversación tras recoger el consentimiento de todos. Citizens la transcribe y redacta unas conclusiones provisionales. Puedes verificar los pasajes que respaldan cada conclusión antes de incluirla en el informe.",
      note: 'Citizens está en fase beta. El proceso está probado de principio a fin; antes de una asamblea en la que haya mucho en juego, haz un ensayo con los teléfonos reales y con la red del lugar.',
      featuresTitle: "Teléfonos, grabaciones y verificación",
      features: [
        { title: 'Una grabación que resiste una mala red', text: 'El audio se guarda en el teléfono antes de subirse, con sumas de comprobación y reintentos, de modo que una conexión débil no hace que se pierda un debate.' },
        { title: 'Un teléfono sin batería no acaba con una mesa', text: 'Una persona facilitadora puede pasar la mesa a otro teléfono. Lo que ya estaba grabado se transcribe y se analiza con el resto.' },
        { title: 'Conclusiones que puedes comprobar', text: 'Cada conclusión cita los pasajes de la transcripción que la sustentan: quién habla, en qué momento y con qué palabras exactas. Una conclusión sin evidencias se descarta.' },
      ],
      stepsTitle: 'Una asamblea, paso a paso',
      steps: [
        { title: 'Planificar las sesiones', text: 'Escribe la pregunta de cada sesión y elige cómo trabaja la sala: todas las mesas a la vez, cada mesa a su ritmo o un único plenario.' },
        { title: 'Entrar con un código QR', text: 'Quien organiza muestra los códigos en un teléfono o en una pantalla, o los imprime. Cada dispositivo escanea su código y abre la grabadora en el navegador. En un plenario, un único código compartido da acceso a todos los teléfonos, y un teléfono que ya ha entrado puede mostrarle el código al siguiente.' },
        { title: 'Primero, el consentimiento', text: 'Antes de que se grabe nada, el teléfono explica qué ocurre con el audio y cada persona registra su consentimiento, en el teléfono de la mesa o en el suyo.' },
        { title: 'Grabar en mesas o en plenario', text: 'Un teléfono por mesa, o varios teléfonos repartidos por un mismo plenario, cuyas transcripciones se fusionan en una sola. Cada teléfono conserva una copia local hasta que se confirma la subida.' },
        { title: 'Seguir la sala en directo', text: 'Quien organiza ve todas las mesas: conexión, subida y batería. Si un teléfono se queda sin batería, la mesa sigue con otro y no se pierde nada de lo ya grabado.' },
        { title: 'De las palabras a las conclusiones', text: 'Las grabaciones se convierten en transcripciones que indican quién habla y en qué momento, y después en resúmenes por mesa y conclusiones transversales. Cada conclusión remite a las palabras exactas que la sustentan.' },
        { title: 'Una persona revisa', text: 'Las conclusiones son borradores hasta que quien organiza aprueba, edita o rechaza cada una.' },
        { title: 'El informe y el paso siguiente', text: 'Exporta el informe en PDF, Markdown o JSON, publícalo en los teléfonos de la sala y envía las afirmaciones aprobadas a Polis para una votación más amplia.' },
      ],
      sections: [
        {
          title: 'La transcripción, en tus condiciones',
          paragraphs: [
            'Citizens admite cuatro motores de transcripción, y dos de ellos funcionan íntegramente en tu propio hardware: Vosk, que puede ejecutarse dentro de la propia aplicación, y un servidor Whisper alojado por ti. Deepgram y Mistral están disponibles si prefieres un servicio en la nube.',
            'Nada sale de tu servidor hasta que una persona administradora configura un proveedor. El paso de análisis recibe únicamente el texto de las transcripciones, nunca el audio, y antes los nombres indicados para la asamblea se sustituyen por seudónimos.',
          ],
        },
        {
          title: 'Por qué de código abierto y autoalojado',
          paragraphs: [
            'La participación pública no debería depender de entregar las palabras de la ciudadanía a una plataforma. Como Citizens se publica bajo la licencia AGPL-3.0, una institución puede leer el código, ejecutarlo en su propio servidor y mantener allí las grabaciones, las transcripciones y los informes.',
          ],
        },
      ],
      docs: [
        { label: 'Tu primera asamblea en 15 minutos', text: 'Crea una sesión, conecta los teléfonos, graba, revisa y publica.' },
        { label: 'Llevar a cabo una asamblea', text: 'Qué hacer antes, durante y después de la jornada.' },
        { label: 'El consentimiento y el aviso', text: 'Qué se les dice a quienes participan y cómo se registra el consentimiento.' },
        { label: 'Proveedores y qué sale del servidor', text: 'Qué recibe exactamente cada proveedor de transcripción o de análisis.' },
        { label: 'Informes', text: 'Qué contiene el informe y en qué formatos se exporta.' },
      ],
      faq: [
        { q: '¿Citizens es gratuito?', a: 'Sí. Es de código abierto bajo la licencia AGPL-3.0 y no tiene coste de licencia. Pagas tu propio servidor y, si eliges transcripción o análisis en la nube, a esos proveedores.' },
        { q: '¿El audio sale de nuestro servidor?', a: 'Solo si una persona administradora configura un motor de transcripción en la nube. Con Vosk o con un servidor Whisper autoalojado, las grabaciones nunca salen de tu infraestructura.' },
        { q: '¿El informe lo escribe la IA?', a: 'La IA redacta los borradores de los resúmenes y las conclusiones. Una persona organizadora los revisa, y solo las conclusiones aprobadas se presentan como conclusiones en el informe.' },
        { q: '¿En qué idiomas funciona?', a: 'La grabadora y la pantalla de consentimiento que ven quienes participan están disponibles hoy en inglés e italiano, y se muestran en el idioma de la asamblea. Los idiomas que puedes transcribir dependen del motor que elijas.' },
        { q: '¿Qué tamaño de servidor necesitamos?', a: 'La referencia documentada es de 4 GB de RAM, 2 vCPU y 20 GB de disco con reconocimiento de voz en la nube o con modelos locales pequeños, y de 8 GB de RAM y 4 vCPU con modelos locales grandes.' },
      ],
    },
    nextcloud: {
      metaTitle: 'App de Nextcloud para asambleas ciudadanas',
      metaDescription:
        'Citizens es una ExApp de Nextcloud: graba y analiza asambleas ciudadanas presenciales junto a tus archivos y cuentas. Código abierto, AGPL-3.0. App Store: pendiente.',
      eyebrow: 'Citizens para Nextcloud',
      h1: 'Asambleas ciudadanas dentro de tu Nextcloud',
      lede: 'Citizens funciona como una ExApp de Nextcloud: un contenedor junto a tu Nextcloud que se abre desde el menú superior. Si tu organización ya confía sus archivos a Nextcloud, puedes sumar las asambleas sin sumar otra plataforma.',
      note: '<strong>Disponible hoy:</strong> se instala desde la imagen de contenedor publicada con un solo comando <code>occ</code>. <strong>Pendiente:</strong> la publicación en la App Store de Nextcloud, que añadirá la instalación con un clic.',
      featuresTitle: 'Qué obtienes',
      features: [
        { title: 'En el menú de Nextcloud', text: 'Una vez instalado, Citizens aparece en el menú superior, y quienes organizan usan la cuenta de Nextcloud que ya tienen.' },
        { title: 'Junto a Nextcloud, no dentro de tus archivos', text: 'La app funciona en su propio contenedor, gestionado por AppAPI de Nextcloud. El audio, las transcripciones y los informes se quedan en el almacenamiento propio de la app, nunca en los archivos de Nextcloud de los usuarios.' },
        { title: 'Sin cuentas para quienes participan', text: 'Los teléfonos de las mesas se conectan escaneando un código QR. Las personas de la sala no necesitan una cuenta de Nextcloud.' },
        { title: 'La misma app que en modo independiente', text: 'Es la misma imagen de contenedor que funciona por sí sola con Docker Compose, con la misma grabación, transcripción, revisión y elaboración de informes.' },
      ],
      stepsTitle: 'Instálalo hoy',
      steps: [
        { title: 'Comprueba los requisitos', text: 'Nextcloud 32 o posterior, la app AppAPI activada con un daemon de despliegue (Docker Socket Proxy o HaRP) y HTTPS en la dirección pública.' },
        { title: 'Registra la app', text: 'Un solo comando occ registra Citizens a partir de su info.xml. AppAPI descarga la imagen, arranca el contenedor y activa la app.' },
        { title: 'Dale memoria', text: 'AppAPI no fija ningún límite de memoria por defecto. La documentación asigna 2 GB al contenedor para una asamblea real.' },
        { title: 'Configura los proveedores', text: 'Abre Citizens, ve a Ajustes y añade un motor de transcripción y un endpoint de análisis. Hasta que lo hagas, la app graba pero no envía nada a ninguna parte.' },
      ],
      sections: [
        {
          title: 'Para quién es',
          paragraphs: [
            'Ayuntamientos, universidades y asociaciones que ya usan Nextcloud y quieren herramientas de deliberación bajo el mismo techo, con las mismas personas administradoras y el mismo servidor.',
            'Proveedores de alojamiento y equipos de informática que ofrecen Nextcloud a organismos públicos y quieren una herramienta para asambleas que puedan instalar y actualizar como cualquier otra app.',
          ],
        },
      ],
      docs: [
        { label: 'Requisitos', text: 'Requisitos de servidor, red y teléfonos para los dos modos de instalación.' },
        { label: 'Instalar como ExApp de Nextcloud', text: 'Daemon de despliegue, registro, memoria y comprobaciones, paso a paso.' },
        { label: 'Actualizaciones y versiones', text: 'Cómo pasar a una versión nueva.' },
        { label: 'Resolución de problemas', text: 'Qué comprobar cuando algo no arranca o no se conecta.' },
      ],
      faq: [
        { q: '¿Citizens está en la App Store de Nextcloud?', a: 'Todavía no. La publicación está pendiente. Hasta entonces se instala desde la línea de comandos con la imagen publicada, algo que la documentación explica paso a paso.' },
        { q: '¿Qué versiones de Nextcloud son compatibles?', a: 'Nextcloud 32 o posterior, con la app AppAPI y un daemon de despliegue. Funcionan tanto los daemons Docker Socket Proxy como HaRP.' },
        { q: '¿Las grabaciones se guardan en los archivos de Nextcloud?', a: 'No. El audio, las transcripciones, las conclusiones y los informes se quedan en el almacenamiento propio de la app, en tu servidor.' },
        { q: '¿Quienes participan necesitan una cuenta de Nextcloud?', a: 'No. Los teléfonos de las mesas se conectan escaneando un código QR. Solo inician sesión quienes organizan.' },
        { q: '¿Podemos usar Citizens sin Nextcloud?', a: 'Sí. La misma app funciona por sí sola como un único contenedor Docker con sus propias cuentas.' },
      ],
    },
    stack: {
      metaTitle: 'Stack autoalojado para asambleas ciudadanas con Docker Compose',
      metaDescription:
        'Ejecuta Citizens y Polis en tu servidor con Docker Compose: un stack de deliberación de código abierto, de la sala de la asamblea al voto público, tras tu proxy inverso.',
      eyebrow: 'Autoalojamiento',
      h1: "Instalar Citizens o Polis",
      lede: 'Citizens y Polis funcionan cada uno con Docker Compose en un servidor que tú controlas, detrás de tu propio proxy inverso. Son dos programas distintos unidos por un puente de un solo sentido, así que puedes usar uno, el otro o los dos.',
      note: 'No es un instalador único que lo incluya todo. Citizens y Polis tienen sus propios archivos de Compose y se instalan por separado; el puente entre ambos es un ajuste, no un tercer servicio.',
      archTitle: 'Cómo encajan las piezas',
      arch: {
        phones: 'Teléfonos de las mesas',
        proxy: 'Tu proxy inverso',
        proxyNote: 'HTTPS termina aquí',
        citizens: 'Citizens',
        citizensNote: 'un contenedor',
        bridge: 'Afirmaciones aprobadas, solo texto',
        polis: 'Polis',
        polisNote: 'cuatro servicios',
        voters: 'Navegadores de quienes votan',
      },
      featuresTitle: 'Qué se ejecuta dónde',
      features: [
        { title: 'Citizens: un contenedor', text: 'Tiene su propio inicio de sesión, su propia base de datos y su propia página de organización, y escucha únicamente en la dirección de loopback. La referencia es de 4 GB de RAM, 2 vCPU y 20 GB de disco.' },
        { title: 'Polis: cuatro servicios', text: 'El servidor de la API, el servicio de cálculo, PostgreSQL y un servidor de archivos para los clientes web. Sus límites de memoria suman alrededor de 1,7 GB.' },
        { title: 'Un puente de un solo sentido', text: 'Citizens llama a Polis con una clave de API para crear una conversación a partir de las afirmaciones aprobadas. Polis nunca llama a Citizens.' },
        { title: 'Tu proxy inverso', text: 'Ninguno de los dos programas gestiona HTTPS por sí mismo. La documentación incluye ejemplos que funcionan para nginx y Caddy.' },
        { title: 'Opcional: la IA, sin salir de casa', text: 'Usa Vosk o tu propio servidor Whisper para la transcripción y un endpoint de modelo autoalojado para el análisis, y ninguna grabación ni transcripción saldrá de tu infraestructura.' },
      ],
      sections: [
        {
          title: 'Antes de poner datos reales',
          paragraphs: [
            'Planifica primero las copias de seguridad. El kit de despliegue de Polis no hace copias de seguridad por ti, así que organiza tus propios volcados de la base de datos. En el caso de Citizens, la documentación explica de qué hay que hacer copia, incluido el secreto que cifra las claves almacenadas.',
            'Ensaya una asamblea con los teléfonos y la red reales, y lee qué recibe cada proveedor antes de elegir un servicio de transcripción o de análisis.',
          ],
        },
      ],
      docs: [
        { label: 'Requisitos', text: 'Tamaño del servidor, red y teléfonos.' },
        { label: 'Instalar Citizens con Docker Compose', text: 'Proxy inverso, primer arranque y cuentas.' },
        { label: 'Referencia de configuración', text: 'Todas las variables de entorno.' },
        { label: 'Copias de seguridad y restauración', text: 'De qué hacer copia y cómo restaurarla.' },
        { label: 'Actualizaciones y versiones', text: 'Cómo pasar a una versión nueva.' },
        { label: 'Resolución de problemas', text: 'Qué comprobar cuando algo falla.' },
        { label: 'Desplegar Polis', text: 'El kit de autoalojamiento: compilar, arrancar, exponer y actualizar.' },
        { label: 'Conectar Citizens con Polis', text: 'Cómo configurar el puente y su clave de API.' },
        { label: 'Arquitectura', text: 'Cómo está construido Citizens por dentro.' },
      ],
      faq: [
        { q: '¿Podemos usar solo Citizens, o solo Polis?', a: 'Sí. Cada uno funciona por separado. El puente es opcional.' },
        { q: '¿Algo envía datos al exterior por su cuenta?', a: 'Un Citizens recién instalado no envía nada a ninguna parte. Los datos solo salen hacia los servicios de transcripción, de análisis o de Polis que configure una persona administradora. Al instalar un modelo de idioma de Vosk integrado, el archivo del modelo se descarga desde el servidor que lo aloja.' },
        { q: '¿Necesitamos Nextcloud?', a: 'No. Nextcloud es una forma de usar Citizens; Docker Compose es la otra.' },
        { q: '¿Quién es responsable de los datos?', a: 'Tú. Autoalojar significa que las grabaciones, las transcripciones y los votos están en tu servidor, bajo tus propias medidas de protección de datos.' },
      ],
    },
    polis: {
      metaTitle: 'Polis: consulta en línea de código abierto y mapa de opiniones',
      metaDescription:
        'Un Polis de código abierto y autoalojable, adaptado a asambleas ciudadanas: se votan afirmaciones breves y los cálculos trazan grupos de opinión y consensos. Basado en Polis y PolisOrbis, AGPL-3.0.',
      eyebrow: 'Polis',
      h1: 'Polis, adaptado a las asambleas ciudadanas',
      lede: "Puedes iniciar una consulta independiente o partir de las propuestas de una asamblea de Citizens. Quienes participen pueden votar a favor, en contra, pasar o escribir otra propuesta. Los resultados muestran en qué coinciden los grupos de votantes y en qué discrepan.",
      note: '',
      featuresTitle: 'Qué hemos cambiado',
      features: [
        { title: 'Páginas de organización más sencillas', text: 'Una lista de conversaciones en forma de tarjetas y tres secciones para cada una: configurar, moderar y resultados.' },
        { title: 'Redacción con IA, opcional', text: 'Una persona organizadora puede pedir a un modelo que redacte un borrador de afirmaciones, que después revisa y edita. Está desactivada hasta que se configura un proveedor.' },
        { title: 'Un kit de despliegue', text: 'Scripts para compilar, arrancar, exponer y actualizar una instancia en tu propio servidor.' },
      ],
      stepsTitle: 'Una consulta, paso a paso',
      steps: [
        { title: 'Llegan las afirmaciones', text: 'Las conclusiones aprobadas llegan de una asamblea con Citizens en forma de afirmaciones breves. También puedes subir un CSV, pegar una lista o pedir a un modelo borradores que después revisas.' },
        { title: 'La gente vota', text: 'En el móvil, desliza a la derecha si estás de acuerdo y a la izquierda si estás en desacuerdo, o pasa. Puede participar cualquiera que tenga el enlace.' },
        { title: 'La gente añade las suyas', text: 'Quienes participan pueden escribir afirmaciones nuevas. Quien organiza modera cuáles se incorporan a la conversación.' },
        { title: 'Aparecen los grupos de opinión', text: 'Los cálculos agrupan a las personas que han votado de forma parecida e identifican las afirmaciones que unen a los grupos y las que los dividen.' },
        { title: 'Un informe que cualquiera puede leer', text: 'Primero un resumen, con el consenso más sólido y la afirmación que más divide; después, cada afirmación como barras por grupo de opinión y un mapa de los grupos.' },
      ],
      sections: [
        {
          title: 'A cada cual lo suyo',
          paragraphs: [
            '<a href="https://github.com/compdemocracy/polis" rel="noopener">Polis</a> fue creado por el Computational Democracy Project. La asociación italiana Copernicani mantiene <a href="https://gitlab.com/copernicani/polisorbis/codebase" rel="noopener">PolisOrbis</a>, un fork de ese proyecto. Nuestra versión, Citizen-polis-orbis, parte de PolisOrbis 1.5.0.',
            'Los cálculos, el modelo de datos y la API son suyos, y sus avisos de copyright permanecen en los archivos que escribieron. Lo que hemos rehecho es lo que rodea a ese motor: la página de votación, las páginas de organización, el informe, el despliegue y la forma en que entran las afirmaciones. Es un fork independiente, no el Polis original.',
          ],
        },
        {
          title: 'Lo que todavía no hace',
          paragraphs: [
            'Los resultados de Polis no se incorporan automáticamente al informe de Citizens. Hoy los dos se leen uno al lado del otro.',
          ],
        },
      ],
      docs: [
        { label: 'Polis en resumen', text: 'Qué es, de dónde viene y qué cambia el fork.' },
        { label: 'Llevar a cabo una consulta', text: 'Para quienes organizan: de las afirmaciones a los resultados.' },
        { label: 'Citizens + Polis', text: 'Cómo funciona el puente entre los dos.' },
        { label: 'Desplegar Polis', text: 'El kit de autoalojamiento y sus advertencias.' },
        { label: 'Privacidad', text: 'Qué guarda Polis sobre quienes votan.' },
      ],
      faq: [
        { q: '¿Podemos usarlo sin Citizens?', a: 'Sí. Puedes llevar a cabo una consulta escribiendo o subiendo tú mismo las afirmaciones.' },
        { q: '¿Podemos alojarlo nosotros?', a: 'Sí. Es AGPL-3.0 e incluye un kit de despliegue. Organiza tus propias copias de seguridad: el kit no las hace.' },
      ],
    },
    movements: {
      metaTitle: 'Herramientas de asamblea para movimientos y colectivos',
      metaDescription:
        'Herramientas de código abierto para movimientos, colectivos y asociaciones: graba un plenario con los teléfonos de la sala, divide al grupo en mesas pequeñas para que hable todo el mundo y lleva las conclusiones de vuelta. Autoalojadas, AGPL-3.0.',
      eyebrow: 'Para movimientos',
      h1: 'Del plenario a las mesas, y de vuelta',
      lede: 'Los movimientos, los colectivos y las asociaciones ya deciden en plenarios. Citizens graba un plenario con los teléfonos de la sala, te permite dividir al grupo en mesas pequeñas cuando quieres que hable todo el mundo y devuelve al grupo entero lo que se ha dicho en las mesas.',
      note: '',
      featuresTitle: 'Por qué encaja en un movimiento',
      features: [],
      stepsTitle: 'Dar sentido a lo que se dice en un grupo grande',
      steps: [
        { title: 'Parte del plenario que ya celebras', text: 'Varios teléfonos repartidos por la sala graban un mismo debate, y sus transcripciones se fusionan en una sola. Pero en un plenario solo llegan a hablar unas pocas personas.' },
        { title: 'Divide al grupo en mesas pequeñas', text: 'Las mismas personas pasan a mesas de unas pocas cada una, con un teléfono por mesa y la misma pregunta.' },
        { title: 'Dale sentido en grupo', text: 'Cada mesa recibe su resumen, y las conclusiones transversales muestran qué ha salido en todas partes y qué ha dicho solo una mesa. Alguien del grupo las revisa antes de que cuenten.' },
        { title: 'De vuelta al plenario, y más allá', text: 'Lee el informe en los teléfonos de la sala y decide con el grupo, o envía las afirmaciones a Polis para que también puedan votar quienes no estaban allí.' },
      ],
      sections: [
        {
          title: 'Lo que no hace',
          paragraphs: [
            'No hace anónimo a nadie. Las voces se graban, así que acuerda con el grupo cómo se gestionan las grabaciones, y elige no conservar nada o transcribir en tu propio hardware si eso es importante para el grupo.',
            'Necesita un servidor del que se ocupe alguien del grupo, y la transcripción y el análisis necesitan un proveedor o tu propio hardware. Citizens está en fase beta: haz un ensayo antes de una reunión importante.',
          ],
        },
      ],
      docs: [
        { label: 'Tu primera asamblea en 15 minutos', text: 'De una sesión nueva a un informe publicado.' },
        { label: 'Conceptos y modos de grabación', text: 'Sesiones, mesas, grabadoras y los modos en directo, independiente y plenario.' },
        { label: 'El consentimiento y el aviso', text: 'Qué se le dice a la gente y cómo se registra el consentimiento.' },
        { label: 'Instalar con Docker Compose', text: 'Cómo ejecutar Citizens en tu propio servidor, sin Nextcloud.' },
        { label: 'Proveedores y qué sale del servidor', text: 'Qué recibe un servicio de transcripción o de análisis.' },
      ],
      faq: [
        { q: '¿Cuánto cuesta?', a: 'El software es gratuito, bajo la licencia AGPL-3.0. Pagas un servidor y, solo si los eliges, la transcripción o el análisis en la nube.' },
        { q: '¿Necesitamos internet en la sala?', a: 'Los teléfonos tienen que poder llegar a tu servidor para entrar y para subir el audio. Graban primero en local, de modo que una conexión débil durante el debate no hace que se pierda audio.' },
        { q: '¿Quién tiene las grabaciones?', a: 'Quien gestione tu servidor. Si eliges no conservar nada, el audio y las transcripciones se borran una vez redactado el informe y solo se conserva el informe.' },
        { q: '¿Podemos usarlo solo para un plenario?', a: 'Sí. El modo plenario graba una sala con varios teléfonos y produce una única transcripción fusionada y sus conclusiones.' },
      ],
    },
  },
};
export default es;
