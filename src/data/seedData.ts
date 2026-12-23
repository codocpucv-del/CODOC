import type { CodocDatabase } from '../types/codoc';

export const SEED_DATA: CodocDatabase = {
  "siteSettings": {
    "heroTitle": "Comunicación Digital, Operadores y Conectores",
    "aboutParagraph": "Somos Comunicación Digital, Operadores y Conectores (CODOC), un grupo de investigación dedicado al estudio del discurso digital en español. Nos interesan especialmente los recursos lingüísticos que intervienen en la organización del texto, la argumentación, la expresión de la subjetividad y la interacción. Centramos nuestro trabajo en el análisis de conectores, operadores discursivos y construcciones semilibres. Para ello, articulamos la macrosintaxis, la pragmática y la lingüística de corpus con el estudio de las asociaciones entre forma y función. Partimos de que estas unidades varían de manera notable, tanto en su forma como en su función, en las interacciones digitales. Junto a las expresiones ya registradas en repertorios especializados, aparecen usos polifuncionales y patrones parcialmente fijados. Para identificarlos, atendemos a su estructura, a su posición y a cómo funcionan en contexto. Por eso, estudiamos estas regularidades sin limitarnos a buscar formas ya inventariadas y sin asumir que toda expresión variable sea una construcción discursiva.",
    "heroImageUrl": "./assets/hero_sausalito.jpg",
    "groupPhotoUrl": "./assets/hero_sausalito.jpg",
    "instagramUrl": "",
    "youtubeUrl": ""
  },
  "researchLines": [
    {
      "id": "line-1",
      "tag": "Línea Central",
      "title": "Conectores, operadores discursivos y construcciones semilibres en español digital",
      "description": "Articulación entre macrosintaxis, pragmática, lingüística de corpus y lingüística informatizada para analizar la variación formal, la polifuncionalidad y los procesos de fijación de unidades discursivas en redes sociales e interacciones digitales.",
      "examples": [
        {
          "quote": "«Me gustó el análisis, igual habría que revisar el contexto histórico.»",
          "explanation": "Uso discursivo: «igual» opera como conector contraargumentativo atenuado en posición inicial de cláusula."
        },
        {
          "quote": "«No digo que esté mal, o sea, falta una fuente verificable.»",
          "explanation": "Uso discursivo: «o sea» funciona como reformulador explicativo y atenuador del desacuerdo en interacción digital."
        }
      ],
      "antiexamples": [
        {
          "quote": "«*Este resultado es igual al del año pasado.»",
          "explanation": "Antiejemplo (uso no discursivo): «igual» actúa como adjetivo comparativo integrado en la oración, no como conector ni operador."
        },
        {
          "quote": "«*El plan de estudios nuevo incluye dos talleres.»",
          "explanation": "Antiejemplo (uso no discursivo): «plan» funciona como sustantivo literal, no como el operador aproximador «en plan»."
        }
      ],
      "displayOrder": 1
    },
    {
      "id": "line-2",
      "tag": "Línea Metodológica",
      "title": "Lingüística de corpus y lingüística informatizada aplicada al discurso",
      "description": "Diseño de protocolos replicables de recopilación ética, anotación formal-funcional y análisis semiautomático de corpus digitales, académicos y especializados en español.",
      "examples": [
        {
          "quote": "«A todo esto, ¿alguien encontró el informe completo?»",
          "explanation": "Unidad fijada en entorno digital: operador digresor que abre un subtópico colaborativo en el hilo de comentarios."
        },
        {
          "quote": "«Nadie revisó la metodología, por ende se repitieron las mismas dudas.»",
          "explanation": "Conector consecutivo de registro semiculto empleado en argumentación digital para enlazar causa y consecuencia."
        }
      ],
      "antiexamples": [
        {
          "quote": "«*Se refirió a todo esto durante la presentación.»",
          "explanation": "Antiejemplo (uso no discursivo): «a todo esto» funciona como complemento preposicional referencial literal."
        }
      ],
      "displayOrder": 2
    }
  ],
  "teamMembers": [
    {
      "id": "mem-hernan",
      "slug": "hernan-robledo",
      "fullName": "Dr. Hernán Robledo Nakagawa",
      "roleTitle": "Director · Investigador Responsable",
      "academicDegree": "Doctor en Lingüística · Pontificia Universidad Católica de Valparaíso",
      "bioThirdPerson": "Doctor en Lingüística por la Pontificia Universidad Católica de Valparaíso (2021), investigador asociado y profesor agregado del Instituto de Literatura y Ciencias del Lenguaje (ILCL) de esta universidad. Su especialización comprende la lingüística del texto y del discurso, la pragmática y la lingüística de corpus, con énfasis en los marcadores del discurso, los conectores y los operadores discursivos. Fue investigador responsable del proyecto Fondecyt de Postdoctorado 3230617, ANID (2023-2026), \"Variación formal de marcadores del discurso en español: extracción y clasificación de variantes mediante técnicas semiautomáticas de explotación de corpus\". Actualmente es investigador responsable del proyecto Fondecyt de Iniciación 11260185, ANID (2026-2029), \"Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales\". Esta investigación articula el análisis lingüístico-discursivo con procedimientos de lingüística informatizada para la recopilación y tratamiento de corpus de discurso digital. Ha publicado artículos en revistas especializadas (WoS, Scopus, SciELO), es miembro de diversas asociaciones de lingüística y estudios del discurso (SOCHIL, ALFAL, AIH, ALED, RECoD, AAHD) y ha sido evaluador de artículos especializados para distintas revistas científicas.",
      "personalLines": [
        "Conectores y operadores discursivos",
        "Lingüística del texto y del discurso",
        "Pragmática y macrosintaxis digital",
        "Lingüística de corpus y lingüística informatizada"
      ],
      "photoUrl": "./assets/hernan.jpg",
      "photoPosition": "center 18%",
      "monogram": "HR",
      "institutionalEmail": "hernan.robledo@pucv.cl",
      "showEmail": false,
      "orcidUrl": "https://orcid.org/0000-0002-4228-8765",
      "scholarUrl": "https://scholar.google.com/citations?user=YiTQF-YAAAAJ&hl=es",
      "researchgateUrl": "https://www.researchgate.net/profile/Hernan-Robledo-Nakagawa",
      "academiaUrl": "https://pucv.academia.edu/HRobledo",
      "displayOrder": 1,
      "isActive": true
    },
    {
      "id": "mem-jorge",
      "slug": "jorge-sandoval",
      "fullName": "Jorge Sandoval Cárcamo",
      "roleTitle": "Personal Técnico",
      "academicDegree": "Dr.(c) en Lingüística · Pontificia Universidad Católica de Valparaíso",
      "bioThirdPerson": "Jorge Sandoval Cárcamo es un lingüista e investigador chileno, candidato a doctor en Lingüística por la Pontificia Universidad Católica de Valparaíso (PUCV) en calidad de becario ANID, y Diplomado en Lingüística de Corpus y Computacional por el Instituto Caro y Cuervo. Es Magíster en Lingüística Española, Licenciado en Lengua y Literatura Hispánica con mención en Lingüística y Diplomado en Metodologías para la Enseñanza de Español como Segundo Idioma por la Universidad de Chile. Actualmente se desempeña como profesor agregado en la PUCV y como personal técnico en proyectos FONDECYT enfocados en macrosintaxis del español digital y discurso sobre inteligencia artificial. Sus líneas de investigación principales son la sociolingüística, la pragmática, el análisis del discurso y la lingüística de corpus. Cuenta con ocho publicaciones académicas en revistas como Normas, Revista Signos, Estudios Filológicos, Oralia, Boletín de Filología y Nueva Revista del Pacífico, sumado a una quincena de ponencias presentadas en congresos nacionales e internacionales en Chile, Argentina, Perú, Colombia, España y Estados Unidos.",
      "personalLines": [
        "Sociolingüística",
        "Pragmática",
        "Análisis del discurso",
        "Lingüística de corpus"
      ],
      "photoUrl": "./assets/jorge.jpg",
      "photoPosition": "center 26%",
      "monogram": "JS",
      "institutionalEmail": "jorge.sandoval@pucv.cl",
      "showEmail": false,
      "orcidUrl": "https://orcid.org/0000-0003-2640-6124",
      "scholarUrl": "https://scholar.google.com/citations?user=pJyC79QAAAAJ&hl=es",
      "researchgateUrl": "https://www.researchgate.net/profile/Jorge-Carcamo-2",
      "displayOrder": 2,
      "isActive": true
    },
    {
      "id": "mem-vannia",
      "slug": "vannia-fernandez",
      "fullName": "Vannia Marion de Jesús Fernández-Mutis",
      "roleTitle": "Personal Técnico",
      "academicDegree": "Magíster (c) en Lingüística Aplicada · Pontificia Universidad Católica de Valparaíso",
      "bioThirdPerson": "Vannia es licenciada en Lingüística y Literatura por la Pontificia Universidad Católica de Valparaíso (PUCV), candidata a magíster en Lingüística Aplicada en la misma casa de estudios con beca ANID y diplomada en Inteligencia Artificial por la PUCV. Sus líneas de investigación abarcan el análisis del discurso, la lingüística de corpus y la lingüística computacional. Se desempeña como profesora agregada en el Instituto de Literatura y Ciencias del Lenguaje (ILCL) de la PUCV, donde imparte docencia en escritura académica. Su trabajo investigativo integra metodologías cualitativas y programación en Python para el estudio de corpus, con énfasis en el diseño de procedimientos computacionales híbridos para examinar imaginarios sociotécnicos de la inteligencia artificial en prensa. Ha presentado sus resultados en congresos nacionales e internacionales de lingüística y estudios del discurso, y en 2026 recibió el Reconocimiento a la proyección en investigación otorgado por el ILCL de la PUCV. En este proyecto participa como personal técnico, a cargo de la preparación del corpus y el desarrollo de clasificadores lingüísticos.",
      "personalLines": [
        "Análisis del discurso",
        "Lingüística de corpus",
        "Escritura académica",
        "Inteligencia artificial y corpus"
      ],
      "photoUrl": null,
      "photoPosition": "center 20%",
      "monogram": "VF",
      "institutionalEmail": "vannia.fernandez@pucv.cl",
      "showEmail": false,
      "orcidUrl": "https://orcid.org/0009-0006-3140-1183",
      "displayOrder": 3,
      "isActive": true
    },
    {
      "id": "mem-javier",
      "slug": "javier-obreque",
      "fullName": "Javier Obreque Zamora",
      "roleTitle": "Tesista Doctoral",
      "academicDegree": "Dr.(c) en Lingüística · Pontificia Universidad Católica de Valparaíso",
      "bioThirdPerson": "Javier Obreque es un lingüista e investigador chileno, candidato a Doctor en Lingüística por la Pontificia Universidad Católica de Valparaíso (PUCV), en calidad de becario de la Agencia Nacional de Investigación y Desarrollo (ANID), y Diplomado en Lingüística de Corpus y Computacional por el Instituto Caro y Cuervo (Colombia). Es Profesor de Castellano y Comunicación y Magíster en Lingüística Aplicada por la PUCV. Se desempeña como profesor agregado del Instituto de Literatura y Ciencias del Lenguaje (ILCL) de esta universidad. Sus líneas de especialización comprenden el análisis del discurso, la lingüística textual y de corpus, la semántica léxica y la lingüística informatizada, con especial interés en el estudio de los mecanismos lingüísticos de la subjetividad y las herramientas de procesamiento aplicadas al análisis de textos. Ha participado en diversos proyectos de investigación financiados por ANID y cuenta con publicaciones en revistas especializadas y ponencias en congresos nacionales e internacionales.",
      "personalLines": [
        "Análisis del discurso y subjetividad científica",
        "Lingüística textual y de corpus",
        "Semántica léxica",
        "Procesamiento y lingüística informatizada"
      ],
      "photoUrl": "./assets/javier.jpg",
      "photoPosition": "center 20%",
      "monogram": "JO",
      "institutionalEmail": "javier.obreque@pucv.cl",
      "showEmail": false,
      "orcidUrl": "https://orcid.org/0009-0004-6077-665X",
      "scholarUrl": "https://scholar.google.com/citations?hl=es&user=FmYnX30AAAAJ",
      "displayOrder": 4,
      "isActive": true
    },
    {
      "id": "mem-maximiliano",
      "slug": "maximiliano-cordovez",
      "fullName": "Maximiliano Elías Cordovez Fernández",
      "roleTitle": "Tesista de Magíster",
      "academicDegree": "Magíster (c) en Lingüística Aplicada · Pontificia Universidad Católica de Valparaíso",
      "bioThirdPerson": "Licenciado en Lingüística y Literatura con mención en Lingüística Aplicada, Licenciado en Educación y Profesor de Castellano y Comunicación por la Pontificia Universidad Católica de Valparaíso (PUCV). Actualmente es estudiante de Magíster en Lingüística Aplicada en la misma casa de estudios. Su línea de investigación se centra en el análisis del discurso, la alfabetización académica, la lingüística de corpus y la implementación de inteligencia artificial (IA) en estudios del lenguaje. Al presente, se encuentra desarrollando su tesis de magíster vinculada al estudio y comparación de rasgos lexicogramaticales de textos escritos por humanos y generados por IA. Cuenta con publicaciones vinculadas al análisis del discurso y al uso de la inteligencia artificial, ha participado en diversos proyectos FONDECYT y ha sido ponente en congresos internacionales como AIH (2025), SOCHIL (2025), ALES (2023; 2025) y PRISMA (2026).",
      "personalLines": [
        "Análisis del discurso",
        "Alfabetización académica",
        "Lingüística de corpus",
        "Estudios del lenguaje e inteligencia artificial"
      ],
      "photoUrl": "./assets/maxi.jpg",
      "photoPosition": "center 42%",
      "monogram": "MC",
      "institutionalEmail": "maximiliano.cordovez@pucv.cl",
      "showEmail": false,
      "orcidUrl": "https://orcid.org/0009-0002-3365-1451",
      "scholarUrl": "https://scholar.google.com/citations?user=VRQpHJIAAAAJ&hl=es",
      "researchgateUrl": "https://www.researchgate.net/profile/Maximiliano-Cordovez-Fernandez",
      "displayOrder": 5,
      "isActive": true
    },
    {
      "id": "mem-bruno",
      "slug": "bruno-munoz",
      "fullName": "Bruno Muñoz Inostroza",
      "roleTitle": "Ingeniero en Informática · Desarrollador Full Stack",
      "roleGroup": "colaboradores",
      "academicDegree": "Ingeniero en Informática",
      "bioThirdPerson": "Ingeniero en Informática con formación en gestión de proyectos y arquitectura de software. Especializado en back-end con Python (Django) y con experiencia práctica como desarrollador Full Stack en Node.js, Angular, Ionic y React para aplicaciones web y móviles. Cuenta con experiencia en el ciclo completo de vida del software, despliegue en AWS, gestión bajo metodologías ágiles (SCRUM) y Azure DevOps, e integración de herramientas de Inteligencia Artificial para optimizar el desarrollo.",
      "personalLines": [
        "Arquitectura de software",
        "Desarrollo Full Stack",
        "Inteligencia artificial aplicada",
        "Plataforma web CODOC"
      ],
      "photoUrl": null,
      "photoPosition": "center 20%",
      "monogram": "BM",
      "institutionalEmail": "bruno.munozinostroza@gmail.com",
      "showEmail": true,
      "linkedinUrl": "https://www.linkedin.com/in/bruno-mu%C3%B1oz-4a8190357/",
      "websiteUrl": "https://qymera.cl",
      "displayOrder": 6,
      "isActive": true
    },
    {
      "id": "mem-rogelio-nazar",
      "slug": "rogelio-nazar",
      "fullName": "Rogelio Nazar",
      "roleTitle": "Colaborador",
      "roleGroup": "colaboradores",
      "academicDegree": "",
      "bioThirdPerson": "",
      "personalLines": [],
      "photoUrl": null,
      "photoPosition": "center 20%",
      "monogram": "RN",
      "showEmail": false,
      "displayOrder": 7,
      "isActive": true
    },
    {
      "id": "mem-irene-renau",
      "slug": "irene-renau",
      "fullName": "Irene Renau",
      "roleTitle": "Colaboradora",
      "roleGroup": "colaboradores",
      "academicDegree": "",
      "bioThirdPerson": "",
      "personalLines": [],
      "photoUrl": null,
      "photoPosition": "center 20%",
      "monogram": "IR",
      "showEmail": false,
      "displayOrder": 8,
      "isActive": true
    }
  ],
  "projects": [
    {
      "id": "proj-11260185",
      "code": "ANID · Fondecyt de Iniciación 11260185",
      "title": "Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales",
      "fundingAgency": "Agencia Nacional de Investigación y Desarrollo (ANID) · PUCV",
      "period": "2026 – 2029",
      "status": "Vigente",
      "principalInvestigator": "Dr. Hernán Robledo Nakagawa",
      "summary": "Proyecto principal que impulsa las líneas actuales del grupo CODOC. Articula la macrosintaxis, la pragmática, la lingüística de corpus y la lingüística informatizada para detectar, anotar y describir la variación formal, la polifuncionalidad y los procesos de fijación de conectores, operadores discursivos y construcciones semilibres en interacciones digitales en español.",
      "displayOrder": 1
    },
    {
      "id": "proj-3230617",
      "code": "ANID · Fondecyt de Postdoctorado 3230617",
      "title": "Marcadores del discurso en español: extracción y clasificación de variantes mediante técnicas semiautomáticas de explotación de corpus",
      "fundingAgency": "Agencia Nacional de Investigación y Desarrollo (ANID) · PUCV",
      "period": "2023 – 2026",
      "status": "Antecedente",
      "principalInvestigator": "Dr. Hernán Robledo Nakagawa",
      "hostResearcher": "Dra. Irene Renau (PUCV)",
      "summary": "Proyecto antecedente directo que consolidó el marco teórico y metodológico para la extracción y clasificación semiautomática de variantes formales de marcadores discursivos en corpus digitales y académicos del español, dando origen al equipo y a la agenda de investigación de CODOC.",
      "displayOrder": 2
    }
  ],
  "publications": [
    {
      "id": "pub-1",
      "title": "Variación formal de los marcadores del discurso en introducciones de TFG de ingeniería: propuesta de modelo de paradigmas formal-funcionales",
      "authors": "Robledo, H., & Rodríguez, A",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "yearLabel": "En evaluación",
      "pubType": "Artículo",
      "venue": "Manuscrito enviado a revista Forma y Función, Scopus",
      "apaCitation": "Robledo, H., & Rodríguez, A. (en evaluación). Variación formal de los marcadores del discurso en introducciones de TFG de ingeniería: propuesta de modelo de paradigmas formal-funcionales [Manuscrito enviado a revista Forma y Función, Scopus].",
      "bibtex": "@article{codoc_pub_1_2026,\n  author = {Robledo, H., & Rodríguez, A},\n  title = {Variación formal de los marcadores del discurso en introducciones de TFG de ingeniería: propuesta de modelo de paradigmas formal-funcionales},\n  journal = {Manuscrito enviado a revista Forma y Función, Scopus},\n  year = {2026}\n}"
    },
    {
      "id": "pub-2",
      "title": "Variantes formales de marcadores del discurso en español: exploración en resúmenes de artículos de investigación lingüística",
      "authors": "Robledo, H., & Aguilar, C",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Literatura y Lingüística, 53, 485–516",
      "doiOrUrl": "https://doi.org/10.29344/0717621X.53.4025",
      "apaCitation": "Robledo, H., & Aguilar, C. (2026). Variantes formales de marcadores del discurso en español: exploración en resúmenes de artículos de investigación lingüística. Literatura y Lingüística, 53, 485–516. https://doi.org/10.29344/0717621X.53.4025",
      "bibtex": "@article{codoc_pub_2_2026,\n  author = {Robledo, H., & Aguilar, C},\n  title = {Variantes formales de marcadores del discurso en español: exploración en resúmenes de artículos de investigación lingüística},\n  journal = {Literatura y Lingüística, 53, 485–516},\n  year = {2026}\n  url = {https://doi.org/10.29344/0717621X.53.4025},\n}"
    },
    {
      "id": "pub-3",
      "title": "Lexical Cohesion Mechanisms in the Construction of Discursive Representations: The Case of Trans Identities in Online News",
      "authors": "Robledo, H., & Araya, G",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Íkala. Revista de lenguaje y cultura, 31(2)",
      "doiOrUrl": "https://doi.org/10.17533/udea.ikala.362587",
      "apaCitation": "Robledo, H., & Araya, G. (2026). Lexical Cohesion Mechanisms in the Construction of Discursive Representations: The Case of Trans Identities in Online News. Íkala. Revista de lenguaje y cultura, 31(2). https://doi.org/10.17533/udea.ikala.362587",
      "bibtex": "@article{codoc_pub_3_2026,\n  author = {Robledo, H., & Araya, G},\n  title = {Lexical Cohesion Mechanisms in the Construction of Discursive Representations: The Case of Trans Identities in Online News},\n  journal = {Íkala. Revista de lenguaje y cultura, 31(2)},\n  year = {2026}\n  url = {https://doi.org/10.17533/udea.ikala.362587},\n}"
    },
    {
      "id": "pub-4",
      "title": "Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español",
      "authors": "Robledo, H., & Opazo, M",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Artículo",
      "venue": "Lengua y Habla, 30, 61–87",
      "doiOrUrl": "http://erevistas.saber.ula.ve/index.php/lenguayhabla/article/view/21809",
      "apaCitation": "Robledo, H., & Opazo, M. (2025). Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español. Lengua y Habla, 30, 61–87. http://erevistas.saber.ula.ve/index.php/lenguayhabla/article/view/21809",
      "bibtex": "@article{codoc_pub_4_2025,\n  author = {Robledo, H., & Opazo, M},\n  title = {Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español},\n  journal = {Lengua y Habla, 30, 61–87},\n  year = {2025}\n  url = {http://erevistas.saber.ula.ve/index.php/lenguayhabla/article/view/21809},\n}"
    },
    {
      "id": "pub-5",
      "title": "A proposal for the inductive categorisation of parenthetical discourse markers in Spanish using parallel corpora",
      "authors": "Robledo, H., & Nazar, R",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2023,
      "pubType": "Artículo",
      "venue": "International Journal of Corpus Linguistics, 28(4), 500–527",
      "doiOrUrl": "https://doi.org/10.1075/ijcl.20017.rob",
      "apaCitation": "Robledo, H., & Nazar, R. (2023). A proposal for the inductive categorisation of parenthetical discourse markers in Spanish using parallel corpora. International Journal of Corpus Linguistics, 28(4), 500–527. https://doi.org/10.1075/ijcl.20017.rob",
      "bibtex": "@article{codoc_pub_5_2023,\n  author = {Robledo, H., & Nazar, R},\n  title = {A proposal for the inductive categorisation of parenthetical discourse markers in Spanish using parallel corpora},\n  journal = {International Journal of Corpus Linguistics, 28(4), 500–527},\n  year = {2023}\n  url = {https://doi.org/10.1075/ijcl.20017.rob},\n}"
    },
    {
      "id": "pub-6",
      "title": "Estilos de aprendizaje y metacognición en la Práctica Profesional ",
      "authors": "Barría, V., Martínez, R., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Artículo",
      "venue": "Praxis & Saber, 13(35), e14460 ",
      "doiOrUrl": "https://doi.org/10.19053/22160159.v13.n35.2022.14460",
      "apaCitation": "Barría, V., Martínez, R., & Robledo, H. (2022). Estilos de aprendizaje y metacognición en la Práctica Profesional . Praxis & Saber, 13(35), e14460 . https://doi.org/10.19053/22160159.v13.n35.2022.14460",
      "bibtex": "@article{codoc_pub_6_2022,\n  author = {Barría, V., Martínez, R., & Robledo, H},\n  title = {Estilos de aprendizaje y metacognición en la Práctica Profesional },\n  journal = {Praxis & Saber, 13(35), e14460 },\n  year = {2022}\n  url = {https://doi.org/10.19053/22160159.v13.n35.2022.14460},\n}"
    },
    {
      "id": "pub-7",
      "title": "Corpus-Based Methods for Recognizing the Gender of Anthroponyms",
      "authors": "Nazar, R., Renau, I., Acosta, N., Robledo, H., Soliman, M., & Zamora, S",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2021,
      "pubType": "Artículo",
      "venue": "Names. A Journal of Onomastics, 69(3), 16–27",
      "doiOrUrl": "https://doi.org/10.5195/names.2021.2238",
      "apaCitation": "Nazar, R., Renau, I., Acosta, N., Robledo, H., Soliman, M., & Zamora, S. (2021). Corpus-Based Methods for Recognizing the Gender of Anthroponyms. Names. A Journal of Onomastics, 69(3), 16–27. https://doi.org/10.5195/names.2021.2238",
      "bibtex": "@article{codoc_pub_7_2021,\n  author = {Nazar, R., Renau, I., Acosta, N., Robledo, H., Soliman, M., & Zamora, S},\n  title = {Corpus-Based Methods for Recognizing the Gender of Anthroponyms},\n  journal = {Names. A Journal of Onomastics, 69(3), 16–27},\n  year = {2021}\n  url = {https://doi.org/10.5195/names.2021.2238},\n}"
    },
    {
      "id": "pub-8",
      "title": "Clasificación automatizada de marcadores discursivos",
      "authors": "Robledo, H., & Nazar, R",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2018,
      "pubType": "Artículo",
      "venue": "Procesamiento del Lenguaje Natural, 61, 109–116",
      "doiOrUrl": "https://doi.org/10.26342/2018-61-12",
      "apaCitation": "Robledo, H., & Nazar, R. (2018). Clasificación automatizada de marcadores discursivos. Procesamiento del Lenguaje Natural, 61, 109–116. https://doi.org/10.26342/2018-61-12",
      "bibtex": "@article{codoc_pub_8_2018,\n  author = {Robledo, H., & Nazar, R},\n  title = {Clasificación automatizada de marcadores discursivos},\n  journal = {Procesamiento del Lenguaje Natural, 61, 109–116},\n  year = {2018}\n  url = {https://doi.org/10.26342/2018-61-12},\n}",
      "awardNote": "este trabajo fue ganador del Best Presented Paper Award, recibido en septiembre de 2018 en Sevilla, España"
    },
    {
      "id": "pub-9",
      "title": "Dismark and Text·a·Gram: Automatic identification and categorization of discourse markers in texts",
      "authors": "Nazar, R., Renau, I., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Capítulo",
      "venue": "In C.-M. Popescu & O.-A. Dută (eds.), Discourse markers in Romance languages: Crosslinguistic approaches in Romance and beyond, 165-184. Peter Lang",
      "doiOrUrl": "https://doi.org/10.3726/b20640",
      "apaCitation": "Nazar, R., Renau, I., & Robledo, H. (2024). Dismark and Text·a·Gram: Automatic identification and categorization of discourse markers in texts. In C.-M. Popescu & O.-A. Dută (eds.), Discourse markers in Romance languages: Crosslinguistic approaches in Romance and beyond, 165-184. Peter Lang. https://doi.org/10.3726/b20640",
      "bibtex": "@incollection{codoc_pub_9_2024,\n  author = {Nazar, R., Renau, I., & Robledo, H},\n  title = {Dismark and Text·a·Gram: Automatic identification and categorization of discourse markers in texts},\n  booktitle = {In C.-M. Popescu & O.-A. Dută (eds.), Discourse markers in Romance languages: Crosslinguistic approaches in Romance and beyond, 165-184. Peter Lang},\n  year = {2024}\n  url = {https://doi.org/10.3726/b20640},\n}"
    },
    {
      "id": "pub-10",
      "title": "Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Seminario",
      "venue": "Seminario dictado en el Grupo Neolcyt, Facultad de Filosofía y Letras, Universitat Autònoma de Barcelona. Barcelona, España.",
      "pdfUrl": "./documents/Seminario_UABarcelona_2026_Hernan_Robledo.pdf",
      "apaCitation": "Robledo, H. (julio de 2026). Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales. Seminario dictado en el Grupo Neolcyt, Facultad de Filosofía y Letras, Universitat Autònoma de Barcelona. Barcelona, España.",
      "bibtex": "@misc{codoc_pub_10_2026,\n  author = {Robledo, H},\n  title = {Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales},\n  howpublished = {Seminario dictado en el Grupo Neolcyt, Facultad de Filosofía y Letras, Universitat Autònoma de Barcelona. Barcelona, España.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-11",
      "title": "A proposal for the inductive categorization of Spanish discourse markers using parallel corpora",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2018,
      "pubType": "Seminario",
      "venue": "Seminario dictado en el Tuesday NLP at Edinburgh Seminar Series. Institute for Language, Cognition and Computation (ILCC), School of Informatics, University of Edinburgh. Edimburgo, Reino Unido.",
      "apaCitation": "Robledo, H. (octubre de 2018). A proposal for the inductive categorization of Spanish discourse markers using parallel corpora. Seminario dictado en el Tuesday NLP at Edinburgh Seminar Series. Institute for Language, Cognition and Computation (ILCC), School of Informatics, University of Edinburgh. Edimburgo, Reino Unido.",
      "bibtex": "@misc{codoc_pub_11_2018,\n  author = {Robledo, H},\n  title = {A proposal for the inductive categorization of Spanish discourse markers using parallel corpora},\n  howpublished = {Seminario dictado en el Tuesday NLP at Edinburgh Seminar Series. Institute for Language, Cognition and Computation (ILCC), School of Informatics, University of Edinburgh. Edimburgo, Reino Unido.},\n  year = {2018}\n}"
    },
    {
      "id": "pub-12",
      "title": "Conectores y operadores en comentarios de YouTube: metodología replicable para la anotación lingüística de su variación en corpus digitales",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el 7º Congreso Internacional de la Asociación Argentina de Humanidades Digitales (AAHD) “El futuro de las Humanidades Digitales: preservación, sustentabilidad y sostenibilidad”. Universidad Nacional de Río Negro. Viedma, Argentina.",
      "apaCitation": "Robledo, H. (noviembre de 2026). Conectores y operadores en comentarios de YouTube: metodología replicable para la anotación lingüística de su variación en corpus digitales. Ponencia presentada en el 7º Congreso Internacional de la Asociación Argentina de Humanidades Digitales (AAHD) “El futuro de las Humanidades Digitales: preservación, sustentabilidad y sostenibilidad”. Universidad Nacional de Río Negro. Viedma, Argentina.",
      "bibtex": "@inproceedings{codoc_pub_12_2026,\n  author = {Robledo, H},\n  title = {Conectores y operadores en comentarios de YouTube: metodología replicable para la anotación lingüística de su variación en corpus digitales},\n  booktitle = {Ponencia presentada en el 7º Congreso Internacional de la Asociación Argentina de Humanidades Digitales (AAHD) “El futuro de las Humanidades Digitales: preservación, sustentabilidad y sostenibilidad”. Universidad Nacional de Río Negro. Viedma, Argentina.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-13",
      "title": "Conectores y operadores discursivos en comentarios de YouTube y Twitter/X: metodología semiautomática para el análisis textual y discursivo del español digital",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el VII Congreso WOPATEC. Universidad Adolfo Ibáñez. Viña del Mar, Chile.",
      "pdfUrl": "./documents/Ponencia_WOPATEC_2026_Hernan_Robledo.pdf",
      "apaCitation": "Robledo, H. (octubre de 2026). Conectores y operadores discursivos en comentarios de YouTube y Twitter/X: metodología semiautomática para el análisis textual y discursivo del español digital. Ponencia presentada en el VII Congreso WOPATEC. Universidad Adolfo Ibáñez. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_13_2026,\n  author = {Robledo, H},\n  title = {Conectores y operadores discursivos en comentarios de YouTube y Twitter/X: metodología semiautomática para el análisis textual y discursivo del español digital},\n  booktitle = {Ponencia presentada en el VII Congreso WOPATEC. Universidad Adolfo Ibáñez. Viña del Mar, Chile.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-14",
      "title": "Representación discursiva de identidades trans en columnas de prensa digital hispanohablante a partir de los mecanismos léxicos de cohesión",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXI Congreso Internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL). Pontificia Universidad Católica del Perú. Lima, Perú.",
      "apaCitation": "Robledo, H. (agosto de 2026). Representación discursiva de identidades trans en columnas de prensa digital hispanohablante a partir de los mecanismos léxicos de cohesión. Ponencia presentada en el XXI Congreso Internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL). Pontificia Universidad Católica del Perú. Lima, Perú.",
      "bibtex": "@inproceedings{codoc_pub_14_2026,\n  author = {Robledo, H},\n  title = {Representación discursiva de identidades trans en columnas de prensa digital hispanohablante a partir de los mecanismos léxicos de cohesión},\n  booktitle = {Ponencia presentada en el XXI Congreso Internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL). Pontificia Universidad Católica del Perú. Lima, Perú.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-15",
      "title": "Diccionarios sostenibles: la estadística de corpus integrada en un proyecto de diccionario multilingüe de marcadores discursivos",
      "authors": "Renau, I., Nazar, R., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XI Congreso Internacional de Lexicografía Hispánica “Tres siglos del diccionario de autoridades”. Universidad de Cádiz. Cádiz, España.",
      "apaCitation": "Renau, I., Nazar, R., & Robledo, H. (julio de 2026). Diccionarios sostenibles: la estadística de corpus integrada en un proyecto de diccionario multilingüe de marcadores discursivos. Ponencia presentada en el XI Congreso Internacional de Lexicografía Hispánica “Tres siglos del diccionario de autoridades”. Universidad de Cádiz. Cádiz, España.",
      "bibtex": "@inproceedings{codoc_pub_15_2026,\n  author = {Renau, I., Nazar, R., & Robledo, H},\n  title = {Diccionarios sostenibles: la estadística de corpus integrada en un proyecto de diccionario multilingüe de marcadores discursivos},\n  booktitle = {Ponencia presentada en el XI Congreso Internacional de Lexicografía Hispánica “Tres siglos del diccionario de autoridades”. Universidad de Cádiz. Cádiz, España.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-16",
      "title": "The Dismark Project: Integrating corpus statistics, lexicography, and didactics of written communication",
      "authors": "Renau, I., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el EMLex Colloquium: Lexicography, Didactics and Language and Technologies. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "apaCitation": "Renau, I., & Robledo, H. (marzo de 2026). The Dismark Project: Integrating corpus statistics, lexicography, and didactics of written communication. Ponencia presentada en el EMLex Colloquium: Lexicography, Didactics and Language and Technologies. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_16_2026,\n  author = {Renau, I., & Robledo, H},\n  title = {The Dismark Project: Integrating corpus statistics, lexicography, and didactics of written communication},\n  booktitle = {Ponencia presentada en el EMLex Colloquium: Lexicography, Didactics and Language and Technologies. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-17",
      "title": "Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube",
      "authors": "Robledo, H., & Opazo, M",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXIV Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “Diacronías y sincronías: tradición e innovación en los estudios del lenguaje”. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "apaCitation": "Robledo, H., & Opazo, M. (octubre de 2025). Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube. Ponencia presentada en el XXIV Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “Diacronías y sincronías: tradición e innovación en los estudios del lenguaje”. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_17_2025,\n  author = {Robledo, H., & Opazo, M},\n  title = {Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube},\n  booktitle = {Ponencia presentada en el XXIV Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “Diacronías y sincronías: tradición e innovación en los estudios del lenguaje”. Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.},\n  year = {2025}\n}"
    },
    {
      "id": "pub-18",
      "title": "Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el VI Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “El discurso digital desde América Latina: perspectivas y problemáticas”. Universidad Nacional Mayor de San Marcos. Lima, Perú.",
      "apaCitation": "Robledo, H. (octubre de 2025). Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube. Ponencia presentada en el VI Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “El discurso digital desde América Latina: perspectivas y problemáticas”. Universidad Nacional Mayor de San Marcos. Lima, Perú.",
      "bibtex": "@inproceedings{codoc_pub_18_2025,\n  author = {Robledo, H},\n  title = {Variación formal y funcional de los marcadores discursivos del español: exploración en un corpus de comentarios escritos de YouTube},\n  booktitle = {Ponencia presentada en el VI Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “El discurso digital desde América Latina: perspectivas y problemáticas”. Universidad Nacional Mayor de San Marcos. Lima, Perú.},\n  year = {2025}\n}"
    },
    {
      "id": "pub-19",
      "title": "Representación discursiva de “lo trans” en columnas de prensa digital hispanohablante a partir de mecanismos léxicos de cohesión",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XVI Congreso Internacional de la Asociación Latinoamericana de Estudios del Discurso (ALED-Brasil) “Discursos de resistencia, redes de significados y diversidades discursivas en un mundo digital y no digital”. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.",
      "apaCitation": "Robledo, H. (julio de 2025). Representación discursiva de “lo trans” en columnas de prensa digital hispanohablante a partir de mecanismos léxicos de cohesión. Ponencia presentada en el XVI Congreso Internacional de la Asociación Latinoamericana de Estudios del Discurso (ALED-Brasil) “Discursos de resistencia, redes de significados y diversidades discursivas en un mundo digital y no digital”. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.",
      "bibtex": "@inproceedings{codoc_pub_19_2025,\n  author = {Robledo, H},\n  title = {Representación discursiva de “lo trans” en columnas de prensa digital hispanohablante a partir de mecanismos léxicos de cohesión},\n  booktitle = {Ponencia presentada en el XVI Congreso Internacional de la Asociación Latinoamericana de Estudios del Discurso (ALED-Brasil) “Discursos de resistencia, redes de significados y diversidades discursivas en un mundo digital y no digital”. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.},\n  year = {2025}\n}"
    },
    {
      "id": "pub-20",
      "title": "Variación formal y funcional de los marcadores del discurso en interacciones digitales: el caso de los comentarios de YouTube en español",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXII Congreso de la Asociación Internacional de Hispanistas (AIH). Universidad de los Andes. Santiago, Chile.",
      "apaCitation": "Robledo, H. (julio de 2025). Variación formal y funcional de los marcadores del discurso en interacciones digitales: el caso de los comentarios de YouTube en español. Ponencia presentada en el XXII Congreso de la Asociación Internacional de Hispanistas (AIH). Universidad de los Andes. Santiago, Chile.",
      "bibtex": "@inproceedings{codoc_pub_20_2025,\n  author = {Robledo, H},\n  title = {Variación formal y funcional de los marcadores del discurso en interacciones digitales: el caso de los comentarios de YouTube en español},\n  booktitle = {Ponencia presentada en el XXII Congreso de la Asociación Internacional de Hispanistas (AIH). Universidad de los Andes. Santiago, Chile.},\n  year = {2025}\n}"
    },
    {
      "id": "pub-21",
      "title": "Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el Congreso Internacional ArDis “La arquitectura del discurso: categorías, unidades y relaciones”. Universidad de Sevilla. Sevilla, España.",
      "apaCitation": "Robledo, H. (mayo de 2025). Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español. Ponencia presentada en el Congreso Internacional ArDis “La arquitectura del discurso: categorías, unidades y relaciones”. Universidad de Sevilla. Sevilla, España.",
      "bibtex": "@inproceedings{codoc_pub_21_2025,\n  author = {Robledo, H},\n  title = {Variación formal y funcional de los conectores y operadores discursivos en interacciones digitales: el caso de los comentarios de YouTube en español},\n  booktitle = {Ponencia presentada en el Congreso Internacional ArDis “La arquitectura del discurso: categorías, unidades y relaciones”. Universidad de Sevilla. Sevilla, España.},\n  year = {2025}\n}"
    },
    {
      "id": "pub-22",
      "title": "Variación formal de los marcadores del discurso del español: exploraciones en tres géneros académicos",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el V Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “En torno al discurso digital en español”. Birkbeck, University of London. Londres, Inglaterra.",
      "apaCitation": "Robledo, H. (septiembre de 2024). Variación formal de los marcadores del discurso del español: exploraciones en tres géneros académicos. Ponencia presentada en el V Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “En torno al discurso digital en español”. Birkbeck, University of London. Londres, Inglaterra.",
      "bibtex": "@inproceedings{codoc_pub_22_2024,\n  author = {Robledo, H},\n  title = {Variación formal de los marcadores del discurso del español: exploraciones en tres géneros académicos},\n  booktitle = {Ponencia presentada en el V Congreso Internacional de la Red de Estudios sobre Comunicación Digital (RECoD) “En torno al discurso digital en español”. Birkbeck, University of London. Londres, Inglaterra.},\n  year = {2024}\n}"
    },
    {
      "id": "pub-23",
      "title": "Variación formal de los marcadores del discurso en español: exploraciones en tres géneros académicos",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en las Jornadas de estudios lingüísticos internacionales SOCHIL-SAEL “Primeras Jornadas Transcordillera SOCHIL-SAEL”. Chile-Argentina (online).",
      "apaCitation": "Robledo, H. (agosto de 2024). Variación formal de los marcadores del discurso en español: exploraciones en tres géneros académicos. Ponencia presentada en las Jornadas de estudios lingüísticos internacionales SOCHIL-SAEL “Primeras Jornadas Transcordillera SOCHIL-SAEL”. Chile-Argentina (online).",
      "bibtex": "@inproceedings{codoc_pub_23_2024,\n  author = {Robledo, H},\n  title = {Variación formal de los marcadores del discurso en español: exploraciones en tres géneros académicos},\n  booktitle = {Ponencia presentada en las Jornadas de estudios lingüísticos internacionales SOCHIL-SAEL “Primeras Jornadas Transcordillera SOCHIL-SAEL”. Chile-Argentina (online).},\n  year = {2024}\n}"
    },
    {
      "id": "pub-24",
      "title": "Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de Ingeniería Mecánica",
      "authors": "Robledo, H., & Rodríguez, A",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XX Congreso internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL) “Discursos ecológicos y significados esperanzadores\". Universidad de Concepción. Concepción, Chile.",
      "apaCitation": "Robledo, H., & Rodríguez, A. (enero de 2024). Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de Ingeniería Mecánica. Ponencia presentada en el XX Congreso internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL) “Discursos ecológicos y significados esperanzadores\". Universidad de Concepción. Concepción, Chile.",
      "bibtex": "@inproceedings{codoc_pub_24_2024,\n  author = {Robledo, H., & Rodríguez, A},\n  title = {Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de Ingeniería Mecánica},\n  booktitle = {Ponencia presentada en el XX Congreso internacional de la Asociación de Lingüística y Filología de América Latina (ALFAL) “Discursos ecológicos y significados esperanzadores\". Universidad de Concepción. Concepción, Chile.},\n  year = {2024}\n}"
    },
    {
      "id": "pub-25",
      "title": "Discourse markers variants: a corpus study of Linguistics research article abstracts in Spanish",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en la Conférence Internationale “Discours Markers – Theories and Methods” (DIMTHEM). Université Paris Cité. París, Francia.",
      "apaCitation": "Robledo, H. (mayo de 2023). Discourse markers variants: a corpus study of Linguistics research article abstracts in Spanish. Ponencia presentada en la Conférence Internationale “Discours Markers – Theories and Methods” (DIMTHEM). Université Paris Cité. París, Francia.",
      "bibtex": "@inproceedings{codoc_pub_25_2023,\n  author = {Robledo, H},\n  title = {Discourse markers variants: a corpus study of Linguistics research article abstracts in Spanish},\n  booktitle = {Ponencia presentada en la Conférence Internationale “Discours Markers – Theories and Methods” (DIMTHEM). Université Paris Cité. París, Francia.},\n  year = {2023}\n}"
    },
    {
      "id": "pub-26",
      "title": "Variación formal de los marcadores del discurso del español: estudio de un corpus de resúmenes de artículos de investigación científica",
      "authors": "Robledo, H, & Aguilar, C",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.",
      "apaCitation": "Robledo, H, & Aguilar, C. (mayo de 2023). Variación formal de los marcadores del discurso del español: estudio de un corpus de resúmenes de artículos de investigación científica. Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.",
      "bibtex": "@inproceedings{codoc_pub_26_2023,\n  author = {Robledo, H, & Aguilar, C},\n  title = {Variación formal de los marcadores del discurso del español: estudio de un corpus de resúmenes de artículos de investigación científica},\n  booktitle = {Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.},\n  year = {2023}\n}"
    },
    {
      "id": "pub-27",
      "title": "Análisis estadístico de patrones de puntuación de marcadores discursivos",
      "authors": "Nazar, R., Renau, I., Acosta, N., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.",
      "apaCitation": "Nazar, R., Renau, I., Acosta, N., & Robledo, H (mayo de 2023). Análisis estadístico de patrones de puntuación de marcadores discursivos. Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.",
      "bibtex": "@inproceedings{codoc_pub_27_2023,\n  author = {Nazar, R., Renau, I., Acosta, N., & Robledo, H},\n  title = {Análisis estadístico de patrones de puntuación de marcadores discursivos},\n  booktitle = {Ponencia presentada en el XXIII Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL) “El lenguaje como espacio de (re)encuentro”. Universidad Católica Silva Henríquez. Santiago, Chile.},\n  year = {2023}\n}"
    },
    {
      "id": "pub-28",
      "title": "Automatic extraction of discourse markers from parallel corpus",
      "authors": "Renau, I., Nazar, R., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en la 7th International Conference on Discourse Markers in Romance Languages (DISROM7). University of Craiova. Craiova, Rumania (online).",
      "apaCitation": "Renau, I., Nazar, R., & Robledo, H. (junio de 2022). Automatic extraction of discourse markers from parallel corpus. Ponencia presentada en la 7th International Conference on Discourse Markers in Romance Languages (DISROM7). University of Craiova. Craiova, Rumania (online).",
      "bibtex": "@inproceedings{codoc_pub_28_2022,\n  author = {Renau, I., Nazar, R., & Robledo, H},\n  title = {Automatic extraction of discourse markers from parallel corpus},\n  booktitle = {Ponencia presentada en la 7th International Conference on Discourse Markers in Romance Languages (DISROM7). University of Craiova. Craiova, Rumania (online).},\n  year = {2022}\n}"
    },
    {
      "id": "pub-29",
      "title": "Clasificación automatizada de marcadores discursivos",
      "authors": "Robledo, H., & Nazar, R",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2018,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXXIV Congreso Internacional de la Sociedad Española para el Procesamiento del Lenguaje Natural (SELPN2018). Sevilla, España.",
      "awardNote": "este trabajo fue ganador del Best Presented Paper Award, recibido en septiembre de 2018 en Sevilla, España",
      "apaCitation": "Robledo, H., & Nazar, R. (septiembre de 2018). Clasificación automatizada de marcadores discursivos. Ponencia presentada en el XXXIV Congreso Internacional de la Sociedad Española para el Procesamiento del Lenguaje Natural (SELPN2018). Sevilla, España. (este trabajo fue ganador del Best Presented Paper Award, recibido en septiembre de 2018 en Sevilla, España)",
      "bibtex": "@inproceedings{codoc_pub_29_2018,\n  author = {Robledo, H., & Nazar, R},\n  title = {Clasificación automatizada de marcadores discursivos},\n  booktitle = {Ponencia presentada en el XXXIV Congreso Internacional de la Sociedad Española para el Procesamiento del Lenguaje Natural (SELPN2018). Sevilla, España.},\n  year = {2018}\n}"
    },
    {
      "id": "pub-30",
      "title": "Un enfoque inductivo y de corpus para la categorización de los marcadores del discurso en español",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2017,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en la 5th International Conference of Discourse Markers in Romance Languages: Boundaries and Interfaces (DISROM2017). Université catholique de Louvain. Louvain-la-Neuve, Bélgica.",
      "apaCitation": "Robledo, H. (noviembre de 2017). Un enfoque inductivo y de corpus para la categorización de los marcadores del discurso en español. Ponencia presentada en la 5th International Conference of Discourse Markers in Romance Languages: Boundaries and Interfaces (DISROM2017). Université catholique de Louvain. Louvain-la-Neuve, Bélgica.",
      "bibtex": "@inproceedings{codoc_pub_30_2017,\n  author = {Robledo, H},\n  title = {Un enfoque inductivo y de corpus para la categorización de los marcadores del discurso en español},\n  booktitle = {Ponencia presentada en la 5th International Conference of Discourse Markers in Romance Languages: Boundaries and Interfaces (DISROM2017). Université catholique de Louvain. Louvain-la-Neuve, Bélgica.},\n  year = {2017}\n}"
    },
    {
      "id": "pub-31",
      "title": "Función valorativa de las nominalizaciones en columnas de Economía y Negocios",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2016,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el IV Simposio Internacional de Análisis del Discurso. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.",
      "apaCitation": "Robledo, H. (septiembre de 2016). Función valorativa de las nominalizaciones en columnas de Economía y Negocios. Ponencia presentada en el IV Simposio Internacional de Análisis del Discurso. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.",
      "bibtex": "@inproceedings{codoc_pub_31_2016,\n  author = {Robledo, H},\n  title = {Función valorativa de las nominalizaciones en columnas de Economía y Negocios},\n  booktitle = {Ponencia presentada en el IV Simposio Internacional de Análisis del Discurso. Universidade Federal de Minas Gerais. Belo Horizonte, Brasil.},\n  year = {2016}\n}"
    },
    {
      "id": "pub-32",
      "title": "Construcciones conectivas con el marcador no obstante",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2015,
      "pubType": "Ponencia",
      "venue": "Ponencia presentada en el XXI Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL). Universidad Católica de Temuco. Temuco, Chile.",
      "apaCitation": "Robledo, H. (noviembre de 2015). Construcciones conectivas con el marcador no obstante. Ponencia presentada en el XXI Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL). Universidad Católica de Temuco. Temuco, Chile.",
      "bibtex": "@inproceedings{codoc_pub_32_2015,\n  author = {Robledo, H},\n  title = {Construcciones conectivas con el marcador no obstante},\n  booktitle = {Ponencia presentada en el XXI Congreso Internacional de la Sociedad Chilena de Lingüística (SOCHIL). Universidad Católica de Temuco. Temuco, Chile.},\n  year = {2015}\n}"
    },
    {
      "id": "pub-33",
      "title": "Conectores y operadores discursivos en comentarios de YouTube y X: metodología semiautomática para el análisis del español digital",
      "authors": "Sandoval, J., Obreque, J., Fernández, V., Cordovez, M., & Robledo, H",
      "memberSlugs": [
        "hernan-robledo",
        "jorge-sandoval",
        "vannia-fernandez",
        "javier-obreque",
        "maximiliano-cordovez"
      ],
      "year": 2026,
      "pubType": "Póster",
      "venue": "Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL III”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "apaCitation": "Sandoval, J., Obreque, J., Fernández, V., Cordovez, M., & Robledo, H. (octubre de 2026). Conectores y operadores discursivos en comentarios de YouTube y X: metodología semiautomática para el análisis del español digital. Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL III”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_33_2026,\n  author = {Sandoval, J., Obreque, J., Fernández, V., Cordovez, M., & Robledo, H},\n  title = {Conectores y operadores discursivos en comentarios de YouTube y X: metodología semiautomática para el análisis del español digital},\n  booktitle = {Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL III”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.},\n  year = {2026}\n}"
    },
    {
      "id": "pub-34",
      "title": "Marcadores discursivos: un análisis de su diversidad funcional y formal en interacciones digitales",
      "authors": "Robledo, H., & Opazo, M.",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Póster",
      "venue": "Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "apaCitation": "Robledo, H., & Opazo, M., (noviembre de 2024). Marcadores discursivos: un análisis de su diversidad funcional y formal en interacciones digitales. Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_34_2024,\n  author = {Robledo, H., & Opazo, M.},\n  title = {Marcadores discursivos: un análisis de su diversidad funcional y formal en interacciones digitales},\n  booktitle = {Póster presentado en el Evento Académico “Encontrémonos en la Investigación ILCL”. Instituto de Literatura y Ciencias del Lenguaje, Pontificia Universidad Católica de Valparaíso. Viña del Mar, Chile.},\n  year = {2024}\n}"
    },
    {
      "id": "pub-35",
      "title": "Categorización de los marcadores del discurso del español: una propuesta inductiva guiada por corpus paralelo",
      "authors": "Robledo, H",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2021,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Doctorado, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=434483",
      "apaCitation": "Robledo, H. (2021). Categorización de los marcadores del discurso del español: una propuesta inductiva guiada por corpus paralelo [Tesis de Doctorado, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=434483",
      "bibtex": "@mastersthesis{codoc_pub_35_2021,\n  author = {Robledo, H},\n  title = {Categorización de los marcadores del discurso del español: una propuesta inductiva guiada por corpus paralelo},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2021}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=434483},\n}"
    },
    {
      "id": "pub-36",
      "title": "Mecanismos lingüísticos de la subjetividad en el discurso científico: análisis descriptivo desde los resúmenes de proyectos de investigación concursable FONDECYT Regular",
      "authors": "Obreque, J",
      "memberSlugs": [
        "hernan-robledo",
        "javier-obreque"
      ],
      "year": 2026,
      "yearLabel": "2026-2027",
      "pubType": "Tesis asociada",
      "venue": "Tesis de Doctorado, Pontificia Universidad Católica de Valparaíso ·  En co-dirección con el Dr. Pascal Matzler.",
      "apaCitation": "Obreque, J. (2026-2027). Mecanismos lingüísticos de la subjetividad en el discurso científico: análisis descriptivo desde los resúmenes de proyectos de investigación concursable FONDECYT Regular [Tesis de Doctorado, Pontificia Universidad Católica de Valparaíso]. En co-dirección con el Dr. Pascal Matzler.",
      "bibtex": "@mastersthesis{codoc_pub_36_2026,\n  author = {Obreque, J},\n  title = {Mecanismos lingüísticos de la subjetividad en el discurso científico: análisis descriptivo desde los resúmenes de proyectos de investigación concursable FONDECYT Regular},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2026}\n}"
    },
    {
      "id": "pub-37",
      "title": "Un estudio de la variación léxico-gramatical y retórica entre textos humanos y generados por LLMs a partir del corpus HAP-S",
      "authors": "Cordovez, M",
      "memberSlugs": [
        "hernan-robledo",
        "maximiliano-cordovez"
      ],
      "year": 2026,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Magíster, Pontificia Universidad Católica de Valparaíso ·  En co-dirección con el Dr. René Venegas.",
      "apaCitation": "Cordovez, M. (2026). Un estudio de la variación léxico-gramatical y retórica entre textos humanos y generados por LLMs a partir del corpus HAP-S [Tesis de Magíster, Pontificia Universidad Católica de Valparaíso]. En co-dirección con el Dr. René Venegas.",
      "bibtex": "@mastersthesis{codoc_pub_37_2026,\n  author = {Cordovez, M},\n  title = {Un estudio de la variación léxico-gramatical y retórica entre textos humanos y generados por LLMs a partir del corpus HAP-S},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2026}\n}"
    },
    {
      "id": "pub-38",
      "title": "Representación de la comunidad trans en la prensa a partir de los mecanismos léxicos de cohesión",
      "authors": "Araya, G",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "apaCitation": "Araya, G. (2024). Representación de la comunidad trans en la prensa a partir de los mecanismos léxicos de cohesión [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV.",
      "bibtex": "@mastersthesis{codoc_pub_38_2024,\n  author = {Araya, G},\n  title = {Representación de la comunidad trans en la prensa a partir de los mecanismos léxicos de cohesión},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2024}\n}"
    },
    {
      "id": "pub-39",
      "title": "Marcadores del discurso: un análisis de su diversidad funcional y formal en interacciones digitales",
      "authors": "Opazo, M",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2024,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=451456",
      "apaCitation": "Opazo, M. (2024). Marcadores del discurso: un análisis de su diversidad funcional y formal en interacciones digitales [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=451456",
      "bibtex": "@mastersthesis{codoc_pub_39_2024,\n  author = {Opazo, M},\n  title = {Marcadores del discurso: un análisis de su diversidad funcional y formal en interacciones digitales},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2024}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=451456},\n}"
    },
    {
      "id": "pub-40",
      "title": "Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de ingeniería mecánica",
      "authors": "Rodríguez, A",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2023,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "apaCitation": "Rodríguez, A. (2023). Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de ingeniería mecánica [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV.",
      "bibtex": "@mastersthesis{codoc_pub_40_2023,\n  author = {Rodríguez, A},\n  title = {Variación formal de los marcadores del discurso: análisis de un corpus de introducciones de memorias de titulación de ingeniería mecánica},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2023}\n}"
    },
    {
      "id": "pub-41",
      "title": "Formas poco gramaticalizadas de marcadores del discurso en resúmenes de artículos de investigación científica del área de la lingüística en español",
      "authors": "Aguilar, C",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445881",
      "apaCitation": "Aguilar, C. (2022). Formas poco gramaticalizadas de marcadores del discurso en resúmenes de artículos de investigación científica del área de la lingüística en español [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445881",
      "bibtex": "@mastersthesis{codoc_pub_41_2022,\n  author = {Aguilar, C},\n  title = {Formas poco gramaticalizadas de marcadores del discurso en resúmenes de artículos de investigación científica del área de la lingüística en español},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2022}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445881},\n}"
    },
    {
      "id": "pub-42",
      "title": "Formas poco gramaticalizadas de marcadores del discurso en textos argumentativos escritos por estudiantes de tercer año medio",
      "authors": "Urrutia, M. J",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445964",
      "apaCitation": "Urrutia, M. J. (2022). Formas poco gramaticalizadas de marcadores del discurso en textos argumentativos escritos por estudiantes de tercer año medio [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445964",
      "bibtex": "@mastersthesis{codoc_pub_42_2022,\n  author = {Urrutia, M. J},\n  title = {Formas poco gramaticalizadas de marcadores del discurso en textos argumentativos escritos por estudiantes de tercer año medio},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2022}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445964},\n}"
    },
    {
      "id": "pub-43",
      "title": "Representación de la cantante femenina en la prensa de música popular a partir de los mecanismos de cohesión léxica",
      "authors": "Gómez, V",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445941",
      "apaCitation": "Gómez, V. (2022). Representación de la cantante femenina en la prensa de música popular a partir de los mecanismos de cohesión léxica [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445941",
      "bibtex": "@mastersthesis{codoc_pub_43_2022,\n  author = {Gómez, V},\n  title = {Representación de la cantante femenina en la prensa de música popular a partir de los mecanismos de cohesión léxica},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2022}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445941},\n}",
      "awardNote": "esta tesis resultó ganadora del Concurso a la Mejor Tesis de Pregrado en Lingüística, otorgado por la Sociedad Chilena de Lingüística, SOCHIL, en octubre de 2025 en Viña del Mar, Chile"
    },
    {
      "id": "pub-44",
      "title": "Alcance de las referencias deícticas en los primeros discursos presidenciales de Michelle Bachelet (2006) y Gabriel Boric (2022)",
      "authors": "Roco, C",
      "memberSlugs": [
        "hernan-robledo"
      ],
      "year": 2022,
      "pubType": "Tesis asociada",
      "venue": "Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso ·  Repositorio PUCV.",
      "doiOrUrl": "https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445962",
      "apaCitation": "Roco, C. (2022). Alcance de las referencias deícticas en los primeros discursos presidenciales de Michelle Bachelet (2006) y Gabriel Boric (2022) [Tesis de Licenciatura, Pontificia Universidad Católica de Valparaíso]. Repositorio PUCV. https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445962",
      "bibtex": "@mastersthesis{codoc_pub_44_2022,\n  author = {Roco, C},\n  title = {Alcance de las referencias deícticas en los primeros discursos presidenciales de Michelle Bachelet (2006) y Gabriel Boric (2022)},\n  school = {Pontificia Universidad Católica de Valparaíso},\n  year = {2022}\n  url = {https://catalogo.pucv.cl/cgi-bin/koha/opac-detail.pl?biblionumber=445962},\n}"
    },
    {
      "id": "pub-45",
      "title": "Análisis de la variación social de los marcadores interrogativos de control de contacto en cuatro comunidades del corpus PRESEEA: Madrid, Málaga, Ciudad de México y Santiago de Chile",
      "authors": "Sandoval Cárcamo, J., & San Martín Núñez, A",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Normas, 16(1), 1–29",
      "doiOrUrl": "https://doi.org/10.7203/Normas.v16i1.33345",
      "apaCitation": "Sandoval Cárcamo, J., & San Martín Núñez, A. (2026). Análisis de la variación social de los marcadores interrogativos de control de contacto en cuatro comunidades del corpus PRESEEA: Madrid, Málaga, Ciudad de México y Santiago de Chile. Normas, 16(1), 1–29. https://doi.org/10.7203/Normas.v16i1.33345",
      "bibtex": "@article{codoc_pub_45_2026,\n  author = {Sandoval Cárcamo, J., & San Martín Núñez, A},\n  title = {Análisis de la variación social de los marcadores interrogativos de control de contacto en cuatro comunidades del corpus PRESEEA: Madrid, Málaga, Ciudad de México y Santiago de Chile},\n  journal = {Normas, 16(1), 1–29},\n  year = {2026}\n  url = {https://doi.org/10.7203/Normas.v16i1.33345},\n}"
    },
    {
      "id": "pub-46",
      "title": "Uso variable del fonema /t∫/ en niñas y niños hablantes de español chileno y sus madres en contextos de interacción diádica",
      "authors": "Ramos, M., Sandoval, J., Cárdenas, R., & Miller, K",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Revista Signos. Estudios de Lingüística, 59(121)",
      "doiOrUrl": "https://doi.org/10.4151/S0718-09342026012101370",
      "apaCitation": "Ramos, M., Sandoval, J., Cárdenas, R., & Miller, K. (2026). Uso variable del fonema /t∫/ en niñas y niños hablantes de español chileno y sus madres en contextos de interacción diádica”. Revista Signos. Estudios de Lingüística, 59(121). https://doi.org/10.4151/S0718-09342026012101370",
      "bibtex": "@article{codoc_pub_46_2026,\n  author = {Ramos, M., Sandoval, J., Cárdenas, R., & Miller, K},\n  title = {Uso variable del fonema /t∫/ en niñas y niños hablantes de español chileno y sus madres en contextos de interacción diádica},\n  journal = {Revista Signos. Estudios de Lingüística, 59(121)},\n  year = {2026}\n  url = {https://doi.org/10.4151/S0718-09342026012101370},\n}"
    },
    {
      "id": "pub-47",
      "title": "Los operadores epistémicos de repente y de pronto en el corpus PRESEEA: función y variación",
      "authors": "San Martín, A., & Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Estudios Filológicos, (77), 195-224",
      "doiOrUrl": "http://revistas.uach.cl/index.php/efilolo/article/view/8231",
      "apaCitation": "San Martín, A., & Sandoval, J. (2026). Los operadores epistémicos de repente y de pronto en el corpus PRESEEA: función y variación. Estudios Filológicos, (77), 195-224. http://revistas.uach.cl/index.php/efilolo/article/view/8231",
      "bibtex": "@article{codoc_pub_47_2026,\n  author = {San Martín, A., & Sandoval, J},\n  title = {Los operadores epistémicos de repente y de pronto en el corpus PRESEEA: función y variación},\n  journal = {Estudios Filológicos, (77), 195-224},\n  year = {2026}\n  url = {http://revistas.uach.cl/index.php/efilolo/article/view/8231},\n}"
    },
    {
      "id": "pub-48",
      "title": "Análisis del funcionamiento pragmático y la distribución regional de los marcadores interrogativos de control de contacto en PRESEEA",
      "authors": "Sandoval, J. & San Martín, A",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2024,
      "pubType": "Artículo",
      "venue": "Datos de Madrid, Málaga, Ciudad de México y Santiago de Chile. Oralia 27(1)",
      "doiOrUrl": "https://doi.org/10.25115/oralia.v27i1.8689",
      "apaCitation": "Sandoval, J. & San Martín, A. (2024). Análisis del funcionamiento pragmático y la distribución regional de los marcadores interrogativos de control de contacto en PRESEEA. Datos de Madrid, Málaga, Ciudad de México y Santiago de Chile. Oralia 27(1). https://doi.org/10.25115/oralia.v27i1.8689",
      "bibtex": "@article{codoc_pub_48_2024,\n  author = {Sandoval, J. & San Martín, A},\n  title = {Análisis del funcionamiento pragmático y la distribución regional de los marcadores interrogativos de control de contacto en PRESEEA},\n  journal = {Datos de Madrid, Málaga, Ciudad de México y Santiago de Chile. Oralia 27(1)},\n  year = {2024}\n  url = {https://doi.org/10.25115/oralia.v27i1.8689},\n}"
    },
    {
      "id": "pub-49",
      "title": "Óscar Loureda y Angela Schrott, eds",
      "authors": "Sandoval, J., & Valenzuela, F",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2021,
      "pubType": "Reseña",
      "venue": "Manual de lingüística del hablar Boston/Berlín: De Gruyter, 2021, 890 páginas. Boletín De Filología, 56(1), pp. 493–500",
      "doiOrUrl": "https://boletinfilologia.uchile.cl/index.php/BDF/article/view/64225",
      "apaCitation": "Sandoval, J., & Valenzuela, F. (2021). Óscar Loureda y Angela Schrott, eds. Manual de lingüística del hablar Boston/Berlín: De Gruyter, 2021, 890 páginas. Boletín De Filología, 56(1), pp. 493–500. https://boletinfilologia.uchile.cl/index.php/BDF/article/view/64225",
      "bibtex": "@misc{codoc_pub_49_2021,\n  author = {Sandoval, J., & Valenzuela, F},\n  title = {Óscar Loureda y Angela Schrott, eds},\n  howpublished = {Manual de lingüística del hablar Boston/Berlín: De Gruyter, 2021, 890 páginas. Boletín De Filología, 56(1), pp. 493–500},\n  year = {2021}\n  url = {https://boletinfilologia.uchile.cl/index.php/BDF/article/view/64225},\n}"
    },
    {
      "id": "pub-50",
      "title": "Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2020,
      "pubType": "Artículo",
      "venue": "XXI Diálogo Estudiantes Lingüística pp. 1-17",
      "doiOrUrl": "http://repositorio.pucp.edu.pe/index/handle/123456789/175336",
      "apaCitation": "Sandoval, J. (2020). Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística. XXI Diálogo Estudiantes Lingüística pp. 1-17. http://repositorio.pucp.edu.pe/index/handle/123456789/175336",
      "bibtex": "@article{codoc_pub_50_2020,\n  author = {Sandoval, J},\n  title = {Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística},\n  journal = {XXI Diálogo Estudiantes Lingüística pp. 1-17},\n  year = {2020}\n  url = {http://repositorio.pucp.edu.pe/index/handle/123456789/175336},\n}"
    },
    {
      "id": "pub-51",
      "title": "Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico",
      "authors": "Sandoval, J. & San Martín, A",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2020,
      "pubType": "Artículo",
      "venue": "Nueva Revista del Pacífico 72, p. 136-162",
      "doiOrUrl": "http://dx.doi.org/10.4067/S0719-51762020000100144",
      "apaCitation": "Sandoval, J. & San Martín, A. (2020). Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico. Nueva Revista del Pacífico 72, p. 136-162. http://dx.doi.org/10.4067/S0719-51762020000100144",
      "bibtex": "@article{codoc_pub_51_2020,\n  author = {Sandoval, J. & San Martín, A},\n  title = {Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico},\n  journal = {Nueva Revista del Pacífico 72, p. 136-162},\n  year = {2020}\n  url = {http://dx.doi.org/10.4067/S0719-51762020000100144},\n}"
    },
    {
      "id": "pub-52",
      "title": "El español, lengua migratoria",
      "authors": "Proust, V., & Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2019,
      "pubType": "Reseña",
      "venue": "Francisco Moreno Fernández (coord.). Archi-letras Científica, Vol. II, invierno 2019, pp. 175-181",
      "doiOrUrl": "https://ebuah.uah.es/dspace/handle/10017/43470",
      "apaCitation": "Proust, V., & Sandoval, J. (2019). El español, lengua migratoria. Francisco Moreno Fernández (coord.). Archi-letras Científica, Vol. II, invierno 2019, pp. 175-181. https://ebuah.uah.es/dspace/handle/10017/43470",
      "bibtex": "@misc{codoc_pub_52_2019,\n  author = {Proust, V., & Sandoval, J},\n  title = {El español, lengua migratoria},\n  howpublished = {Francisco Moreno Fernández (coord.). Archi-letras Científica, Vol. II, invierno 2019, pp. 175-181},\n  year = {2019}\n  url = {https://ebuah.uah.es/dspace/handle/10017/43470},\n}"
    },
    {
      "id": "pub-53",
      "title": "Hacia una caracterización de la variación sociopragmática del léxico tabú en el habla de Valparaíso",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "XIV Encuentro de Investigación de Estudiantes de Postgrado, Universidad del Bío-Bío, Concepción, Chile",
      "apaCitation": "Sandoval, J. (octubre, 2026). Hacia una caracterización de la variación sociopragmática del léxico tabú en el habla de Valparaíso. XIV Encuentro de Investigación de Estudiantes de Postgrado, Universidad del Bío-Bío, Concepción, Chile.",
      "bibtex": "@inproceedings{codoc_pub_53_2026,\n  author = {Sandoval, J},\n  title = {Hacia una caracterización de la variación sociopragmática del léxico tabú en el habla de Valparaíso},\n  booktitle = {XIV Encuentro de Investigación de Estudiantes de Postgrado, Universidad del Bío-Bío, Concepción, Chile},\n  year = {2026}\n}"
    },
    {
      "id": "pub-54",
      "title": "Hacia una caracterización de la variación sociopragmática del tabú lingüístico en la ciudad de Valparaíso, Chile",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "VI Congreso Internacional PRISMA. El español hoy: perspectivas, transformaciones y alcances de una lengua global, Universidad Adolfo Ibáñez, Viña del Mar, Chile",
      "apaCitation": "Sandoval, J. (octubre, 2026). Hacia una caracterización de la variación sociopragmática del tabú lingüístico en la ciudad de Valparaíso, Chile. VI Congreso Internacional PRISMA. El español hoy: perspectivas, transformaciones y alcances de una lengua global, Universidad Adolfo Ibáñez, Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_54_2026,\n  author = {Sandoval, J},\n  title = {Hacia una caracterización de la variación sociopragmática del tabú lingüístico en la ciudad de Valparaíso, Chile},\n  booktitle = {VI Congreso Internacional PRISMA. El español hoy: perspectivas, transformaciones y alcances de una lengua global, Universidad Adolfo Ibáñez, Viña del Mar, Chile},\n  year = {2026}\n}"
    },
    {
      "id": "pub-55",
      "title": "Hacia una caracterización de la variación sociopragmática del léxico tabú en la comunidad de habla de Valparaíso, Chile",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "II Jornadas Transcordillera SOCHIL SAEL, modalidad virtual",
      "apaCitation": "Sandoval, J. (agosto, 2026). Hacia una caracterización de la variación sociopragmática del léxico tabú en la comunidad de habla de Valparaíso, Chile. II Jornadas Transcordillera SOCHIL SAEL, modalidad virtual.",
      "bibtex": "@inproceedings{codoc_pub_55_2026,\n  author = {Sandoval, J},\n  title = {Hacia una caracterización de la variación sociopragmática del léxico tabú en la comunidad de habla de Valparaíso, Chile},\n  booktitle = {II Jornadas Transcordillera SOCHIL SAEL, modalidad virtual},\n  year = {2026}\n}"
    },
    {
      "id": "pub-56",
      "title": "La representación discursiva de los actores sociales en la narrativa del riesgo de la IA: un estudio comparativo Chile-España a partir del lanzamiento de ChatGPT",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "XIII Encuentro Internacional ALED-Chile 2026, Universidad de La Serena, Chile",
      "apaCitation": "Sandoval, J. (junio 2026). La representación discursiva de los actores sociales en la narrativa del riesgo de la IA: un estudio comparativo Chile-España a partir del lanzamiento de ChatGPT. XIII Encuentro Internacional ALED-Chile 2026, Universidad de La Serena, Chile.",
      "bibtex": "@inproceedings{codoc_pub_56_2026,\n  author = {Sandoval, J},\n  title = {La representación discursiva de los actores sociales en la narrativa del riesgo de la IA: un estudio comparativo Chile-España a partir del lanzamiento de ChatGPT},\n  booktitle = {XIII Encuentro Internacional ALED-Chile 2026, Universidad de La Serena, Chile},\n  year = {2026}\n}"
    },
    {
      "id": "pub-57",
      "title": "La representación discursiva de los actores sociales en la discusión pública sobre el riesgo de la IA en prensa chilena y española a partir del lanzamiento de ChatGPT",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "XXIV Congreso SOCHIL, Pontificia Universidad Católica de Valparaíso, Chile",
      "apaCitation": "Sandoval, J. (octubre 2025). La representación discursiva de los actores sociales en la discusión pública sobre el riesgo de la IA en prensa chilena y española a partir del lanzamiento de ChatGPT. XXIV Congreso SOCHIL, Pontificia Universidad Católica de Valparaíso, Chile.",
      "bibtex": "@inproceedings{codoc_pub_57_2025,\n  author = {Sandoval, J},\n  title = {La representación discursiva de los actores sociales en la discusión pública sobre el riesgo de la IA en prensa chilena y española a partir del lanzamiento de ChatGPT},\n  booktitle = {XXIV Congreso SOCHIL, Pontificia Universidad Católica de Valparaíso, Chile},\n  year = {2025}\n}"
    },
    {
      "id": "pub-58",
      "title": "Variación regional de marcadores interrogativos de control de contacto en el español americano y peninsular: entre lo idiosincrático y lo panhispánico",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "I Congreso Internacional de Pragmática: Nuevos horizontes para comprender la comunicación humana, modalidad virtual",
      "apaCitation": "Sandoval, J. (mayo 2025). Variación regional de marcadores interrogativos de control de contacto en el español americano y peninsular: entre lo idiosincrático y lo panhispánico. I Congreso Internacional de Pragmática: Nuevos horizontes para comprender la comunicación humana, modalidad virtual.",
      "bibtex": "@inproceedings{codoc_pub_58_2025,\n  author = {Sandoval, J},\n  title = {Variación regional de marcadores interrogativos de control de contacto en el español americano y peninsular: entre lo idiosincrático y lo panhispánico},\n  booktitle = {I Congreso Internacional de Pragmática: Nuevos horizontes para comprender la comunicación humana, modalidad virtual},\n  year = {2025}\n}"
    },
    {
      "id": "pub-59",
      "title": "Variación sociopragmática de marcadores interrogativos de control de contacto en PRESEEA",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "XIX Congreso de la Sociedad Argentina de Estudio Lingüísticos, San Juan, Argentina",
      "apaCitation": "Sandoval, J. (mayo 2025). Variación sociopragmática de marcadores interrogativos de control de contacto en PRESEEA. XIX Congreso de la Sociedad Argentina de Estudio Lingüísticos, San Juan, Argentina.",
      "bibtex": "@inproceedings{codoc_pub_59_2025,\n  author = {Sandoval, J},\n  title = {Variación sociopragmática de marcadores interrogativos de control de contacto en PRESEEA},\n  booktitle = {XIX Congreso de la Sociedad Argentina de Estudio Lingüísticos, San Juan, Argentina},\n  year = {2025}\n}"
    },
    {
      "id": "pub-60",
      "title": "Language (varieties) and nations: a multimodal analysis of the semiotic and linguistic landscape of Santiago de Chile’s Downtown",
      "authors": "Sandoval, J. y Galassi, I",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2025,
      "pubType": "Ponencia",
      "venue": "GURT 2025 (Georgetown University Round Table on Languages and Linguistics 2025): Language and Food, Georgetown University, Washington D.C., USA",
      "apaCitation": "Sandoval, J. y Galassi, I. (febrero 2025). Language (varieties) and nations: a multimodal analysis of the semiotic and linguistic landscape of Santiago de Chile’s Downtown. GURT 2025 (Georgetown University Round Table on Languages and Linguistics 2025): Language and Food, Georgetown University, Washington D.C., USA.",
      "bibtex": "@inproceedings{codoc_pub_60_2025,\n  author = {Sandoval, J. y Galassi, I},\n  title = {Language (varieties) and nations: a multimodal analysis of the semiotic and linguistic landscape of Santiago de Chile’s Downtown},\n  booktitle = {GURT 2025 (Georgetown University Round Table on Languages and Linguistics 2025): Language and Food, Georgetown University, Washington D.C., USA},\n  year = {2025}\n}"
    },
    {
      "id": "pub-61",
      "title": "Lenguas, dialectos y naciones: un estudio del paisaje semiótico de la zona sur-este de Santiago Centro, Chile",
      "authors": "Sandoval, J. y Galassi, I",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2024,
      "pubType": "Ponencia",
      "venue": "XX Congreso Internacional ALFAL, Discursos ecológicos y significados esperanzadores, Universidad de Concepción, Chile",
      "apaCitation": "Sandoval, J. y Galassi, I. (enero 2024). Lenguas, dialectos y naciones: un estudio del paisaje semiótico de la zona sur-este de Santiago Centro, Chile. XX Congreso Internacional ALFAL, Discursos ecológicos y significados esperanzadores, Universidad de Concepción, Chile.",
      "bibtex": "@inproceedings{codoc_pub_61_2024,\n  author = {Sandoval, J. y Galassi, I},\n  title = {Lenguas, dialectos y naciones: un estudio del paisaje semiótico de la zona sur-este de Santiago Centro, Chile},\n  booktitle = {XX Congreso Internacional ALFAL, Discursos ecológicos y significados esperanzadores, Universidad de Concepción, Chile},\n  year = {2024}\n}"
    },
    {
      "id": "pub-62",
      "title": "XII Encuentro Nacional ALED-Chile Recursos de valoración en noticias de la prensa chilena: representaciones discursivas sobre manifestantes y carabineros en el ‘estallido social’ de octubre 2019 en Chile",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "Santiago, Chile",
      "apaCitation": "Sandoval, J. (agosto 2023). XII Encuentro Nacional ALED-Chile Recursos de valoración en noticias de la prensa chilena: representaciones discursivas sobre manifestantes y carabineros en el ‘estallido social’ de octubre 2019 en Chile. Santiago, Chile.",
      "bibtex": "@inproceedings{codoc_pub_62_2023,\n  author = {Sandoval, J},\n  title = {XII Encuentro Nacional ALED-Chile Recursos de valoración en noticias de la prensa chilena: representaciones discursivas sobre manifestantes y carabineros en el ‘estallido social’ de octubre 2019 en Chile},\n  booktitle = {Santiago, Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-63",
      "title": "El fonema /tʃ/ en el habla de niñas, niños y sus madres: una aproximación variacionista y subsegmental",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Santiago, Chile",
      "apaCitation": "Sandoval, J. (mayo de 2023). El fonema /tʃ/ en el habla de niñas, niños y sus madres: una aproximación variacionista y subsegmental. XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Santiago, Chile.",
      "bibtex": "@inproceedings{codoc_pub_63_2023,\n  author = {Sandoval, J},\n  title = {El fonema /tʃ/ en el habla de niñas, niños y sus madres: una aproximación variacionista y subsegmental},\n  booktitle = {XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Santiago, Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-64",
      "title": "El comportamiento pragmático y la distribución geográfica de los marcadores interrogativos de control de contacto en América y España",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2022,
      "pubType": "Póster",
      "venue": "Póster presentado en X Encuentro de Investigación de Estudiantes de Postgrado. Concepción, Chile.",
      "apaCitation": "Sandoval, J. (noviembre de 2022). El comportamiento pragmático y la distribución geográfica de los marcadores interrogativos de control de contacto en América y España. Póster presentado en X Encuentro de Investigación de Estudiantes de Postgrado. Concepción, Chile.",
      "bibtex": "@inproceedings{codoc_pub_64_2022,\n  author = {Sandoval, J},\n  title = {El comportamiento pragmático y la distribución geográfica de los marcadores interrogativos de control de contacto en América y España},\n  booktitle = {Póster presentado en X Encuentro de Investigación de Estudiantes de Postgrado. Concepción, Chile.},\n  year = {2022}\n}"
    },
    {
      "id": "pub-65",
      "title": "Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2020,
      "pubType": "Ponencia",
      "venue": "En Comité Organizador. XXI Diálogo de Estudiantes de Lingüística. Congreso a distancia, Lima, Perú",
      "apaCitation": "Sandoval, J. (diciembre de 2020). Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística. En Comité Organizador. XXI Diálogo de Estudiantes de Lingüística. Congreso a distancia, Lima, Perú.",
      "bibtex": "@inproceedings{codoc_pub_65_2020,\n  author = {Sandoval, J},\n  title = {Marcadores discursivos y atenuación en Santiago de Chile: un acercamiento desde la pragmática y la sociolingüística},\n  booktitle = {En Comité Organizador. XXI Diálogo de Estudiantes de Lingüística. Congreso a distancia, Lima, Perú},\n  year = {2020}\n}"
    },
    {
      "id": "pub-66",
      "title": "Marcadores de atenuación en Santiago de Chile desde una perspectiva pragmática y sociolingüística",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2020,
      "pubType": "Ponencia",
      "venue": "En N. Ruiz (Presidencia). 3° Jornadas Internacionales de Investigación Lingüística “José Joaquín Montes Giraldo”. Congreso a distancia llevado a cabo en Bogotá, Colombia",
      "apaCitation": "Sandoval, J. (noviembre de 2020). Marcadores de atenuación en Santiago de Chile desde una perspectiva pragmática y sociolingüística. En N. Ruiz (Presidencia). 3° Jornadas Internacionales de Investigación Lingüística “José Joaquín Montes Giraldo”. Congreso a distancia llevado a cabo en Bogotá, Colombia.",
      "bibtex": "@inproceedings{codoc_pub_66_2020,\n  author = {Sandoval, J},\n  title = {Marcadores de atenuación en Santiago de Chile desde una perspectiva pragmática y sociolingüística},\n  booktitle = {En N. Ruiz (Presidencia). 3° Jornadas Internacionales de Investigación Lingüística “José Joaquín Montes Giraldo”. Congreso a distancia llevado a cabo en Bogotá, Colombia},\n  year = {2020}\n}"
    },
    {
      "id": "pub-67",
      "title": "Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico",
      "authors": "Sandoval, J",
      "memberSlugs": [
        "jorge-sandoval"
      ],
      "year": 2020,
      "pubType": "Ponencia",
      "venue": "En P. Ruano (Director). VII Jornadas de Iniciación a la Investigación Lingüística (JIIL). Congreso a distancia llevado a cabo en Cáceres, España",
      "apaCitation": "Sandoval, J. (septiembre de 2020). Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico. En P. Ruano (Director). VII Jornadas de Iniciación a la Investigación Lingüística (JIIL). Congreso a distancia llevado a cabo en Cáceres, España.",
      "bibtex": "@inproceedings{codoc_pub_67_2020,\n  author = {Sandoval, J},\n  title = {Los modalizadores de atenuación como (que), igual, medio/a, de repente y capaz (que) en el habla santiaguina: análisis pragmático y sociolingüístico},\n  booktitle = {En P. Ruano (Director). VII Jornadas de Iniciación a la Investigación Lingüística (JIIL). Congreso a distancia llevado a cabo en Cáceres, España},\n  year = {2020}\n}"
    },
    {
      "id": "pub-68",
      "title": "Types of automated feedback on academic writing: first results from a comparative case description",
      "authors": "Obreque, J., Lobos, I., Astudillo, M., & Arismendi, K",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "En Congreso De Docencia En Educación Superior CODES, 5",
      "doiOrUrl": "https://doi.org/10.15443/codes2023",
      "apaCitation": "Obreque, J., Lobos, I., Astudillo, M., & Arismendi, K. (2023). Types of automated feedback on academic writing: first results from a comparative case description. En Congreso De Docencia En Educación Superior CODES, 5. https://doi.org/10.15443/codes2023",
      "bibtex": "@inproceedings{codoc_pub_68_2023,\n  author = {Obreque, J., Lobos, I., Astudillo, M., & Arismendi, K},\n  title = {Types of automated feedback on academic writing: first results from a comparative case description},\n  booktitle = {En Congreso De Docencia En Educación Superior CODES, 5},\n  year = {2023}\n  url = {https://doi.org/10.15443/codes2023},\n}"
    },
    {
      "id": "pub-69",
      "title": "Detección de operadores modales: una primera exploración en castellano",
      "authors": "Obreque, J. y Nazar, R",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Artículo",
      "venue": "Linguamática, 15 (2)",
      "doiOrUrl": "https://doi.org/10.21814/lm.15.2.411",
      "apaCitation": "Obreque, J. y Nazar, R. (2023). Detección de operadores modales: una primera exploración en castellano. Linguamática, 15 (2). https://doi.org/10.21814/lm.15.2.411",
      "bibtex": "@article{codoc_pub_69_2023,\n  author = {Obreque, J. y Nazar, R},\n  title = {Detección de operadores modales: una primera exploración en castellano},\n  journal = {Linguamática, 15 (2)},\n  year = {2023}\n  url = {https://doi.org/10.21814/lm.15.2.411},\n}"
    },
    {
      "id": "pub-70",
      "title": "Tipos de polisemia regular: revisión sistemática y análisis de corpus",
      "authors": "Renau, I., Castro, A., López Hidalgo, B., Martínez, F., Obreque, J., Ramírez, M., Soto, E., Terry A",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2022,
      "pubType": "Capítulo",
      "venue": "En Lima, G., Alves, L., Alves, I. (eds.). Pesquisas em lexicologia, lexicografia e terminologia. Pontes Editores",
      "apaCitation": "Renau, I., Castro, A., López Hidalgo, B., Martínez, F., Obreque, J., Ramírez, M., Soto, E., Terry A. (2022). Tipos de polisemia regular: revisión sistemática y análisis de corpus. En Lima, G., Alves, L., Alves, I. (eds.). Pesquisas em lexicologia, lexicografia e terminologia. Pontes Editores.",
      "bibtex": "@incollection{codoc_pub_70_2022,\n  author = {Renau, I., Castro, A., López Hidalgo, B., Martínez, F., Obreque, J., Ramírez, M., Soto, E., Terry A},\n  title = {Tipos de polisemia regular: revisión sistemática y análisis de corpus},\n  booktitle = {En Lima, G., Alves, L., Alves, I. (eds.). Pesquisas em lexicologia, lexicografia e terminologia. Pontes Editores},\n  year = {2022}\n}"
    },
    {
      "id": "pub-71",
      "title": "Tarántula → araña → animal: asignación de hiperónimos de segundo nivel basada en métodos de similitud distribucional",
      "authors": "Nazar, R.; Obreque, J.; Renau, I",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2020,
      "pubType": "Artículo",
      "venue": "Procesamiento del Lenguaje Natural, 64, pp. 29-36",
      "doiOrUrl": "https://doi.org/10.26342/2020-64-3",
      "apaCitation": "Nazar, R.; Obreque, J.; Renau, I. (2020). Tarántula → araña → animal: asignación de hiperónimos de segundo nivel basada en métodos de similitud distribucional. Procesamiento del Lenguaje Natural, 64, pp. 29-36. https://doi.org/10.26342/2020-64-3",
      "bibtex": "@article{codoc_pub_71_2020,\n  author = {Nazar, R.; Obreque, J.; Renau, I},\n  title = {Tarántula → araña → animal: asignación de hiperónimos de segundo nivel basada en métodos de similitud distribucional},\n  journal = {Procesamiento del Lenguaje Natural, 64, pp. 29-36},\n  year = {2020}\n  url = {https://doi.org/10.26342/2020-64-3},\n}"
    },
    {
      "id": "pub-72",
      "title": "Verbo y contexto de uso: Un análisis basado en corpus con métodos cualitativos y cuantitativos",
      "authors": "Renau, I., Nazar, R., Castro, A., López, B. y Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2019,
      "pubType": "Artículo",
      "venue": "Revista Signos, 52 (101), pp. 878-901",
      "doiOrUrl": "http://dx.doi.org/10.4067/S0718-09342019000300878",
      "apaCitation": "Renau, I., Nazar, R., Castro, A., López, B. y Obreque, J. (2019). Verbo y contexto de uso: Un análisis basado en corpus con métodos cualitativos y cuantitativos. Revista Signos, 52 (101), pp. 878-901. http://dx.doi.org/10.4067/S0718-09342019000300878",
      "bibtex": "@article{codoc_pub_72_2019,\n  author = {Renau, I., Nazar, R., Castro, A., López, B. y Obreque, J},\n  title = {Verbo y contexto de uso: Un análisis basado en corpus con métodos cualitativos y cuantitativos},\n  journal = {Revista Signos, 52 (101), pp. 878-901},\n  year = {2019}\n  url = {http://dx.doi.org/10.4067/S0718-09342019000300878},\n}"
    },
    {
      "id": "pub-73",
      "title": "Subjetividad en el discurso científico: descripción de marcas lingüísticas y patrones fraseológicos en un corpus de propuestas Fondecyt Regular",
      "authors": "Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "VI Congreso Internacional PRISMA. Universidad Adolfo Ibáñez, Viña del Mar, Chile",
      "apaCitation": "Obreque, J. (Octubre, 2026). Subjetividad en el discurso científico: descripción de marcas lingüísticas y patrones fraseológicos en un corpus de propuestas Fondecyt Regular. VI Congreso Internacional PRISMA. Universidad Adolfo Ibáñez, Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_73_2026,\n  author = {Obreque, J},\n  title = {Subjetividad en el discurso científico: descripción de marcas lingüísticas y patrones fraseológicos en un corpus de propuestas Fondecyt Regular},\n  booktitle = {VI Congreso Internacional PRISMA. Universidad Adolfo Ibáñez, Viña del Mar, Chile},\n  year = {2026}\n}"
    },
    {
      "id": "pub-74",
      "title": "Subjetividad en el discurso científico: propuesta metodológica de anotación y primeros resultados en un corpus de propuestas Fondecyt Regular (2020-2025)",
      "authors": "Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2026,
      "pubType": "Ponencia",
      "venue": "XIII Encuentro Internacional ALED- Chile. Universidad de La Serena, La Serena, Chile",
      "apaCitation": "Obreque, J. (Junio, 2026). Subjetividad en el discurso científico: propuesta metodológica de anotación y primeros resultados en un corpus de propuestas Fondecyt Regular (2020-2025). XIII Encuentro Internacional ALED- Chile. Universidad de La Serena, La Serena, Chile.",
      "bibtex": "@inproceedings{codoc_pub_74_2026,\n  author = {Obreque, J},\n  title = {Subjetividad en el discurso científico: propuesta metodológica de anotación y primeros resultados en un corpus de propuestas Fondecyt Regular (2020-2025)},\n  booktitle = {XIII Encuentro Internacional ALED- Chile. Universidad de La Serena, La Serena, Chile},\n  year = {2026}\n}"
    },
    {
      "id": "pub-75",
      "title": "“Hasta la vista, Baby”",
      "authors": "Lobos, I., Obreque, J. & Astudillo, M",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2024,
      "pubType": "Ponencia",
      "venue": "¿Pueden las máquinas ayudarnos a escribir mejor en el ámbito académico?. I Congreso de Innovación, Investigación Aplicada y Transferencia. Instituto Técnico y Profesional Duoc UC. Santiago de Chile",
      "apaCitation": "Lobos, I., Obreque, J. & Astudillo, M. (Mayo, 2024). “Hasta la vista, Baby” ¿Pueden las máquinas ayudarnos a escribir mejor en el ámbito académico?. I Congreso de Innovación, Investigación Aplicada y Transferencia. Instituto Técnico y Profesional Duoc UC. Santiago de Chile.",
      "bibtex": "@inproceedings{codoc_pub_75_2024,\n  author = {Lobos, I., Obreque, J. & Astudillo, M},\n  title = {“Hasta la vista, Baby”},\n  booktitle = {¿Pueden las máquinas ayudarnos a escribir mejor en el ámbito académico?. I Congreso de Innovación, Investigación Aplicada y Transferencia. Instituto Técnico y Profesional Duoc UC. Santiago de Chile},\n  year = {2024}\n}"
    },
    {
      "id": "pub-76",
      "title": "Un método mixto para la detección de operadores modales",
      "authors": "Obreque, J. & Nazar, R",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del IV Congreso Internacional Asociación Latinoamericana de Estudios de la Escritura en Educación Superior. Universidad Católica de la Santísima Concepción. Concepción, Chile",
      "apaCitation": "Obreque, J. & Nazar, R. (Noviembre, 2023). Un método mixto para la detección de operadores modales. En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del IV Congreso Internacional Asociación Latinoamericana de Estudios de la Escritura en Educación Superior. Universidad Católica de la Santísima Concepción. Concepción, Chile.",
      "bibtex": "@inproceedings{codoc_pub_76_2023,\n  author = {Obreque, J. & Nazar, R},\n  title = {Un método mixto para la detección de operadores modales},\n  booktitle = {En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del IV Congreso Internacional Asociación Latinoamericana de Estudios de la Escritura en Educación Superior. Universidad Católica de la Santísima Concepción. Concepción, Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-77",
      "title": "Tipos de Retroalimentación Automatizada de la Escritura Académica: Primeros Resultados de una Descripción Comparativa de Casos",
      "authors": "Obreque, J., Lobos, I., Astudillo, M. & Arismendi, K",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "V Congreso en Docencia en Educación y I Congreso Latinoamericano y del Caribe de Innovación en Investigación en Educación Superior. Universidad de La Serena, Chile",
      "apaCitation": "Obreque, J., Lobos, I., Astudillo, M. & Arismendi, K. (Noviembre, 2023). Tipos de Retroalimentación Automatizada de la Escritura Académica: Primeros Resultados de una Descripción Comparativa de Casos. V Congreso en Docencia en Educación y I Congreso Latinoamericano y del Caribe de Innovación en Investigación en Educación Superior. Universidad de La Serena, Chile.",
      "bibtex": "@inproceedings{codoc_pub_77_2023,\n  author = {Obreque, J., Lobos, I., Astudillo, M. & Arismendi, K},\n  title = {Tipos de Retroalimentación Automatizada de la Escritura Académica: Primeros Resultados de una Descripción Comparativa de Casos},\n  booktitle = {V Congreso en Docencia en Educación y I Congreso Latinoamericano y del Caribe de Innovación en Investigación en Educación Superior. Universidad de La Serena, Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-78",
      "title": "Detección de Operadores modales con métodos cuantitativos",
      "authors": "Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "XII Encuentro Internacional ALED-Chile. Universidad de las Américas. Santiago de Chile",
      "apaCitation": "Obreque, J. (Agosto, 2023). Detección de Operadores modales con métodos cuantitativos. XII Encuentro Internacional ALED-Chile. Universidad de las Américas. Santiago de Chile.",
      "bibtex": "@inproceedings{codoc_pub_78_2023,\n  author = {Obreque, J},\n  title = {Detección de Operadores modales con métodos cuantitativos},\n  booktitle = {XII Encuentro Internacional ALED-Chile. Universidad de las Américas. Santiago de Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-79",
      "title": "Detección automática de Operadores Modales: Una propuesta metodológica de tipo cuantitativa",
      "authors": "Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2023,
      "pubType": "Ponencia",
      "venue": "XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Universidad Católica Silva Henríquez. Santiago de Chile",
      "apaCitation": "Obreque, J. (Mayo, 2023). Detección automática de Operadores Modales: Una propuesta metodológica de tipo cuantitativa. XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Universidad Católica Silva Henríquez. Santiago de Chile.",
      "bibtex": "@inproceedings{codoc_pub_79_2023,\n  author = {Obreque, J},\n  title = {Detección automática de Operadores Modales: Una propuesta metodológica de tipo cuantitativa},\n  booktitle = {XXIII Congreso Internacional de la Sociedad Chilena de Lingüística. Universidad Católica Silva Henríquez. Santiago de Chile},\n  year = {2023}\n}"
    },
    {
      "id": "pub-80",
      "title": "Asignación de hiperónimos para sustantivos polisémicos en una taxonomía de inducción automática: propuesta metodológica a partir de las similitudes de coocurrencia verbal en hipónimos de segundo grado",
      "authors": "Obreque, J. & Nazar, R",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2020,
      "pubType": "Ponencia",
      "venue": "En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del III Congreso Internacional de Lingüística Computacional y de Corpus. Universidad de Antioquia, Colombia (virtual)",
      "apaCitation": "Obreque, J. & Nazar, R. (Octubre, 2020). Asignación de hiperónimos para sustantivos polisémicos en una taxonomía de inducción automática: propuesta metodológica a partir de las similitudes de coocurrencia verbal en hipónimos de segundo grado. En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del III Congreso Internacional de Lingüística Computacional y de Corpus. Universidad de Antioquia, Colombia (virtual).",
      "bibtex": "@inproceedings{codoc_pub_80_2020,\n  author = {Obreque, J. & Nazar, R},\n  title = {Asignación de hiperónimos para sustantivos polisémicos en una taxonomía de inducción automática: propuesta metodológica a partir de las similitudes de coocurrencia verbal en hipónimos de segundo grado},\n  booktitle = {En Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC) del III Congreso Internacional de Lingüística Computacional y de Corpus. Universidad de Antioquia, Colombia (virtual)},\n  year = {2020}\n}"
    },
    {
      "id": "pub-81",
      "title": "Metáforas del léxico cotidiano: categorías semánticas limítrofes en un corpus de lengua castellana",
      "authors": "Castro, A., López, B. & Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2017,
      "pubType": "Ponencia",
      "venue": "Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC). Facultad de Ingeniería, PUCV. Valparaíso, Chile",
      "apaCitation": "Castro, A., López, B. & Obreque, J. (Noviembre, 2017). Metáforas del léxico cotidiano: categorías semánticas limítrofes en un corpus de lengua castellana. Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC). Facultad de Ingeniería, PUCV. Valparaíso, Chile.",
      "bibtex": "@inproceedings{codoc_pub_81_2017,\n  author = {Castro, A., López, B. & Obreque, J},\n  title = {Metáforas del léxico cotidiano: categorías semánticas limítrofes en un corpus de lengua castellana},\n  booktitle = {Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC). Facultad de Ingeniería, PUCV. Valparaíso, Chile},\n  year = {2017}\n}"
    },
    {
      "id": "pub-82",
      "title": "Significado y uso del verbo: Corpus Pattern Analysis para la detección de patrones sintáctico-semánticos",
      "authors": "Castro, A., López, B. & Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2017,
      "pubType": "Ponencia",
      "venue": "I Congreso Internacional de Lexicología, Lexicografía y Terminología. Universidad Nacional de Córdoba. Córdoba, Argentina",
      "apaCitation": "Castro, A., López, B. & Obreque, J. (Julio, 2017). Significado y uso del verbo: Corpus Pattern Analysis para la detección de patrones sintáctico-semánticos. I Congreso Internacional de Lexicología, Lexicografía y Terminología. Universidad Nacional de Córdoba. Córdoba, Argentina.",
      "bibtex": "@inproceedings{codoc_pub_82_2017,\n  author = {Castro, A., López, B. & Obreque, J},\n  title = {Significado y uso del verbo: Corpus Pattern Analysis para la detección de patrones sintáctico-semánticos},\n  booktitle = {I Congreso Internacional de Lexicología, Lexicografía y Terminología. Universidad Nacional de Córdoba. Córdoba, Argentina},\n  year = {2017}\n}"
    },
    {
      "id": "pub-83",
      "title": "Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC)",
      "authors": "Renau, I., Castro, A., López, B. & Obreque, J",
      "memberSlugs": [
        "javier-obreque"
      ],
      "year": 2016,
      "pubType": "Ponencia",
      "venue": "Facultad de Filosofía y Educación PUCV. Viña del Mar, Chile",
      "apaCitation": "Renau, I., Castro, A., López, B. & Obreque, J. (Noviembre, 2016). Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC). Facultad de Filosofía y Educación PUCV. Viña del Mar, Chile.",
      "bibtex": "@inproceedings{codoc_pub_83_2016,\n  author = {Renau, I., Castro, A., López, B. & Obreque, J},\n  title = {Workshop de Procesamiento Automatizado de Texto y Corpus (WOPATEC)},\n  booktitle = {Facultad de Filosofía y Educación PUCV. Viña del Mar, Chile},\n  year = {2016}\n}"
    },
    {
      "id": "pub-84",
      "title": "Evaluación de la calidad de escritura en ensayos argumentativos: comparación entre Grandes Modelos de Lenguaje (LLM) y revisiones humanas basadas en una rúbrica",
      "authors": "Kloss, S., Cordovez-Fernández, M. y Bustamante, C",
      "memberSlugs": [
        "maximiliano-cordovez"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Texto Livre, 19, e63123",
      "doiOrUrl": "https://doi.org/10.1590/1983-3652.2026.63123",
      "apaCitation": "Kloss, S., Cordovez-Fernández, M. y Bustamante, C. (2026). Evaluación de la calidad de escritura en ensayos argumentativos: comparación entre Grandes Modelos de Lenguaje (LLM) y revisiones humanas basadas en una rúbrica. Texto Livre, 19, e63123. https://doi.org/10.1590/1983-3652.2026.63123",
      "bibtex": "@article{codoc_pub_84_2026,\n  author = {Kloss, S., Cordovez-Fernández, M. y Bustamante, C},\n  title = {Evaluación de la calidad de escritura en ensayos argumentativos: comparación entre Grandes Modelos de Lenguaje (LLM) y revisiones humanas basadas en una rúbrica},\n  journal = {Texto Livre, 19, e63123},\n  year = {2026}\n  url = {https://doi.org/10.1590/1983-3652.2026.63123},\n}"
    },
    {
      "id": "pub-85",
      "title": "El artículo de revisión médica en español: configuración retórico-discursiva de un género especializado",
      "authors": "Sologuren Insúa, E., Cordovez Fernández, M. E., Martínez-Lara, J. A. y Catalán-Liempi, R",
      "memberSlugs": [
        "maximiliano-cordovez"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "Panace@, 27(63), 107-122",
      "doiOrUrl": "https://www.tremedica.org/wp-content/uploads/Panacea27_63_08_Tribuna_Sologuren_et_al.pdf",
      "pdfUrl": "https://www.tremedica.org/wp-content/uploads/Panacea27_63_08_Tribuna_Sologuren_et_al.pdf",
      "apaCitation": "Sologuren Insúa, E., Cordovez Fernández, M. E., Martínez-Lara, J. A. y Catalán-Liempi, R. (2026). El artículo de revisión médica en español: configuración retórico-discursiva de un género especializado. Panace@, 27(63), 107-122. https://www.tremedica.org/wp-content/uploads/Panacea27_63_08_Tribuna_Sologuren_et_al.pdf",
      "bibtex": "@article{codoc_pub_85_2026,\n  author = {Sologuren Insúa, E., Cordovez Fernández, M. E., Martínez-Lara, J. A. y Catalán-Liempi, R},\n  title = {El artículo de revisión médica en español: configuración retórico-discursiva de un género especializado},\n  journal = {Panace@, 27(63), 107-122},\n  year = {2026}\n  url = {https://www.tremedica.org/wp-content/uploads/Panacea27_63_08_Tribuna_Sologuren_et_al.pdf},\n}"
    },
    {
      "id": "pub-86",
      "title": "Prácticas discursivas del Derecho y formación jurídica: una revisión teórico-bibliográfica",
      "authors": "Sologuren Insúa, E. y Cordovez Fernández, M",
      "memberSlugs": [
        "maximiliano-cordovez"
      ],
      "year": 2026,
      "pubType": "Artículo",
      "venue": "CUHSO, 36(1), 1-33",
      "doiOrUrl": "https://doi.org/10.7770/cuhso-v36n1-art970",
      "apaCitation": "Sologuren Insúa, E. y Cordovez Fernández, M. (2026). Prácticas discursivas del Derecho y formación jurídica: una revisión teórico-bibliográfica. CUHSO, 36(1), 1-33. https://doi.org/10.7770/cuhso-v36n1-art970",
      "bibtex": "@article{codoc_pub_86_2026,\n  author = {Sologuren Insúa, E. y Cordovez Fernández, M},\n  title = {Prácticas discursivas del Derecho y formación jurídica: una revisión teórico-bibliográfica},\n  journal = {CUHSO, 36(1), 1-33},\n  year = {2026}\n  url = {https://doi.org/10.7770/cuhso-v36n1-art970},\n}"
    },
    {
      "id": "pub-87",
      "title": "Géneros especializados del ámbito jurídico: organización retórica-discursiva de la sentencia y la demanda en contexto chileno",
      "authors": "Sologuren Insúa, E., Oliva Morales, C., Cordovez Fernández, M., Agüero San Juan, C. y Toro Sáez, F. I",
      "memberSlugs": [
        "maximiliano-cordovez"
      ],
      "year": 2025,
      "pubType": "Artículo",
      "venue": "Lengua y Sociedad, 24(2), e30273",
      "doiOrUrl": "https://doi.org/10.15381/lengsoc.v24i2.30273",
      "apaCitation": "Sologuren Insúa, E., Oliva Morales, C., Cordovez Fernández, M., Agüero San Juan, C. y Toro Sáez, F. I. (2025). Géneros especializados del ámbito jurídico: organización retórica-discursiva de la sentencia y la demanda en contexto chileno. Lengua y Sociedad, 24(2), e30273. https://doi.org/10.15381/lengsoc.v24i2.30273",
      "bibtex": "@article{codoc_pub_87_2025,\n  author = {Sologuren Insúa, E., Oliva Morales, C., Cordovez Fernández, M., Agüero San Juan, C. y Toro Sáez, F. I},\n  title = {Géneros especializados del ámbito jurídico: organización retórica-discursiva de la sentencia y la demanda en contexto chileno},\n  journal = {Lengua y Sociedad, 24(2), e30273},\n  year = {2025}\n  url = {https://doi.org/10.15381/lengsoc.v24i2.30273},\n}"
    },
    {
      "id": "pub-88",
      "title": "Escritura especializada en el ámbito jurídico: un análisis de las macromovidas de demandas escritas con y sin ChatGPT-3.5",
      "authors": "Cordovez-Fernández, M.-E",
      "memberSlugs": [
        "maximiliano-cordovez"
      ],
      "year": 2024,
      "pubType": "Artículo",
      "venue": "IDS, Revista de Jóvenes Humanistas, 1, 95-126",
      "doiOrUrl": "https://doi.org/10.15581/030.1.003",
      "apaCitation": "Cordovez-Fernández, M.-E. (2024). Escritura especializada en el ámbito jurídico: un análisis de las macromovidas de demandas escritas con y sin ChatGPT-3.5. IDS, Revista de Jóvenes Humanistas, 1, 95-126. https://doi.org/10.15581/030.1.003",
      "bibtex": "@article{codoc_pub_88_2024,\n  author = {Cordovez-Fernández, M.-E},\n  title = {Escritura especializada en el ámbito jurídico: un análisis de las macromovidas de demandas escritas con y sin ChatGPT-3.5},\n  journal = {IDS, Revista de Jóvenes Humanistas, 1, 95-126},\n  year = {2024}\n  url = {https://doi.org/10.15581/030.1.003},\n}"
    }
  ],
  "corpora": [
    {
      "id": "corp-yt",
      "code": "CODOC-YT",
      "name": "Corpus de Comentarios en YouTube (Muestra)",
      "platform": "YouTube",
      "description": "Muestra anonimizada de comentarios y respuestas en español recopilados en YouTube para analizar conectores, operadores discursivos y construcciones semilibres en interacción digital espontánea.",
      "ethicalNote": "Resguardo ético: solo se exponen fragmentos anonimizados con metadato mínimo (fuente y tipo de intervención: comentario o respuesta), sin nombres de usuario, canales ni títulos de noticias.",
      "displayOrder": 1
    },
    {
      "id": "corp-ig",
      "code": "CODOC-IG",
      "name": "Corpus de Interacciones en Instagram (Muestra)",
      "platform": "Instagram",
      "description": "Muestra anonimizada de comentarios y réplicas en Instagram orientada a contrastar la variación formal y funcional de unidades discursivas en distintas redes sociales.",
      "ethicalNote": "Muestra abierta con fines científicos y didácticos (desde 3.° y 4.° medio hasta postgrado). Para solicitar acceso al corpus completo, escriba mediante el formulario de Contacto.",
      "displayOrder": 2
    }
  ],
  "kwicEntries": [
    {
      "id": "kwic-1",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Comentario",
      "leftContext": "no digo que esté mal el análisis,",
      "interestUnit": "o sea",
      "rightContext": "falta explicar el contexto antes de opinar.",
      "functionalCategory": "Operador discursivo",
      "syntacticPosition": "Intermedia / parentética",
      "pragmaticFunction": "Reformulación explicativa y atenuación del desacuerdo",
      "fixationNote": "Alta fijación en interacción digital espontánea",
      "isAntiexample": false
    },
    {
      "id": "kwic-2",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Respuesta",
      "leftContext": "me gustó cómo lo explicaron,",
      "interestUnit": "igual",
      "rightContext": "me quedé pensando si ocurre en otros países.",
      "functionalCategory": "Conector discursivo",
      "syntacticPosition": "Inicial de cláusula",
      "pragmaticFunction": "Contraargumentación atenuada en español chileno",
      "fixationNote": "Uso polifuncional frecuente en comentarios y réplicas",
      "isAntiexample": false
    },
    {
      "id": "kwic-3",
      "corpusCode": "CODOC-IG",
      "sourcePlatform": "Instagram",
      "interactionType": "Comentario",
      "leftContext": "la idea suena interesante,",
      "interestUnit": "en plan",
      "rightContext": "como para probarla primero en un taller.",
      "functionalCategory": "Construcción semilibre",
      "syntacticPosition": "Intermedia",
      "pragmaticFunction": "Aproximación ejemplificativa y mitigación epistémica",
      "fixationNote": "Patrón en proceso de fijación en discurso juvenil digital",
      "isAntiexample": false
    },
    {
      "id": "kwic-4",
      "corpusCode": "CODOC-IG",
      "sourcePlatform": "Instagram",
      "interactionType": "Respuesta",
      "leftContext": "llevo rato buscando ese texto,",
      "interestUnit": "a todo esto",
      "rightContext": "¿alguien sabe si está disponible en abierto?",
      "functionalCategory": "Operador discursivo",
      "syntacticPosition": "Inicial de intervención",
      "pragmaticFunction": "Digresor temático colaborativo",
      "fixationNote": "Unidad fijada que introduce un giro temático inmediato",
      "isAntiexample": false
    },
    {
      "id": "kwic-5",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Comentario",
      "leftContext": "nadie revisó la metodología,",
      "interestUnit": "por ende",
      "rightContext": "se repitieron las mismas dudas en el hilo.",
      "functionalCategory": "Conector discursivo",
      "syntacticPosition": "Intermedia",
      "pragmaticFunction": "Relación consecutiva argumentativa",
      "fixationNote": "Conector consecutivo de registro semiculto en debates",
      "isAntiexample": false
    },
    {
      "id": "kwic-6",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Respuesta",
      "leftContext": "al final se entiende el punto,",
      "interestUnit": "de hecho",
      "rightContext": "en el informe del año pasado salía algo parecido.",
      "functionalCategory": "Operador discursivo",
      "syntacticPosition": "Inicial de cláusula",
      "pragmaticFunction": "Refuerzo argumentativo y confirmación factual",
      "fixationNote": "Operador argumentativo con variantes posicionales en redes",
      "isAntiexample": false
    },
    {
      "id": "kwic-7",
      "corpusCode": "CODOC-IG",
      "sourcePlatform": "Instagram",
      "interactionType": "Comentario",
      "leftContext": "no sé si alcanzaremos a verlo hoy,",
      "interestUnit": "o sea igual",
      "rightContext": "podríamos dejar las preguntas anotadas acá.",
      "functionalCategory": "Construcción semilibre",
      "syntacticPosition": "Inicial / combinada",
      "pragmaticFunction": "Coaparición reformulativa-contraargumentativa atenuada",
      "fixationNote": "Secuencia combinada propia de la oralidad escrita digital",
      "isAntiexample": false
    },
    {
      "id": "kwic-8",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Comentario",
      "leftContext": "el resultado de este año es",
      "interestUnit": "*igual",
      "rightContext": "al que publicaron el semestre pasado.",
      "functionalCategory": "Antiejemplo (no discursivo)",
      "syntacticPosition": "Integrada (atributo)",
      "pragmaticFunction": "Adjetivo comparativo literal sin función conectiva",
      "fixationNote": "Antiejemplo didáctico: coincide en forma pero no en función discursiva",
      "isAntiexample": true
    },
    {
      "id": "kwic-9",
      "corpusCode": "CODOC-IG",
      "sourcePlatform": "Instagram",
      "interactionType": "Respuesta",
      "leftContext": "el documento revisa",
      "interestUnit": "*todo esto",
      "rightContext": "en el segundo capítulo del informe.",
      "functionalCategory": "Antiejemplo (no discursivo)",
      "syntacticPosition": "Integrada (objeto directo)",
      "pragmaticFunction": "Referencia pronominal literal sin valor digresor",
      "fixationNote": "Antiejemplo didáctico para contrastar forma vs. función en aula",
      "isAntiexample": true
    },
    {
      "id": "kwic-10",
      "corpusCode": "CODOC-YT",
      "sourcePlatform": "YouTube",
      "interactionType": "Comentario",
      "leftContext": "el nuevo",
      "interestUnit": "*plan",
      "rightContext": "de lecturas incluye textos digitales y académicos.",
      "functionalCategory": "Antiejemplo (no discursivo)",
      "syntacticPosition": "Integrada (núcleo nominal)",
      "pragmaticFunction": "Sustantivo léxico literal, distinto del operador «en plan»",
      "fixationNote": "Antiejemplo didáctico útil para enseñanza media y pregrado",
      "isAntiexample": true
    }
  ],
  "news": [
    {
      "id": "news-1",
      "slug": "ponencia-aahd-argentina-2026",
      "title": "Ponencia de CODOC en el VII Congreso Internacional de la AAHD en Argentina",
      "category": "Congreso",
      "publishedDate": "2026-11-12",
      "summary": "Hernán Robledo presentó una metodología replicable para la anotación lingüística de conectores y operadores en comentarios de YouTube en Viedma, Argentina.",
      "body": "Hernán Robledo presentó la ponencia «Conectores y operadores en comentarios de YouTube: metodología replicable para la anotación lingüística de su variación en corpus digitales» en el 7.º Congreso Internacional de la Asociación Argentina de Humanidades Digitales (AAHD), «El futuro de las Humanidades Digitales: preservación, sustentabilidad y sostenibilidad», celebrado en la Universidad Nacional de Río Negro en la ciudad de Viedma, Argentina.\n\nLa presentación compartió los criterios formales, funcionales y éticos que desarrolla CODOC para trabajar con corpus de discurso digital en español.",
      "imageUrl": "./assets/news_aahd.jpg",
      "imagePosition": "center 22%",
      "externalUrl": "https://www.aacademica.org/aahd2026",
      "isFeatured": true,
      "isPublished": true
    },
    {
      "id": "news-2",
      "slug": "participacion-wopatec-prisma-2026",
      "title": "Participación del equipo CODOC en los congresos WOPATEC y PRISMA 2026",
      "category": "Congreso",
      "publishedDate": "2026-10-22",
      "summary": "Integrantes de CODOC compartieron resultados sobre anotación semiautomática, subjetividad científica y variación sociopragmática en Viña del Mar.",
      "body": "El equipo CODOC participó activamente en el VII Congreso WOPATEC y el VI Congreso Internacional PRISMA 2026 en la Universidad Adolfo Ibáñez (Viña del Mar). Hernán Robledo presentó la ponencia sobre metodología semiautomática para conectores y operadores en español digital, junto con las exposiciones de Jorge Sandoval, Javier Obreque y Maximiliano Cordovez.\n\nLa presentación en PDF de la ponencia WOPATEC se encuentra disponible para descarga directa en esta misma nota.",
      "imageUrl": "./assets/news_wopatec.jpg",
      "imagePosition": "center 22%",
      "galleryUrls": [
        "./assets/news_wopatec.jpg",
        "./assets/gallery/wopatec_vannia_01.jpg"
      ],
      "pdfUrl": "./documents/Ponencia_WOPATEC_2026_Hernan_Robledo.pdf",
      "pdfLabel": "Descargar presentación WOPATEC 2026 (PDF)",
      "externalUrl": "https://www.wopatec.cl/",
      "isFeatured": true,
      "isPublished": true
    },
    {
      "id": "news-3",
      "slug": "reconocimiento-academico-vannia-fernandez",
      "title": "Reconocimiento académico a Vannia Fernández, integrante de CODOC",
      "category": "Formación",
      "publishedDate": "2026-11-19",
      "summary": "Celebramos la distinción recibida por Vannia Fernández en el marco de las jornadas académicas «Encontrémonos en la Investigación ILCL».",
      "body": "En las jornadas académicas «Encontrémonos en la Investigación ILCL» realizadas en el Instituto de Literatura y Ciencias del Lenguaje de la PUCV, nuestra integrante del personal técnico Vannia Fernández recibió una distinción por su destacado desempeño y aporte a la investigación lingüística.\n\nDesde CODOC celebramos este reconocimiento y su contribución sostenida al estudio del discurso digital.",
      "imageUrl": "./assets/news_premio_vannia.jpg",
      "imagePosition": "center 22%",
      "galleryUrls": [
        "./assets/news_premio_vannia.jpg",
        "./assets/gallery/premio_vannia_02.jpg"
      ],
      "isFeatured": true,
      "isPublished": true
    },
    {
      "id": "news-4",
      "slug": "poster-cientifico-ilcl-pucv",
      "title": "Presentación de póster científico grupal en «Encontrémonos en la Investigación ILCL III»",
      "category": "Vinculación con el medio",
      "publishedDate": "2026-10-15",
      "summary": "El equipo completo de CODOC presentó su póster sobre conectores y operadores discursivos en español digital ante la comunidad del Campus Sausalito.",
      "body": "Jorge Sandoval, Javier Obreque, Vannia Fernández, Maximiliano Cordovez y Hernán Robledo presentaron el póster «Conectores y operadores discursivos en comentarios de YouTube y X: metodología semiautomática para el análisis del español digital» en el evento académico «Encontrémonos en la Investigación ILCL III» de la PUCV.\n\nLa instancia permitió dialogar con estudiantes de pregrado y postgrado sobre ejemplos, antiejemplos y protocolos éticos de corpus.",
      "imageUrl": "./assets/news_poster_ilcl.jpg",
      "imagePosition": "center 22%",
      "galleryUrls": [
        "./assets/news_poster_ilcl.jpg",
        "./assets/gallery/poster_ilcl_02.jpg",
        "./assets/gallery/poster_ilcl_03.jpg"
      ],
      "isFeatured": true,
      "isPublished": true
    },
    {
      "id": "news-5",
      "slug": "seminario-universitat-autonoma-barcelona-2026",
      "title": "Seminario de investigación en la Universitat Autònoma de Barcelona (Grupo Neolcyt)",
      "category": "Seminario",
      "publishedDate": "2026-07-01",
      "summary": "Presentación del proyecto Fondecyt 11260185 y las líneas metodológicas de CODOC en la Facultad de Filosofía y Letras de la UAB, España.",
      "body": "El 1 de julio de 2026, el Dr. Hernán Robledo dictó el seminario «Conectores y operadores discursivos en español digital: análisis semiautomático de su variación formal y procesos de fijación en redes sociales» invitado por el Grupo Neolcyt de la Facultad de Filosofía y Letras de la Universitat Autònoma de Barcelona.\n\nEl material de la presentación está disponible en PDF para consulta abierta.",
      "pdfUrl": "./documents/Seminario_UABarcelona_2026_Hernan_Robledo.pdf",
      "pdfLabel": "Descargar presentación Seminario UAB Barcelona (PDF)",
      "isFeatured": false,
      "isPublished": true
    },
    {
      "id": "news-6",
      "slug": "participacion-congreso-tucuman-2026",
      "title": "Participación internacional de CODOC en congreso lingüístico en Tucumán",
      "category": "Estancia de Investigación",
      "publishedDate": "2026-11-05",
      "summary": "Vannia Fernández representó al grupo CODOC en instancias de intercambio académico y difusión de resultados en Argentina.",
      "body": "En noviembre de 2026, Vannia Fernández participó en jornadas de investigación lingüística en Tucumán, Argentina, fortaleciendo redes de colaboración latinoamericanas en torno al análisis pragmático-discursivo y los estudios de corpus en español.",
      "imageUrl": "./assets/news_tucuman.jpg",
      "imagePosition": "center 22%",
      "isFeatured": false,
      "isPublished": true
    }
  ],
  "contactMessages": []
};
