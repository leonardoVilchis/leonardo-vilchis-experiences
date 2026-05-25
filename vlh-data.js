// Bilingual content for Leonardo Vilchis' CV site.
// Single source of truth — every page reads from CONTENT[lang].

const CONTENT = {
  es: {
    meta: {
      name: 'Juan Leonardo Vilchis',
      surname: 'Vilchis Hernández',
      role: 'Tech Lead · Software Architect',
      tagline: 'Ingeniero en sistemas, 10+ años construyendo plataformas que transforman organizaciones.',
      location: 'Tultitlán, Estado de México',
      timezone: 'CDMX · UTC-6',
      email: 'leonardovilchishdz@gmail.com',
      phone: '(55) 5408 6252',
      status: 'Disponible para nuevos retos',
      cvFile: 'CV_JLVilchis_ES.pdf',
      langLabel: 'ES',
      switchTo: 'EN',
    },
    nav: [
      { id:'home',    n:'01', label:'Index',        crumb:'~/'         },
      { id:'about',   n:'02', label:'Sobre mí',     crumb:'~/sobre-mi' },
      { id:'work',    n:'03', label:'Experiencia',  crumb:'~/experiencia' },
      { id:'projects',n:'04', label:'Proyectos',    crumb:'~/proyectos' },
      { id:'edu',     n:'05', label:'Educación',    crumb:'~/educacion' },
      { id:'awards',  n:'06', label:'Certificaciones', crumb:'~/certs' },
      { id:'writing', n:'07', label:'Escritos',     crumb:'~/writing'  },
      { id:'contact', n:'08', label:'Contacto',     crumb:'~/contacto' },
    ],
    sidebar: {
      elsewhere: 'En otra parte',
      readme: 'Empieza aquí',
      lang: 'Idioma',
      download: 'Descargar CV',
    },
    home: {
      kicker: 'CURRICULUM VITÆ · 2026',
      h1a: 'Construyo sistemas que',
      h1b: 'no se rompen,',
      h1c: 'equipos que',
      h1d: 'no se desgastan.',
      sub: 'Tech Lead con más de 10 años diseñando, construyendo y liderando plataformas empresariales — desde la arquitectura hasta la adopción en el piso operativo.',
      stats: [
        { n:'10+', k:'AÑOS', v:'liderando equipos y arquitecturas' },
        { n:'5',   k:'EMPRESAS', v:'desde startup hasta corporativo' },
        { n:'∞',   k:'CAMBIOS GESTIONADOS', v:'sin romper producción' },
      ],
      now: {
        kicker: 'AHORA',
        role: 'Jefe de Desarrollo de Sistemas',
        co: 'Electrodos INFRA',
        since: 'Abr 2024 — Presente',
        blurb: 'Lidero la transformación digital de una empresa industrial mexicana: arquitectura de plataformas empresariales desde cero, eliminación de procesos en papel y gestión del cambio organizacional.'
      },
      highlights: {
        kicker: 'DESTACADO',
        items: [
          { k:'CASO', t:'E-commerce que operó al 100% durante la pandemia', m:'Vertilux México · 2020' },
          { k:'CASO', t:'Transformación digital completa en industria con alta resistencia al cambio', m:'INFRA · 2024' },
          { k:'TÉCNICA', t:'Arquitecturas Laravel + React desde cero, listas para escalar', m:'Stack' },
        ]
      },
      cta: {
        primary: 'Descargar CV (PDF)',
        secondary: 'Hablemos →',
      }
    },
    about: {
      kicker: 'SOBRE MÍ',
      h1a: 'Construyo para',
      h1b: 'durar.',
      lead: 'No me dedico a “escribir código”. Me dedico a resolver problemas operativos reales — el tipo de problemas que la gente lleva años tolerando porque “así siempre se ha hecho”.',
      paras: [
        'Llevo más de una década en sistemas. Empecé administrando servidores y bases de datos en Advanced Marketing; pasé por PHP puro, Laravel, integraciones con SAP, e-commerce que tuvo que sostener una empresa entera durante la pandemia, y hoy lidero el desarrollo de sistemas de una de las empresas industriales más conocidas de México.',
        'Lo que más he aprendido en este camino no es técnico — es humano. La parte difícil de la transformación digital no es escribir el sistema; es lograr que la gente lo adopte. Que el operador deje el papel. Que el jefe confíe en el dashboard. Que la dirección vea valor estratégico donde antes veía gasto.',
        'Mi trabajo está en esa frontera: arquitectura sólida del lado técnico, gestión del cambio del lado humano.'
      ],
      principles: {
        kicker: 'CÓMO TRABAJO',
        items: [
          { n:'01', t:'El negocio primero', b:'La tecnología sirve a la operación, no al revés. Si no impacta el negocio, no debería existir.' },
          { n:'02', t:'Escalable desde el día uno', b:'Diseño pensando en cinco años, implemento pensando en lunes.' },
          { n:'03', t:'Adopción > Adopción', b:'Un sistema brillante que nadie usa vale menos que uno modesto que todos abrazan.' },
          { n:'04', t:'Decisiones técnicas con dueño', b:'Liderazgo técnico significa decidir, documentar la decisión y vivir con ella.' },
        ]
      }
    },
    work: {
      kicker: 'EXPERIENCIA · 2014 — PRESENTE',
      h1: 'Diez años, cinco casas.',
      sub: 'Una línea vertical de progreso: de soporte técnico a liderazgo de desarrollo.',
      jobs: [
        {
          year:'2024 — Hoy', co:'Electrodos INFRA',
          role:'Jefe de Desarrollo de Sistemas',
          cur:true,
          bullets:[
            'Liderazgo de equipos multidisciplinarios en desarrollo de software.',
            'Diseño y desarrollo de plataformas empresariales desde cero.',
            'Transformación digital completa eliminando procesos en papel.',
            'Gestión del cambio organizacional logrando adopción tecnológica.',
            'Integración de sistemas y optimización de procesos internos.',
            'Toma de decisiones técnicas alineadas al negocio.',
          ],
          keyLabel:'LOGRO CLAVE',
          key:'Implementación de soluciones que incrementaron la eficiencia operativa y demostraron el valor estratégico de los sistemas en todos los niveles de la organización.',
          stack:['Laravel','React','MySQL','SQL Server','AWS','SAP'],
        },
        {
          year:'2019 — 2024', co:'Vertilux México',
          role:'Full Stack Developer / Arquitecto de Soluciones',
          bullets:[
            'Desarrollo y mantenimiento de plataformas empresariales y e-commerce.',
            'Diseño de soluciones escalables y robustas.',
            'Administración de infraestructura en AWS.',
            'Optimización de sistemas críticos para operación continua.',
          ],
          keyLabel:'LOGRO CLAVE',
          key:'Consolidación del e-commerce que permitió operar al 100% durante la pandemia COVID-19, sin interrupciones.',
          stack:['PHP','Laravel','React','MySQL','AWS','REST'],
        },
        {
          year:'2018 — 2019', co:'Vame Vehículos',
          role:'Programador Web',
          bullets:[
            'Desarrollo de módulos en PHP y MySQL.',
            'Optimización y mantenimiento de sistemas.',
          ],
          stack:['PHP','MySQL','jQuery'],
        },
        {
          year:'2017 — 2018', co:'BairesAgency',
          role:'Desarrollador PHP',
          bullets:[
            'Desarrollo de sistemas web y funcionalidades backend/frontend.',
          ],
          stack:['PHP','JavaScript','Bootstrap'],
        },
        {
          year:'2014 — 2017', co:'Advanced Marketing',
          role:'Auxiliar de Sistemas',
          bullets:[
            'Administración de servidores y bases de datos.',
            'Soporte técnico e infraestructura.',
          ],
          stack:['Linux','MySQL','Servers'],
        },
      ]
    },
    projects: {
      kicker: 'PROYECTOS · OBRA SELECTA',
      h1: 'Cosas que he construido.',
      sub: 'Una selección — desde plataformas internas hasta e-commerce críticos.',
      filters: ['Todos','Plataforma','E-commerce','Integración','OSS'],
      items: [
        { tag:'PLATAFORMA', year:'2024', name:'INFRA · Plataforma Operativa',
          blurb:'Sistema empresarial construido desde cero para eliminar procesos en papel y digitalizar la operación industrial.',
          stack:['Laravel','React','MySQL','AWS'] },
        { tag:'E-COMMERCE', year:'2020', name:'Vertilux · E-commerce COVID',
          blurb:'Consolidación del canal online que sostuvo a la empresa al 100% durante el confinamiento.',
          stack:['Laravel','MySQL','AWS','Stripe'] },
        { tag:'INTEGRACIÓN', year:'2022', name:'SAP ↔ Web · Vertilux',
          blurb:'Capa de integración entre SAP corporativo y plataformas web, sincronización en tiempo real.',
          stack:['PHP','SAP','REST'] },
        { tag:'PLATAFORMA', year:'2019', name:'Vame · Catálogo & Inventario',
          blurb:'Módulos PHP para gestión de catálogo automotriz y control de inventario.',
          stack:['PHP','MySQL','jQuery'] },
        { tag:'OSS', year:'En curso', name:'devtools-mx (side)',
          blurb:'Herramientas pequeñas que uso día a día y mantengo en abierto.',
          stack:['Node','React'] },
        { tag:'PLATAFORMA', year:'2016', name:'Infraestructura · Advanced Marketing',
          blurb:'Servidores Linux, MySQL y procesos de respaldo críticos.',
          stack:['Linux','MySQL'] },
      ]
    },
    edu: {
      kicker: 'EDUCACIÓN',
      h1: 'Lo formal.',
      degree: {
        title: 'Licenciatura en Informática',
        school: 'Universidad Lucerna',
        year: '',
      },
      diploma: {
        title: 'Diplomado en manejo de sistema operativo Linux',
        school: '',
      },
      idiomas: {
        kicker:'IDIOMAS',
        items:[
          { l:'Español', lv:'Nativo', pct:100 },
          { l:'Inglés',  lv:'Básico · en progreso', pct:45 },
        ]
      }
    },
    awards: {
      kicker: 'CERTIFICACIONES',
      h1: 'Lo que sigo aprendiendo.',
      sub: 'Aprendizaje continuo — no me dejo oxidar.',
      items: [
        { name:'Getting Started with Git and GitHub', issuer:'Coursera · IBM', tag:'DEVOPS' },
        { name:'Introduction to HTML, CSS, & JavaScript', issuer:'Coursera', tag:'FRONTEND' },
        { name:'Introduction to Cloud Computing', issuer:'Coursera · IBM', tag:'CLOUD' },
      ],
      strengths: {
        kicker:'FORTALEZAS CLAVE',
        items: [
          'Arquitectura de software desde cero',
          'Transformación digital empresarial',
          'Liderazgo técnico y toma de decisiones',
          'Optimización de procesos y eficiencia operativa',
          'Integración de sistemas',
        ]
      }
    },
    writing: {
      kicker: 'ESCRITOS',
      h1: 'Notas de campo.',
      sub: 'Pensamientos sobre arquitectura, liderazgo y transformación digital. Pronto en línea.',
      drafts: [
        { d:'Próximamente', t:'Cómo lograr que una empresa deje el papel — sin pelear con nadie', tag:'TRANSFORMACIÓN' },
        { d:'Próximamente', t:'El e-commerce que sostuvo una empresa durante la pandemia', tag:'CASO' },
        { d:'Próximamente', t:'Decisiones técnicas con dueño: liderazgo sin pasillo', tag:'LIDERAZGO' },
        { d:'Próximamente', t:'Integrar SAP con tu web sin perder la cordura', tag:'INTEGRACIÓN' },
      ]
    },
    contact: {
      kicker: 'CONTACTO',
      h1a: 'Hablemos.',
      h1b: 'En serio.',
      sub: 'Lo mejor es por email. Respondo dentro de 24h hábiles. Disponible para roles de Tech Lead, Arquitecto o consultoría.',
      formTitle: 'O escríbeme desde aquí',
      fields: { name:'Nombre', email:'Email', subject:'Asunto', message:'Mensaje (cuéntame brevemente)' },
      submit: 'Enviar mensaje',
      directTitle: 'Contacto directo',
      direct: [
        { k:'EMAIL',    v:'leonardovilchishdz@gmail.com', href:'mailto:leonardovilchishdz@gmail.com' },
        { k:'TELÉFONO', v:'(55) 5408 6252',               href:'tel:+525554086252' },
        { k:'LinkedIn', v:'/in/leonardovilchis',          href:'#' },
        { k:'GitHub',   v:'/leonardovilchis',             href:'#' },
        { k:'UBICACIÓN',v:'Tultitlán, Edo. de México',    href:'#' },
      ],
      ps: 'PS — un café virtual siempre bienvenido ☕'
    }
  },

  // ─── English ────────────────────────────────────────────────────────────
  en: {
    meta: {
      name: 'Juan Leonardo Vilchis',
      surname: 'Vilchis Hernández',
      role: 'Tech Lead · Software Architect',
      tagline: 'Systems engineer, 10+ years building platforms that transform organizations.',
      location: 'Tultitlán, State of Mexico',
      timezone: 'Mexico City · UTC-6',
      email: 'leonardovilchishdz@gmail.com',
      phone: '+52 (55) 5408 6252',
      status: 'Open to new roles',
      cvFile: 'CV_JLVilchis_EN.pdf',
      langLabel: 'EN',
      switchTo: 'ES',
    },
    nav: [
      { id:'home',    n:'01', label:'Index',           crumb:'~/'         },
      { id:'about',   n:'02', label:'About',           crumb:'~/about' },
      { id:'work',    n:'03', label:'Experience',      crumb:'~/experience' },
      { id:'projects',n:'04', label:'Projects',        crumb:'~/projects' },
      { id:'edu',     n:'05', label:'Education',       crumb:'~/education' },
      { id:'awards',  n:'06', label:'Certifications',  crumb:'~/certs' },
      { id:'writing', n:'07', label:'Writing',         crumb:'~/writing'  },
      { id:'contact', n:'08', label:'Contact',         crumb:'~/contact' },
    ],
    sidebar: {
      elsewhere: 'Elsewhere',
      readme: 'Start here',
      lang: 'Language',
      download: 'Download CV',
    },
    home: {
      kicker: 'CURRICULUM VITÆ · 2026',
      h1a: 'I build systems that',
      h1b: 'don\u2019t break,',
      h1c: 'and teams that',
      h1d: 'don\u2019t burn out.',
      sub: 'Tech Lead with 10+ years designing, building and leading enterprise platforms — from architecture all the way to shop-floor adoption.',
      stats: [
        { n:'10+', k:'YEARS',     v:'leading teams and architectures' },
        { n:'5',   k:'COMPANIES', v:'from startup to enterprise' },
        { n:'∞',   k:'CHANGES SHIPPED', v:'without breaking production' },
      ],
      now: {
        kicker: 'NOW',
        role: 'Head of Systems Development',
        co: 'Electrodos INFRA',
        since: 'Apr 2024 — Present',
        blurb: 'Leading digital transformation at a Mexican industrial company: building enterprise platforms from scratch, killing paper-based processes, and driving organizational change.'
      },
      highlights: {
        kicker: 'HIGHLIGHTS',
        items: [
          { k:'CASE',  t:'E-commerce that ran at 100% throughout the pandemic', m:'Vertilux México · 2020' },
          { k:'CASE',  t:'Full digital transformation in an industry resistant to change', m:'INFRA · 2024' },
          { k:'CRAFT', t:'Laravel + React architectures built from zero, ready to scale', m:'Stack' },
        ]
      },
      cta: {
        primary: 'Download CV (PDF)',
        secondary: 'Let\u2019s talk →',
      }
    },
    about: {
      kicker: 'ABOUT',
      h1a: 'Built to',
      h1b: 'last.',
      lead: 'I don\u2019t \u201Cwrite code\u201D. I solve real operational problems — the kind people have tolerated for years because \u201Cthat\u2019s how we\u2019ve always done it.\u201D',
      paras: [
        'Over a decade in systems. Started managing servers and databases at Advanced Marketing, worked through plain PHP, Laravel, SAP integrations, an e-commerce that had to hold an entire company up during the pandemic — and today I lead systems development at one of Mexico\u2019s most recognized industrial companies.',
        'The biggest thing I\u2019ve learned along the way isn\u2019t technical — it\u2019s human. The hard part of digital transformation isn\u2019t writing the system; it\u2019s getting people to adopt it. Getting the operator off paper. Getting the manager to trust the dashboard. Getting leadership to see strategic value where they used to see cost.',
        'My work lives on that line: solid architecture on the technical side, change management on the human side.'
      ],
      principles: {
        kicker: 'HOW I WORK',
        items: [
          { n:'01', t:'Business first', b:'Technology serves the operation, not the other way around. If it doesn\u2019t impact the business, it shouldn\u2019t exist.' },
          { n:'02', t:'Scalable from day one', b:'I design for five years out and implement for Monday.' },
          { n:'03', t:'Adoption beats elegance', b:'A brilliant system nobody uses is worth less than a modest one everyone embraces.' },
          { n:'04', t:'Decisions with an owner', b:'Technical leadership means deciding, documenting the call, and living with it.' },
        ]
      }
    },
    work: {
      kicker: 'EXPERIENCE · 2014 — PRESENT',
      h1: 'Ten years, five homes.',
      sub: 'A vertical line of progress — from tech support to head of development.',
      jobs: [
        {
          year:'2024 — Now', co:'Electrodos INFRA',
          role:'Head of Systems Development',
          cur:true,
          bullets:[
            'Leading multidisciplinary software development teams.',
            'Designing and building enterprise platforms from scratch.',
            'Full digital transformation — eliminating paper processes.',
            'Driving organizational change and tech adoption.',
            'Systems integration and internal process optimization.',
            'Business-aligned technical decision making.',
          ],
          keyLabel:'KEY WIN',
          key:'Delivered solutions that lifted operational efficiency and demonstrated the strategic value of systems across every level of the org.',
          stack:['Laravel','React','MySQL','SQL Server','AWS','SAP'],
        },
        {
          year:'2019 — 2024', co:'Vertilux México',
          role:'Full-stack Developer / Solutions Architect',
          bullets:[
            'Built and maintained enterprise platforms and e-commerce.',
            'Designed scalable, robust solutions.',
            'AWS infrastructure administration.',
            'Optimized critical systems for continuous operation.',
          ],
          keyLabel:'KEY WIN',
          key:'Consolidated the e-commerce channel that kept the company running at 100% throughout COVID-19 — zero interruptions.',
          stack:['PHP','Laravel','React','MySQL','AWS','REST'],
        },
        {
          year:'2018 — 2019', co:'Vame Vehículos',
          role:'Web Programmer',
          bullets:[
            'Built modules in PHP and MySQL.',
            'System optimization and maintenance.',
          ],
          stack:['PHP','MySQL','jQuery'],
        },
        {
          year:'2017 — 2018', co:'BairesAgency',
          role:'PHP Developer',
          bullets:[
            'Built web systems and backend/frontend features.',
          ],
          stack:['PHP','JavaScript','Bootstrap'],
        },
        {
          year:'2014 — 2017', co:'Advanced Marketing',
          role:'Systems Assistant',
          bullets:[
            'Server and database administration.',
            'Technical support and infrastructure.',
          ],
          stack:['Linux','MySQL','Servers'],
        },
      ]
    },
    projects: {
      kicker: 'PROJECTS · SELECTED WORK',
      h1: 'Things I\u2019ve built.',
      sub: 'A selection — from internal platforms to mission-critical e-commerce.',
      filters: ['All','Platform','E-commerce','Integration','OSS'],
      items: [
        { tag:'PLATFORM',    year:'2024',  name:'INFRA · Operations Platform',
          blurb:'Enterprise system built from scratch to kill paper processes and digitalize industrial operations.',
          stack:['Laravel','React','MySQL','AWS'] },
        { tag:'E-COMMERCE',  year:'2020',  name:'Vertilux · COVID E-commerce',
          blurb:'Consolidated online channel that held the company up at 100% throughout the lockdown.',
          stack:['Laravel','MySQL','AWS','Stripe'] },
        { tag:'INTEGRATION', year:'2022',  name:'SAP ↔ Web · Vertilux',
          blurb:'Integration layer between corporate SAP and web platforms, real-time sync.',
          stack:['PHP','SAP','REST'] },
        { tag:'PLATFORM',    year:'2019',  name:'Vame · Catalog & Inventory',
          blurb:'PHP modules for automotive catalog management and inventory control.',
          stack:['PHP','MySQL','jQuery'] },
        { tag:'OSS',         year:'Ongoing',name:'devtools-mx (side)',
          blurb:'Small tools I use day to day and keep in the open.',
          stack:['Node','React'] },
        { tag:'PLATFORM',    year:'2016',  name:'Infrastructure · Advanced Marketing',
          blurb:'Linux servers, MySQL and critical backup processes.',
          stack:['Linux','MySQL'] },
      ]
    },
    edu: {
      kicker: 'EDUCATION',
      h1: 'The formal stuff.',
      degree: {
        title: 'B.Sc. in Computer Science',
        school: 'Universidad Lucerna',
        year: '',
      },
      diploma: {
        title: 'Linux Operating System Diploma',
        school: '',
      },
      idiomas: {
        kicker:'LANGUAGES',
        items:[
          { l:'Spanish', lv:'Native', pct:100 },
          { l:'English', lv:'Basic · in progress', pct:45 },
        ]
      }
    },
    awards: {
      kicker: 'CERTIFICATIONS',
      h1: 'Always learning.',
      sub: 'Continuous learning — I don\u2019t let myself rust.',
      items: [
        { name:'Getting Started with Git and GitHub', issuer:'Coursera · IBM', tag:'DEVOPS' },
        { name:'Introduction to HTML, CSS, & JavaScript', issuer:'Coursera', tag:'FRONTEND' },
        { name:'Introduction to Cloud Computing', issuer:'Coursera · IBM', tag:'CLOUD' },
      ],
      strengths: {
        kicker:'KEY STRENGTHS',
        items: [
          'Software architecture from scratch',
          'Enterprise digital transformation',
          'Technical leadership & decision-making',
          'Process optimization & operational efficiency',
          'Systems integration',
        ]
      }
    },
    writing: {
      kicker: 'WRITING',
      h1: 'Field notes.',
      sub: 'Thoughts on architecture, leadership and digital transformation. Coming soon.',
      drafts: [
        { d:'Soon', t:'How to get a company off paper — without fighting anyone', tag:'TRANSFORMATION' },
        { d:'Soon', t:'The e-commerce that held a company up through the pandemic', tag:'CASE' },
        { d:'Soon', t:'Decisions with an owner: leadership without hallway politics', tag:'LEADERSHIP' },
        { d:'Soon', t:'Integrating SAP with your web app without losing your mind', tag:'INTEGRATION' },
      ]
    },
    contact: {
      kicker: 'CONTACT',
      h1a: 'Let\u2019s talk.',
      h1b: 'Really.',
      sub: 'Email is best. I reply within 24h on business days. Available for Tech Lead, Architect and consulting roles.',
      formTitle: 'Or write me from here',
      fields: { name:'Name', email:'Email', subject:'Subject', message:'Message (a brief summary)' },
      submit: 'Send message',
      directTitle: 'Direct contact',
      direct: [
        { k:'EMAIL',    v:'leonardovilchishdz@gmail.com', href:'mailto:leonardovilchishdz@gmail.com' },
        { k:'PHONE',    v:'+52 (55) 5408 6252',           href:'tel:+525554086252' },
        { k:'LinkedIn', v:'/in/leonardovilchis',          href:'#' },
        { k:'GitHub',   v:'/leonardovilchis',             href:'#' },
        { k:'LOCATION', v:'Tultitlán, State of Mexico',   href:'#' },
      ],
      ps: 'PS — virtual coffee always welcome ☕'
    }
  }
};

window.CONTENT = CONTENT;
