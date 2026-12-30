const I18N = {
  es: {
    nav: { theme: 'Cambiar entre modo claro y oscuro', skip: 'Saltar al contenido', menu: 'Menú', about: 'Sobre Julian', exp: 'Experiencia', expertise: 'Especialidades', edu: 'Formación', build: 'Servicios', projects: 'Proyectos', stack: 'Stack', contact: 'Contacto' },
    hero: {
      kicker: 'Julian Builes',
      t1: 'ARQUITECTO', t2: 'DE DATOS & IA',
      r1: 'Senior Software Engineer', r2: 'Cloud Architect', r3: 'Data & AI Architect',
      lead: 'Technical Lead y Data Architect AWS en Periferia IT Group. Julian diseña plataformas de datos y arquitecturas cloud, automatiza procesos y construye aplicaciones con inteligencia artificial para empresas.',
      cta1: 'Contacto', cta2: 'Ver proyectos'
    },
    stats: { years: 'años en consultoría', team: 'personas lideradas', github: 'proyectos en GitHub', ai: 'aplicaciones a medida' },
    about: {
      title: 'Sobre Julian',
      p1: 'Julian es ingeniero de sistemas de la Pontificia Universidad Javeriana, graduado con honores, y cursa la maestría en Arquitecturas de Tecnologías de la Información en la Universidad de los Andes.',
      p2: 'Lleva cerca de cinco años en consultoría, con clientes de banca, energía (comercializadores de energía y proveedores de combustible), industria (cadenas de suministro) y construcción, entre otros. En los últimos años se ha dedicado a la ingeniería y arquitectura de datos: data lakes, data warehouses y automatización de procesos con datos, todo sobre AWS, con infraestructura como código y prácticas DevOps. Ha liderado equipos de entre 15 y 20 personas.',
      p3: 'Hoy combina esa base con la arquitectura de soluciones de inteligencia artificial: aplicaciones personalizadas que automatizan procesos en distintas industrias, desde proyectos simples hasta complejos, en cuestión de semanas.'
    },
    edu: {
      title: 'Formación',
      studies: 'Estudios',
      certs: 'Certificaciones',
      degrees: [
        ['Maestría en Arquitecturas de Tecnologías de la Información', 'Universidad de los Andes · Bogotá', 'En curso desde enero de 2026', 'assets/uniandes.png', 'Logo de la Universidad de los Andes'],
        ['Ingeniería de Sistemas', 'Pontificia Universidad Javeriana · Bogotá', 'Graduado con honores · Ganador del «Encuentro Académico REDIS 2022»', 'assets/javeriana.png', 'Logo de la Pontificia Universidad Javeriana']
      ],
      certItems: [
        ['AWS Certified Cloud Practitioner', 'Amazon Web Services', 'Junio de 2024', 'assets/aws-cloud-practitioner.png', 'Insignia AWS Certified Cloud Practitioner']
      ]
    },
    exp: {
      title: 'Experiencia', path: 'Trayectoria', now: 'Actualidad',
      steps: ['Cloud Ops Engineer', 'Software Engineer', 'Senior Software Engineer', 'Technical Lead'],
      items: [
        { role: 'Technical Lead · Data Architect AWS', org: 'Periferia IT Group', place: 'Bogotá, Colombia', date: 'Jun 2025 – Actualidad', current: true,
          chips: ['Liderazgo técnico', 'Arquitectura', 'Mentoría'],
          bullets: [
            'Lidera proyectos de datos en la nube AWS y define lineamientos técnicos, estándares de arquitectura y buenas prácticas de desarrollo para los equipos de ingeniería.',
            'Diseña y presenta arquitecturas de solución en AWS para varios clientes empresariales, con estimación de costos, cronogramas y hojas de ruta de implementación.',
            'Despliega y gestiona infraestructura como código con Terraform para construir entornos seguros, escalables y reproducibles.',
            'Ofrece consultoría de arquitectura de datos y define hojas de ruta de estrategia analítica sobre AWS para clientes corporativos.',
            'Capacita y mentorea al equipo en tecnologías cloud, servicios AWS y prácticas DevOps, aplicando Scrum y Kanban.'
          ],
          tags: ['AWS', 'Terraform', 'Arquitectura de soluciones', 'DevOps'] },
        { role: 'Senior Software Engineer · AWS Data', org: 'NTT DATA', place: 'Bogotá, Colombia', date: 'Ago 2024 – Jun 2025', prev: 'Antes: Software Engineer · Ago 2023 – Ago 2024',
          chips: ['Liderazgo de equipo', 'Arquitectura de datos', 'Consultoría'],
          bullets: [
            'Lideró el equipo de desarrollo e implementación de soluciones de datos empresariales sobre AWS y Python.',
            'Diseñó e implementó modelos de datos relacionales (SQL) y no relacionales (NoSQL) para plataformas analíticas.',
            'Construyó y desplegó infraestructura AWS con Terraform: Glue, S3, Lambda, Step Functions, DataSync, IAM, Redshift y EventBridge.',
            'Diseñó pipelines ETL/ELT de ingesta, procesamiento y consumo a escala empresarial.',
            'Evaluó y propuso arquitecturas cloud alternativas ante nuevos requerimientos, alineadas con estándares de calidad y seguridad, y brindó consultoría directa a clientes empresariales.'
          ],
          tags: ['Glue', 'Redshift', 'Step Functions', 'Terraform', 'Python'] },
        { role: 'Cloud Ops Engineer', org: 'Accenture', place: 'Bogotá, Colombia', date: 'Ene 2022 – Ago 2023',
          chips: ['Ingeniería cloud', 'Big data'],
          bullets: [
            'Desarrolló soluciones de datos en AWS con Lambda, S3 y Redshift, aplicando infraestructura como código con CloudFormation.',
            'Orquestó flujos de datos complejos con Step Functions para el procesamiento y análisis de big data.',
            'Usó Python (PySpark, Pandas) para resolver problemas de analítica a gran escala.',
            'Implementó estrategias de ramas en repositorios para organizar al equipo y reducir conflictos de merge; mantuvo soluciones en producción aplicando Scrum.'
          ],
          tags: ['Lambda', 'S3', 'CloudFormation', 'PySpark'] }
      ]
    },
    expertise: {
      title: 'Especialidades',
      lead: 'Cinco áreas en las que Julian diseña, construye y lidera.',
      items: [
        ['Cloud Architecture (AWS)', 'Arquitecturas de solución en AWS para clientes empresariales: estimación de costos, cronogramas y hojas de ruta de implementación, alineadas con estándares de calidad y seguridad.', ['Arquitectura de soluciones', 'Costos', 'Seguridad']],
        ['Data Engineering', 'Data lakes, lakehouses y data warehouses, con pipelines ETL/ELT de ingesta, procesamiento y consumo, modelado de datos y gobierno y calidad de datos.', ['S3', 'Glue', 'Lake Formation', 'Redshift', 'Athena']],
        ['Artificial Intelligence & AI Agents', 'Aplicaciones personalizadas con IA que automatizan procesos: asistentes, extracción de información y herramientas internas, de prototipo funcional a producción en semanas.', ['IA aplicada', 'Asistentes', 'Python']],
        ['Infrastructure as Code', 'Entornos AWS seguros, escalables y reproducibles con Terraform y CloudFormation, integrados en pipelines CI/CD.', ['Terraform', 'CloudFormation', 'CI/CD']],
        ['Software Engineering & Automation', 'Productos web de punta a punta, APIs y automatización de procesos con orquestación, integración de fuentes y alertas; versionado y prácticas DevOps para el equipo.', ['Full stack', 'Step Functions', 'Lambda', 'GitHub']]
      ]
    },
    projects: {
      title: 'Proyectos',
      lead: 'Casos de estudio de proyectos en banca, energía, industria y producto propio. Abre cada uno para ver el contexto, la arquitectura y las tecnologías.',
      visit: 'Visitar',
      lbl: { open: 'Ver caso', close: 'Cerrar', ctx: 'Contexto', prob: 'Reto', scope: 'Ámbito', arch: 'Arquitectura', ref: 'Arquitectura de referencia', stack: 'Tecnologías', res: 'Resultados', cta: 'Conversemos sobre un caso similar' },
      items: [
        { sector: 'Banca y gobierno', title: 'Transacciones descentralizadas', p: 'Descentralización de transacciones bancarias para temas gubernamentales y evaluación de impuestos.', tags: ['Banca', 'Gobierno', 'Impuestos'] },
        { sector: 'Energía', title: 'Modelos de machine learning', p: 'Construcción de modelos de machine learning para el sector energético.', tags: ['Machine learning', 'Energía'] },
        { sector: 'Inmobiliario · Producto propio', title: 'okave.app', p: 'Plataforma de gestión de arriendos, 100 % diseñada por Julian.', tags: ['Producto', 'Diseño'], url: 'https://okave.app' },
        { sector: 'Banca · Energía · Industria', title: 'Data lakes y gobierno de datos', p: 'Creación de data lakes, con calidad de datos y gobierno de datos.', tags: ['Data lake', 'Data quality', 'Gobierno'],
          arch: ['Fuentes', 'S3 por zonas', 'Glue · ETL y catálogo', 'Lake Formation · gobierno', 'Athena · Redshift'], archRef: true, stack: ['S3', 'Glue', 'Lake Formation', 'Athena', 'Redshift', 'Terraform'] },
        { sector: 'Banca · Energía · Industria', title: 'Migración de bases de datos', p: 'Proyectos de migración de bases de datos.', tags: ['Migración', 'Bases de datos'] },
        { sector: 'Banca · Energía · Industria', title: 'Migración de ETLs', p: 'Proyectos de migración de procesos ETL.', tags: ['Migración', 'ETL'] },
        { sector: 'Cloud', title: 'On-premise a la nube', p: 'Conexiones entre entornos on-premise y la nube.', tags: ['Híbrido', 'AWS'] },
        { sector: 'Inteligencia artificial', title: 'Gobierno de IA', p: 'Administración del gobierno de inteligencia artificial.', tags: ['Gobierno', 'IA'] }
      ]
    },
    build: {
      title: 'Servicios', cta: 'Contacto', search: 'Buscar…',
      items: [
        ['Plataformas de datos', 'Data lake, lakehouse o data warehouse en AWS, de la ingesta al consumo, con gobierno y calidad de datos.', ['S3', 'Glue', 'Redshift', 'Athena']],
        ['Automatización de procesos', 'Flujos que reemplazan trabajo manual repetitivo: orquestación, integración de fuentes y alertas.', ['Step Functions', 'Lambda', 'EventBridge']],
        ['Aplicaciones con IA a medida', 'Asistentes, extracción de información y herramientas internas con IA, de prototipo funcional a producción en semanas.', ['IA', 'Python']],
        ['Aplicaciones web y full stack', 'Productos web completos, del front al back y la base de datos, listos para desplegar en la nube.', ['Full stack', 'APIs', 'AWS']],
        ['Videos con inteligencia artificial', 'Videos y piezas audiovisuales generados con IA para marca, producto o contenido.', ['IA generativa', 'Video']],
        ['Infraestructura y DevOps', 'Entornos en AWS reproducibles con Terraform, pipelines CI/CD y buenas prácticas para el equipo.', ['Terraform', 'CI/CD', 'GitHub']],
        ['Capacitaciones', 'Formación para equipos en AWS, datos, DevOps e inteligencia artificial, con foco práctico.', ['AWS', 'Datos', 'IA']],
        ['Consultoría', 'Arquitectura de la solución, estimación de costos y hoja de ruta antes de escribir la primera línea de código.', ['Arquitectura', 'Estrategia']]
      ]
    },
    stack: {
      title: 'Stack tecnológico',
      lead: 'Las tecnologías con las que Julian trabaja, agrupadas por área.',
      cats: [
        { t: 'Servicios AWS de datos', d: 'La base de las plataformas de datos que diseña y despliega.', ic: 'aws', wide: 7, items: [['S3'], ['Glue'], ['Redshift'], ['Athena'], ['Lake Formation'], ['Step Functions'], ['Lambda'], ['DataSync'], ['EventBridge'], ['IAM']] },
        { t: 'Lenguajes', d: 'Para pipelines, análisis y automatización.', wide: 5, items: [['Python', 'py'], ['PySpark', 'spark'], ['Pandas', 'pandas'], ['SQL avanzado', 'sql'], ['Bash', 'bash']] },
        { t: 'IaC y DevOps', d: 'Entornos reproducibles y entrega continua.', wide: 4, items: [['Terraform', 'tf'], ['CloudFormation'], ['GitHub', 'gh'], ['Git', 'git'], ['CI/CD']] },
        { t: 'Arquitectura de datos', d: 'Modelos y patrones para analítica a escala.', wide: 4, items: [['Data lake'], ['Lakehouse'], ['Data warehouse'], ['ETL / ELT'], ['Modelado relacional y NoSQL'], ['Gobierno y calidad']] },
        { t: 'Inteligencia artificial', d: 'Herramientas de IA para construir y acelerar.', wide: 4, items: [['Claude', 'claude'], ['ChatGPT', 'gpt'], ['Gemini', 'gemini']] },
        { t: 'Metodologías y entorno', d: 'Cómo se organiza y entrega el trabajo.', wide: 12, items: [['Agile · Scrum / Kanban'], ['DevOps'], ['Arquitectura empresarial'], ['Linux', 'linux']] }
      ]
    },
    contact: {
      title: 'Contacto',
      offers: [
        ['Oportunidades laborales', 'Julian está abierto a conversar sobre roles de arquitectura de datos, cloud e inteligencia artificial.'],
        ['Construir algo', 'Para empresas que necesitan una plataforma de datos, una automatización o una aplicación con IA.'],
        ['Conversar', 'También es posible escribir solo para conocerlo y hablar de datos, arquitectura o IA.']
      ]
    },
    foot: { loc: 'Bogotá, Colombia' }
  },
  en: {
    nav: { theme: 'Switch between light and dark mode', skip: 'Skip to content', menu: 'Menu', about: 'About', exp: 'Experience', expertise: 'Expertise', edu: 'Education', build: 'Services', projects: 'Projects', stack: 'Stack', contact: 'Contact' },
    hero: {
      kicker: 'Julian Builes',
      t1: 'DATA & AI', t2: 'ARCHITECT',
      r1: 'Senior Software Engineer', r2: 'Cloud Architect', r3: 'Data & AI Architect',
      lead: 'Technical Lead and AWS Data Architect at Periferia IT Group. Julian designs data platforms and cloud architectures, automates processes and builds AI-powered applications for companies.',
      cta1: 'Contact', cta2: 'View projects'
    },
    stats: { years: 'years in consulting', team: 'people led', github: 'projects on GitHub', ai: 'custom applications' },
    about: {
      title: 'About Julian',
      p1: 'Julian is a Systems Engineer from Pontificia Universidad Javeriana, graduated with honors, and is currently pursuing a Master\'s in Information Technology Architectures at Universidad de los Andes.',
      p2: 'He has close to five years in consulting, with clients in banking, energy (energy retailers and fuel suppliers), industry (supply chains) and construction, among others. In recent years he has focused on data engineering and architecture: data lakes, data warehouses and data-driven process automation, all on AWS, with infrastructure as code and DevOps practices. He has led teams of 15 to 20 people.',
      p3: 'Today he combines that foundation with AI solution architecture: custom applications that automate processes across industries, from simple to complex projects, in a matter of weeks.'
    },
    edu: {
      title: 'Education',
      studies: 'Studies',
      certs: 'Certifications',
      degrees: [
        ['Master\'s in Information Technology Architectures', 'Universidad de los Andes · Bogotá', 'In progress since January 2026', 'assets/uniandes.png', 'Universidad de los Andes logo'],
        ['Systems Engineering', 'Pontificia Universidad Javeriana · Bogotá', 'Graduated with honors · Winner of the "Academic Meeting REDIS 2022"', 'assets/javeriana.png', 'Pontificia Universidad Javeriana logo']
      ],
      certItems: [
        ['AWS Certified Cloud Practitioner', 'Amazon Web Services', 'June 2024', 'assets/aws-cloud-practitioner.png', 'AWS Certified Cloud Practitioner badge']
      ]
    },
    exp: {
      title: 'Experience', path: 'Career path', now: 'Present',
      steps: ['Cloud Ops Engineer', 'Software Engineer', 'Senior Software Engineer', 'Technical Lead'],
      items: [
        { role: 'Technical Lead · AWS Data Architect', org: 'Periferia IT Group', place: 'Bogotá, Colombia', date: 'Jun 2025 – Present', current: true,
          chips: ['Technical leadership', 'Architecture', 'Mentoring'],
          bullets: [
            'Leads AWS cloud data projects, defining technical guidelines, architecture standards and software development best practices for engineering teams.',
            'Designs and presents AWS solution architectures for multiple enterprise clients, including cost estimates, timelines and implementation roadmaps.',
            'Deploys and manages infrastructure as code with Terraform to build secure, scalable and reproducible cloud environments.',
            'Delivers data architecture consulting and defines analytical strategy roadmaps on AWS for corporate clients.',
            'Trains and mentors team members on cloud technologies, AWS services and DevOps practices, applying Scrum and Kanban.'
          ],
          tags: ['AWS', 'Terraform', 'Solution architecture', 'DevOps'] },
        { role: 'Senior Software Engineer · AWS Data', org: 'NTT DATA', place: 'Bogotá, Colombia', date: 'Aug 2024 – Jun 2025', prev: 'Previously: Software Engineer · Aug 2023 – Aug 2024',
          chips: ['Team leadership', 'Data architecture', 'Consulting'],
          bullets: [
            'Led the development and implementation team for enterprise data solutions built on AWS and Python.',
            'Designed and implemented relational (SQL) and non-relational (NoSQL) data models for analytics platforms.',
            'Built and deployed AWS infrastructure with Terraform: Glue, S3, Lambda, Step Functions, DataSync, IAM, Redshift and EventBridge.',
            'Designed ETL/ELT pipelines for data ingestion, processing and consumption at enterprise scale.',
            'Evaluated and proposed alternative cloud architectures for new requirements, aligned with quality and security standards, and delivered consulting directly to enterprise clients.'
          ],
          tags: ['Glue', 'Redshift', 'Step Functions', 'Terraform', 'Python'] },
        { role: 'Cloud Ops Engineer', org: 'Accenture', place: 'Bogotá, Colombia', date: 'Jan 2022 – Aug 2023',
          chips: ['Cloud engineering', 'Big data'],
          bullets: [
            'Developed AWS data solutions using Lambda, S3 and Redshift, applying infrastructure as code with CloudFormation.',
            'Orchestrated complex data workflows with Step Functions for big-data processing and analysis.',
            'Used Python (PySpark, Pandas) to solve large-scale data analytics problems.',
            'Implemented repository branching strategies to organize the team and reduce merge conflicts; maintained production solutions applying Scrum.'
          ],
          tags: ['Lambda', 'S3', 'CloudFormation', 'PySpark'] }
      ]
    },
    expertise: {
      title: 'Expertise',
      lead: 'Five areas where Julian designs, builds and leads.',
      items: [
        ['Cloud Architecture (AWS)', 'AWS solution architectures for enterprise clients: cost estimates, timelines and implementation roadmaps, aligned with quality and security standards.', ['Solution architecture', 'Costs', 'Security']],
        ['Data Engineering', 'Data lakes, lakehouses and data warehouses, with ETL/ELT pipelines for ingestion, processing and consumption, data modeling, and data governance and quality.', ['S3', 'Glue', 'Lake Formation', 'Redshift', 'Athena']],
        ['Artificial Intelligence & AI Agents', 'Custom AI applications that automate processes: assistants, information extraction and internal tools, from working prototype to production in weeks.', ['Applied AI', 'Assistants', 'Python']],
        ['Infrastructure as Code', 'Secure, scalable and reproducible AWS environments with Terraform and CloudFormation, integrated into CI/CD pipelines.', ['Terraform', 'CloudFormation', 'CI/CD']],
        ['Software Engineering & Automation', 'End-to-end web products, APIs and process automation with orchestration, source integration and alerting; version control and DevOps practices for the team.', ['Full stack', 'Step Functions', 'Lambda', 'GitHub']]
      ]
    },
    projects: {
      title: 'Projects',
      lead: 'Case studies from banking, energy, industry and own-product projects. Open each one to see the context, architecture and technologies.',
      visit: 'Visit',
      lbl: { open: 'View case', close: 'Close', ctx: 'Context', prob: 'Challenge', scope: 'Scope', arch: 'Architecture', ref: 'Reference architecture', stack: 'Technologies', res: 'Results', cta: "Let's talk about a similar case" },
      items: [
        { sector: 'Banking & government', title: 'Decentralized transactions', p: 'Decentralizing bank transactions for government use cases and tax assessment.', tags: ['Banking', 'Government', 'Taxes'] },
        { sector: 'Energy', title: 'Machine learning models', p: 'Building machine learning models for the energy sector.', tags: ['Machine learning', 'Energy'] },
        { sector: 'Real estate · Own product', title: 'okave.app', p: 'Rental management platform, 100% designed by Julian.', tags: ['Product', 'Design'], url: 'https://okave.app' },
        { sector: 'Banking · Energy · Industry', title: 'Data lakes & data governance', p: 'Building data lakes, with data quality and data governance.', tags: ['Data lake', 'Data quality', 'Governance'],
          arch: ['Sources', 'S3 by zones', 'Glue · ETL & catalog', 'Lake Formation · governance', 'Athena · Redshift'], archRef: true, stack: ['S3', 'Glue', 'Lake Formation', 'Athena', 'Redshift', 'Terraform'] },
        { sector: 'Banking · Energy · Industry', title: 'Database migration', p: 'Database migration projects.', tags: ['Migration', 'Databases'] },
        { sector: 'Banking · Energy · Industry', title: 'ETL migration', p: 'ETL process migration projects.', tags: ['Migration', 'ETL'] },
        { sector: 'Cloud', title: 'On-premise to cloud', p: 'Connections between on-premise environments and the cloud.', tags: ['Hybrid', 'AWS'] },
        { sector: 'Artificial intelligence', title: 'AI governance', p: 'Management of artificial intelligence governance.', tags: ['Governance', 'AI'] }
      ]
    },
    build: {
      title: 'Services', cta: 'Contact', search: 'Search…',
      items: [
        ['Data platforms', 'Data lake, lakehouse or data warehouse on AWS, from ingestion to consumption, with governance and data quality.', ['S3', 'Glue', 'Redshift', 'Athena']],
        ['Process automation', 'Workflows that replace repetitive manual work: orchestration, source integration and alerting.', ['Step Functions', 'Lambda', 'EventBridge']],
        ['Custom AI applications', 'Assistants, information extraction and internal AI tools, from working prototype to production in weeks.', ['AI', 'Python']],
        ['Web & full-stack apps', 'Complete web products, from front end to back end and database, ready to deploy in the cloud.', ['Full stack', 'APIs', 'AWS']],
        ['AI-generated video', 'Videos and audiovisual pieces generated with AI for brand, product or content.', ['Generative AI', 'Video']],
        ['Infrastructure & DevOps', 'Reproducible AWS environments with Terraform, CI/CD pipelines and team best practices.', ['Terraform', 'CI/CD', 'GitHub']],
        ['Training', 'Team training in AWS, data, DevOps and artificial intelligence, with a hands-on focus.', ['AWS', 'Data', 'AI']],
        ['Consulting', 'Solution architecture, cost estimates and a roadmap before the first line of code is written.', ['Architecture', 'Strategy']]
      ]
    },
    stack: {
      title: 'Tech stack',
      lead: 'The technologies Julian works with, grouped by area.',
      cats: [
        { t: 'AWS data services', d: 'The foundation of the data platforms he designs and deploys.', ic: 'aws', wide: 7, items: [['S3'], ['Glue'], ['Redshift'], ['Athena'], ['Lake Formation'], ['Step Functions'], ['Lambda'], ['DataSync'], ['EventBridge'], ['IAM']] },
        { t: 'Languages', d: 'For pipelines, analytics and automation.', wide: 5, items: [['Python', 'py'], ['PySpark', 'spark'], ['Pandas', 'pandas'], ['Advanced SQL', 'sql'], ['Bash', 'bash']] },
        { t: 'IaC & DevOps', d: 'Reproducible environments and continuous delivery.', wide: 4, items: [['Terraform', 'tf'], ['CloudFormation'], ['GitHub', 'gh'], ['Git', 'git'], ['CI/CD']] },
        { t: 'Data architecture', d: 'Models and patterns for analytics at scale.', wide: 4, items: [['Data lake'], ['Lakehouse'], ['Data warehouse'], ['ETL / ELT'], ['Relational & NoSQL modeling'], ['Governance & quality']] },
        { t: 'Artificial intelligence', d: 'AI tools to build and speed things up.', wide: 4, items: [['Claude', 'claude'], ['ChatGPT', 'gpt'], ['Gemini', 'gemini']] },
        { t: 'Methodologies & environment', d: 'How the work is organized and delivered.', wide: 12, items: [['Agile · Scrum / Kanban'], ['DevOps'], ['Enterprise architecture'], ['Linux', 'linux']] }
      ]
    },
    contact: {
      title: 'Contact',
      offers: [
        ['Job opportunities', 'Julian is open to talking about data architecture, cloud and AI roles.'],
        ['Build something', 'For companies that need a data platform, an automation or an AI application.'],
        ['Say hello', 'It is also possible to write just to get to know him and talk about data, architecture or AI.']
      ]
    },
    foot: { loc: 'Bogotá, Colombia' }
  }
};

const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const LOBE = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.21.0/icons/';
const IC = {
  aws: DEV + 'amazonwebservices/amazonwebservices-original-wordmark.svg',
  py: DEV + 'python/python-original.svg',
  spark: DEV + 'apachespark/apachespark-original.svg',
  pandas: DEV + 'pandas/pandas-original.svg',
  sql: DEV + 'postgresql/postgresql-original.svg',
  tf: DEV + 'terraform/terraform-original.svg',
  git: DEV + 'git/git-original.svg',
  gh: DEV + 'github/github-original.svg',
  linux: DEV + 'linux/linux-original.svg',
  bash: DEV + 'bash/bash-original.svg',
  claude: LOBE + 'claude-color.svg',
  gpt: LOBE + 'openai.svg',
  gemini: LOBE + 'gemini-color.svg'
};
const SPEC_ICONS = [
  '<path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 8.5H7z"/>',
  '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01M12 10v4"/>',
  '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'
];
const svgIc = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

const ICONS = [
  '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3 3 0 0 1 3 3v6.5"/>',
  '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
  '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'
];
const icon = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i]}</svg>`;
const POS = [[12, 24], [33, 11], [55, 24], [44, 47], [17, 53], [12, 79], [34, 88], [56, 73]];

const WA_NUM = '573156167536';
const WA_MSG = { es: 'Hola Julian, vi tu portafolio y me gustaría conversar.', en: "Hi Julian, I saw your portfolio and I'd like to talk." };

const $ = (s, r = document) => r.querySelector(s);
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

function readLang() {
  try { const s = localStorage.getItem('lang'); if (s in I18N) return s; } catch {}
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

let cases = [], openCase = 0;
const dlg = $('#dlg');

function fillCase(i) {
  const c = cases[i], L = I18N[document.documentElement.lang].projects.lbl;
  const sec = (k, body) => body ? `<section class="dlg-s"><h4>${L[k]}</h4>${body}</section>` : '';
  const chips = a => `<div class="tg">${a.map(g => `<span>${g}</span>`).join('')}</div>`;
  $('#dlgBody').innerHTML = `<small class="dlg-k">${c.sector}</small><h3 id="dlgTitle">${c.title}</h3>`
    + sec('ctx', `<p>${c.ctx || c.p}</p>`)
    + sec('prob', c.prob && `<p>${c.prob}</p>`)
    + sec('scope', chips(c.tags))
    + sec(c.archRef ? 'ref' : 'arch', c.arch && `<ol class="arch">${c.arch.map(n => `<li>${n}</li>`).join('')}</ol>`)
    + sec('stack', c.stack && chips(c.stack))
    + sec('res', c.res && `<p>${c.res}</p>`)
    + `<div class="dlg-f">${c.url ? `<a class="pill ghost glass" href="${c.url}" target="_blank" rel="noopener">${I18N[document.documentElement.lang].projects.visit} ↗</a>` : ''}<a class="pill solid" href="#contact" data-close><span>${L.cta}</span><i aria-hidden="true">→</i></a></div>`;
}

function render(lang) {
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = get(t, n.dataset.i18n); });
  $('#theme').setAttribute('aria-label', t.nav.theme);
  $('#burger').setAttribute('aria-label', t.nav.menu);
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

  buildMap(t);

  const mkEdu = cls => ([h, s, d, img, alt]) => { const n = el('article', 'edu-item glass', `<div class="edu-logo ${cls}"><img src="${img}" alt="${alt}" loading="lazy"></div><div class="edu-txt"><b>${h}</b><span>${s}</span><small>${d}</small></div>`); n.dataset.reveal = ''; return n; };
  $('#studies').replaceChildren(...t.edu.degrees.map(mkEdu('uni')));
  $('#certs').replaceChildren(...t.edu.certItems.map(mkEdu('badge')));

  /* experiencia */
  const x = t.exp;
  $('#path').innerHTML = `<span class="path-l">${x.path}</span>` + x.steps.map((n, i) => `<span class="step${i === x.steps.length - 1 ? ' on' : ''}">${n}</span>`).join('<i aria-hidden="true">→</i>');
  $('#timeline').replaceChildren(...x.items.map((it, i) => {
    const li = el('li', 'tl-item' + (it.current ? ' now' : ''),
      `<div class="tl-date"><b>${it.date.split(' – ')[0]}</b><span>${it.date.split(' – ')[1]}</span></div>
       <span class="tl-dot" aria-hidden="true"></span>
       <article class="tl-card glass">
         <div class="chips">${it.chips.map(c => `<span>${c}</span>`).join('')}</div>
         <h3>${it.role}</h3>
         <p class="org"><em>${it.org}</em> · ${it.place}<span class="tl-date-in"> · ${it.date}</span></p>
         ${it.prev ? `<p class="prev">${it.prev}</p>` : ''}
         <ul>${it.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
         <div class="tg">${it.tags.map(g => `<span>${g}</span>`).join('')}</div>
       </article>`);
    li.dataset.reveal = ''; li.style.setProperty('--d', i * 80 + 'ms');
    return li;
  }));

  /* especialidades */
  $('#spec').replaceChildren(...t.expertise.items.map(([h, p, tg], i) => {
    const a = el('article', 'spec glass s' + (i + 1), `<div class="spec-top"><span class="spec-ic">${svgIc(SPEC_ICONS[i])}</span><span class="spec-n">0${i + 1}</span></div><h3>${h}</h3><p>${p}</p><div class="tg">${tg.map(g => `<span>${g}</span>`).join('')}</div>`);
    a.dataset.reveal = ''; a.style.setProperty('--d', i * 70 + 'ms');
    return a;
  }));

  /* casos de estudio */
  cases = t.projects.items;
  $('#cases').replaceChildren(...cases.map((c, i) => {
    const a = el('article', 'case', `<div class="case-top"><span class="case-n">0${i + 1}</span><small>${c.sector}</small></div><h3>${c.title}</h3><p>${c.p}</p><div class="tg">${c.tags.map(g => `<span>${g}</span>`).join('')}</div><button type="button" class="case-open" data-i="${i}"><span>${t.projects.lbl.open}</span><i aria-hidden="true">→</i></button>${c.url ? `<a class="go" href="${c.url}" target="_blank" rel="noopener">${t.projects.visit} ↗</a>` : ''}`);
    a.dataset.reveal = ''; a.style.setProperty('--d', (i % 4) * 70 + 'ms');
    return a;
  }));
  $('#dlgX').setAttribute('aria-label', t.projects.lbl.close);
  if (dlg.open) fillCase(openCase);

  /* stack por categorías */
  const chip = ([n, k]) => `<li>${IC[k] ? `<span class="chip-ic"><img src="${IC[k]}" alt="" loading="lazy" width="16" height="16"></span>` : ''}${n}</li>`;
  $('#stackGrid').replaceChildren(...t.stack.cats.map((c, i) => {
    const a = el('article', 'cat glass', `<header><h3>${c.t}</h3>${c.ic ? `<span class="chip-ic big"><img src="${IC[c.ic]}" alt="" loading="lazy" width="60" height="60"></span>` : ''}</header><p>${c.d}</p><ul class="chips-l">${c.items.map(chip).join('')}</ul>`);
    a.style.setProperty('--w', c.wide); a.dataset.reveal = ''; a.style.setProperty('--d', i * 60 + 'ms');
    return a;
  }));

  $('#offers').replaceChildren(...t.contact.offers.map(([h, p], i) => {
    const o = el('article', 'offer glass', `<b>${h}</b><p>${p}</p>`);
    o.dataset.reveal = ''; o.style.setProperty('--d', i * 90 + 'ms');
    return o;
  }));

  const wa = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(WA_MSG[lang])}`;
  $('#waLink').href = wa;
  $('#waFab').href = wa;

  observe();
  bindGlass();
}

/* mapa de nodos */
let sel = 0, zoom = 1, mapT = null;
const mq = matchMedia('(max-width: 1100px)');
const mapEl = $('#map'), stage = $('#stage'), nodesEl = $('#nodes'), detail = $('#detail');

function buildMap(t) {
  mapT = t;
  $('#q').placeholder = t.build.search;
  nodesEl.replaceChildren(...t.build.items.map(([h], i) => {
    const b = el('button', 'node', `<span class="ic">${icon(i)}</span><b>${h}</b>`);
    b.type = 'button';
    b.style.setProperty('--x', POS[i][0]); b.style.setProperty('--y', POS[i][1]);
    b.style.setProperty('--d', (i * -0.9) + 's');
    b.addEventListener('click', () => select(i, true));
    return b;
  }));
  select(sel, false);
  drawFlow();
  filter();
}

function select(i, animate) {
  sel = i;
  const [h, p, tg] = mapT.build.items[i];
  [...nodesEl.children].forEach((n, k) => n.setAttribute('aria-pressed', String(k === i)));
  detail.innerHTML = `<div class="top"><span>0${i + 1} / 0${mapT.build.items.length}</span>${icon(i)}</div><h3>${h}</h3><p>${p}</p><div class="tg">${tg.map(x => `<span>${x}</span>`).join('')}</div><div class="more"><a href="#contact">${mapT.build.cta} →</a></div>`;
  if (animate) { detail.classList.remove('swap'); void detail.offsetWidth; detail.classList.add('swap'); }
  drawLink();
}

function drawFlow() {
  const w = stage.clientWidth, h = stage.clientHeight;
  const pts = POS.map(([x, y]) => [x * w / 100, y * h / 100]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
  }
  document.querySelectorAll('#flow path').forEach(p => p.setAttribute('d', d));
}

function drawLink() {
  const path = $('#link path');
  if (mq.matches) { path.removeAttribute('d'); return; }
  const m = mapEl.getBoundingClientRect(), n = nodesEl.children[sel]?.getBoundingClientRect(), c = detail.getBoundingClientRect();
  if (!n || !c.width) return;
  const x1 = n.right - m.left - 4, y1 = n.top + n.height / 2 - m.top;
  const x2 = c.left - m.left, y2 = Math.min(Math.max(y1, c.top - m.top + 30), c.bottom - m.top - 30);
  const k = Math.max(60, (x2 - x1) / 2);
  path.setAttribute('d', `M${x1},${y1} C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`);
}

function filter() {
  const q = $('#q').value.trim().toLowerCase();
  mapT.build.items.forEach(([h, p, tg], i) => {
    nodesEl.children[i].classList.toggle('dim', !!q && !(h + ' ' + p + ' ' + tg.join(' ')).toLowerCase().includes(q));
  });
}

function setZoom(z) {
  zoom = Math.min(1.5, Math.max(.7, z));
  stage.style.transform = `scale(${zoom})`;
  drawLink(); setTimeout(drawLink, 950);
}
$('#zin').addEventListener('click', () => setZoom(zoom + .15));
$('#zout').addEventListener('click', () => setZoom(zoom - .15));
$('#q').addEventListener('input', filter);
addEventListener('resize', () => { drawFlow(); drawLink(); });
mq.addEventListener('change', () => { drawFlow(); drawLink(); });
$('#sky').replaceChildren(...Array.from({ length: 80 }, () => {
  const s = document.createElement('i'), z = Math.random() < .15 ? 3 : 2;
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${z}px;height:${z}px;--d:${(Math.random() * 4).toFixed(2)}s`;
  return s;
}));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
function observe() { document.querySelectorAll('[data-reveal]:not(.in)').forEach(n => io.observe(n)); }

/* glass: reflejo que sigue al puntero */
function bindGlass() {
  document.querySelectorAll('.glass:not([data-g])').forEach(n => {
    n.dataset.g = '1';
    n.addEventListener('pointermove', e => {
      const r = n.getBoundingClientRect();
      n.style.setProperty('--mx', e.clientX - r.left + 'px');
      n.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });
}

/* progreso + parallax + línea de tiempo */
const bar = $('#bar'), pars = [...document.querySelectorAll('[data-par]')], tl = $('#timeline');
let tick = false;
function update() {
  tick = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  pars.forEach(p => p.style.setProperty('--py', scrollY * p.dataset.par + 'px'));
  const r = tl.getBoundingClientRect();
  tl.style.setProperty('--tp', Math.min(1, Math.max(0, (innerHeight * .65 - r.top) / r.height)).toFixed(3));
}
function onScroll() { if (!tick) { tick = true; requestAnimationFrame(update); } }
addEventListener('scroll', onScroll, { passive: true });

/* menú móvil */
const navEl = $('.nav'), burger = $('#burger');
const setMenu = o => { navEl.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); };
burger.addEventListener('click', () => setMenu(!navEl.classList.contains('open')));
$('#links').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.nav')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* enlace activo según la sección visible */
const navLinks = [...document.querySelectorAll('#links a')];
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => { const s = $(a.getAttribute('href')); if (s) secObs.observe(s); });

/* casos de estudio (diálogo) */
$('#cases').addEventListener('click', e => {
  const b = e.target.closest('.case-open');
  if (!b) return;
  openCase = +b.dataset.i; fillCase(openCase);
  dlg.showModal(); document.documentElement.classList.add('lock');
});
const closeDlg = () => dlg.close();
$('#dlgX').addEventListener('click', closeDlg);
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) closeDlg(); });
dlg.addEventListener('close', () => document.documentElement.classList.remove('lock'));

/* tema */
const root = document.documentElement;
const metaTheme = document.querySelector('meta[name="theme-color"]');
const syncMeta = () => metaTheme?.setAttribute('content', root.dataset.theme === 'light' ? '#f5f0ea' : '#0b0a0a');
$('#theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
  syncMeta();
});
syncMeta();

/* idioma */
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
  try { localStorage.setItem('lang', b.dataset.lang); } catch {}
  render(b.dataset.lang);
}));

/* foto: assets/julian.webp se declara en el HTML; si falla se prueban png/jpg y, si no hay ninguna, el hero se reorganiza sin foto */
(function portrait() {
  const fig = $('#portrait'), img = $('img', fig), alt = ['assets/julian.png', 'assets/julian.jpg'];
  const fail = () => { const n = alt.shift(); if (n) img.src = n; else { fig.hidden = true; fig.closest('.hero').classList.add('no-photo'); } };
  img.addEventListener('error', fail);
  if (img.complete && img.naturalWidth === 0) fail();
})();

fetch('https://api.github.com/users/juliancho147').then(r => r.ok ? r.json() : null).then(d => {
  if (d?.public_repos) $('#ghCount').textContent = d.public_repos;
}).catch(() => {});

$('#yr').textContent = new Date().getFullYear();
render(readLang());
onScroll();
