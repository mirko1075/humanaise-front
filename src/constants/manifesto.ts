import type { Language } from '../types/language';

interface ManifestoCopy {
  label: string;
  headline: string;
  sub: string;
  link: string;
  title: string;
  description: string;
  principles: [string, string][];
  closing: string;
  note: string;
}

export const MANIFESTO: Record<Language, ManifestoCopy> = {
  "it": {
    "label": "Manifesto",
    "headline": "L’intelligenza artificiale deve renderci più liberi.",
    "sub": "Crediamo che nessuno debba scegliere tra innovazione e riservatezza.",
    "link": "Leggi il nostro manifesto",
    "title": "Manifesto HumanAIse — AI privata e libertà digitale",
    "description": "La nostra visione di un’intelligenza artificiale accessibile, responsabile e sotto il controllo delle persone.",
    "principles": [
      [
        "La privacy non è un lusso.",
        "La riservatezza deve essere accessibile a tutti: persone, professionisti, piccole e grandi aziende. Non dovrebbe essere una funzione riservata ai piani più costosi."
      ],
      [
        "I tuoi dati, le tue regole.",
        "Devi poter sapere dove vengono elaborati i tuoi dati, scegliere a chi concedere l’accesso e decidere cosa condividere, nel rispetto delle regole della tua organizzazione."
      ],
      [
        "La libertà di scegliere.",
        "Crediamo negli standard aperti, nell’interoperabilità e nella possibilità di scegliere modelli, strumenti e infrastrutture. Locale o cloud: la tecnologia deve adattarsi a te."
      ],
      [
        "Responsabilità, fin dalla progettazione.",
        "La nostra ambizione è costruire sistemi trasparenti, con permessi espliciti e controllo umano. La privacy va progettata, non semplicemente dichiarata."
      ],
      [
        "AI accessibile, al servizio delle persone.",
        "Vogliamo rendere più semplice usare l’intelligenza artificiale in autonomia, senza renderla un privilegio per le organizzazioni più grandi."
      ]
    ],
    "closing": "L’intelligenza artificiale deve darti più potere, non sottrartelo.",
    "note": "Questi sono i principi che guidano lo sviluppo dei nostri prodotti, non una certificazione o una promessa di funzionalità già disponibili."
  },
  "en": {
    "label": "Manifesto",
    "headline": "Artificial intelligence should make us freer.",
    "sub": "We believe no one should have to choose between innovation and privacy.",
    "link": "Read our manifesto",
    "title": "HumanAIse Manifesto — Private AI and digital freedom",
    "description": "Our vision for accessible, responsible artificial intelligence under people's control.",
    "principles": [
      [
        "Privacy is not a luxury.",
        "Privacy should be accessible to everyone: individuals, professionals, small businesses and large organizations. It should not be reserved for the most expensive plans."
      ],
      [
        "Your data, your rules.",
        "You should be able to know where your data is processed, choose who gets access, and decide what to share, within your organization's policies."
      ],
      [
        "The freedom to choose.",
        "We believe in open standards, interoperability, and freedom to choose models, tools and infrastructure. Local or cloud: technology should adapt to you."
      ],
      [
        "Responsibility by design.",
        "We aim to build transparent systems with explicit permissions and human oversight. Privacy must be designed, not merely declared."
      ],
      [
        "Accessible AI, in service of people.",
        "We want to make independent use of artificial intelligence easier, rather than a privilege reserved for the largest organizations."
      ]
    ],
    "closing": "Artificial intelligence should empower you, not own you.",
    "note": "These principles guide our product development. They are neither a certification nor a promise of features already available."
  },
  "es": {
    "label": "Manifiesto",
    "headline": "La inteligencia artificial debe hacernos más libres.",
    "sub": "Creemos que nadie debería tener que elegir entre innovación y privacidad.",
    "link": "Lee nuestro manifiesto",
    "title": "Manifiesto HumanAIse — IA privada y libertad digital",
    "description": "Nuestra visión de una inteligencia artificial accesible, responsable y bajo el control de las personas.",
    "principles": [
      [
        "La privacidad no es un lujo.",
        "La privacidad debe estar al alcance de todos: personas, profesionales, pequeñas empresas y grandes organizaciones. No debería reservarse a los planes más caros."
      ],
      [
        "Tus datos, tus reglas.",
        "Debes poder saber dónde se procesan tus datos, elegir quién tiene acceso y decidir qué compartir, respetando las políticas de tu organización."
      ],
      [
        "Libertad de elección.",
        "Creemos en los estándares abiertos, la interoperabilidad y la libertad de elegir modelos, herramientas e infraestructura. En local o en la nube: la tecnología debe adaptarse a ti."
      ],
      [
        "Responsabilidad desde el diseño.",
        "Aspiramos a crear sistemas transparentes, con permisos explícitos y supervisión humana. La privacidad debe diseñarse, no solo declararse."
      ],
      [
        "IA accesible, al servicio de las personas.",
        "Queremos facilitar el uso autónomo de la inteligencia artificial, sin que sea un privilegio de las organizaciones más grandes."
      ]
    ],
    "closing": "La inteligencia artificial debe darte más poder, no quitártelo.",
    "note": "Estos principios guían el desarrollo de nuestros productos. No constituyen una certificación ni una promesa de funciones ya disponibles."
  },
  "fr": {
    "label": "Manifeste",
    "headline": "L’intelligence artificielle doit nous rendre plus libres.",
    "sub": "Nous croyons que personne ne devrait avoir à choisir entre innovation et confidentialité.",
    "link": "Lire notre manifeste",
    "title": "Manifeste HumanAIse — IA privée et liberté numérique",
    "description": "Notre vision d’une intelligence artificielle accessible, responsable et sous le contrôle des personnes.",
    "principles": [
      [
        "La confidentialité n’est pas un luxe.",
        "La confidentialité doit être accessible à tous : particuliers, professionnels, PME et grandes organisations. Elle ne devrait pas être réservée aux offres les plus coûteuses."
      ],
      [
        "Vos données, vos règles.",
        "Vous devez pouvoir savoir où vos données sont traitées, choisir qui y accède et décider quoi partager, dans le respect des règles de votre organisation."
      ],
      [
        "La liberté de choisir.",
        "Nous croyons aux standards ouverts, à l’interopérabilité et à la liberté de choisir les modèles, les outils et l’infrastructure. En local ou dans le cloud : la technologie doit s’adapter à vous."
      ],
      [
        "La responsabilité dès la conception.",
        "Nous souhaitons créer des systèmes transparents, avec des autorisations explicites et une supervision humaine. La confidentialité doit être conçue, et non simplement déclarée."
      ],
      [
        "Une IA accessible, au service des personnes.",
        "Nous voulons faciliter l’utilisation autonome de l’intelligence artificielle, sans en faire un privilège réservé aux plus grandes organisations."
      ]
    ],
    "closing": "L’intelligence artificielle doit renforcer votre autonomie, pas vous la retirer.",
    "note": "Ces principes guident le développement de nos produits. Ils ne constituent ni une certification ni une promesse de fonctionnalités déjà disponibles."
  }
};
