// Datos técnicos extraídos estrictamente de la carpeta "14. SARAMPION - OPS".
window.SARAMPION_DATA = {
  modules: [
    {
      id: "ap1",
      num: "1",
      badge: "1. Clínica",
      title: "1. Clínica",
      summary: "Síntomas prodrómicos, manchas de Koplik, exantema maculopapular, complicaciones, grupos de riesgo y diagnóstico diferencial de enfermedades febriles exantemáticas.",
      tabs: [
        { id: "clinica", label: "Clínica y complicaciones" },
        { id: "diferencial", label: "Diagnóstico diferencial" }
      ]
    },
    {
      id: "ap2",
      num: "2",
      badge: "2. Laboratorio",
      title: "2. Laboratorio",
      summary: "Algoritmo de diagnóstico, Instructivo Operativo EFE (IO-RL-EFE), embalaje triple envase (IO-RL-BS-01), recolección de muestras, características del Morbillivirus, curva de marcadores biológicos y confirmación.",
      tabs: [
        { id: "algoritmo", label: "Algoritmo de diagnóstico", highlight: true },
        { id: "efe", label: "Instructivo Operativo EFE (IO-RL-EFE)" },
        { id: "embalaje", label: "Embalaje de muestra (IO-RL-BS-01)" },
        { id: "muestras", label: "Recolección de muestras" },
        { id: "virus", label: "Virus y transmisión" },
        { id: "marcadores", label: "Curva de marcadores biológicos" },
        { id: "confirmacion", label: "Pruebas y confirmación" }
      ]
    },
    {
      id: "ap3",
      num: "3",
      badge: "3. Epidemiología",
      title: "3. Epidemiología",
      summary: "Normativa nacional de notificación EFE en SNVS 2.0 (CIE-10 B05/B06), factores de alerta, definiciones y clasificaciones de caso y fuentes de infección.",
      tabs: [
        { id: "alerta", label: "Notificación SNVS 2.0 y Alerta" },
        { id: "definiciones", label: "Definiciones de Caso EFE" },
        { id: "fuente", label: "Fuente de Infección" }
      ]
    },
    {
      id: "ap4",
      num: "4",
      badge: "4. Control de brote",
      title: "4. Control de brote. ¿Cómo actuar?",
      summary: "Abordaje inicial en guardia y por teléfono (pasos en 48 h y entrevista), aislamiento de casos y exclusión de contactos, organización de equipos de trabajo, vacunación y esquema/profilaxis SNVS.",
      tabs: [
        { id: "abordaje", label: "Abordaje inicial: Guardia y Teléfono", highlight: true },
        { id: "aislamientos", label: "Aislamiento y exclusión de contactos" },
        { id: "erra", label: "Organización de equipos de trabajo" },
        { id: "control", label: "Vacunación" }
      ]
    },
    {
      id: "ap5",
      num: "5",
      badge: "5. Documentación",
      title: "5. Documentación a descargar",
      summary: "Repositorio centralizado de instructivos operativos, guía provincial, algoritmo diagnóstico, aislamientos y resoluciones legales vigentes para descarga directa.",
      tabs: [
        { id: "documentos", label: "Guías, Instructivos y Algoritmos" },
        { id: "legales", label: "Legales" }
      ]
    }
  ],

  differentialTable: [
    {
      disease: "Sarampión",
      etiology: "Paramyxoviridae, género Morbillivirus",
      incubation: "7–21",
      fever: "Sí",
      feverDetail: "Fiebre alta",
      rash: "Sí",
      rashDetail: "Maculopapular",
      distribution: "Cefalocaudal",
      cough: "Frecuente",
      coryza: "Frecuente",
      conjunctivitis: "Frecuente",
      arthralgia: "No",
      lymph: "No",
      note: "Presenta síntomas prodrómicos (2–4 días) y Manchas de Koplik en mucosa bucal."
    },
    {
      disease: "Rubéola (a)",
      etiology: "Togaviridae, género Rubivirus",
      incubation: "12–23",
      fever: "Sí",
      feverDetail: "Febrícula o ausencia de fiebre",
      rash: "Sí",
      rashDetail: "Maculopapular",
      distribution: "Cefalocaudal",
      cough: "No",
      coryza: "Puede aparecer",
      conjunctivitis: "Puede aparecer",
      arthralgia: "Frecuente",
      lymph: "Frecuente",
      note: "(a) Hasta el 50% de las infecciones por rubéola son subclínicas o no presentan exantema."
    },
    {
      disease: "Roséola (exantema súbito)",
      etiology: "Betaherpesviridae, género Roseolovirus (HHV-6)",
      incubation: "5–15",
      fever: "Sí",
      feverDetail: "Intensa y repentina",
      rash: "Sí",
      rashDetail: "Maculopapular",
      distribution: "Tórax y abdomen",
      cough: "No",
      coryza: "Sí",
      conjunctivitis: "No",
      arthralgia: "No",
      lymph: "Puede aparecer",
      note: "Distribución predominante en tórax y abdomen."
    },
    {
      disease: "Eritema infeccioso",
      etiology: "Parvoviridae, género Erythrovirus (Parvovirus humano B19)",
      incubation: "4–20",
      fever: "Sí",
      feverDetail: "Febrícula o ausencia de fiebre",
      rash: "Sí",
      rashDetail: "Macular / Maculopapular",
      distribution: "Cefalocaudal",
      cough: "No",
      coryza: "Sí",
      conjunctivitis: "No",
      arthralgia: "Puede aparecer (adultos)",
      lymph: "Puede aparecer",
      note: "La artralgia puede aparecer especialmente en adultos."
    },
    {
      disease: "Dengue",
      etiology: "Flaviviridae, género Flavivirus",
      incubation: "3–14",
      fever: "Sí",
      feverDetail: "Moderada, ocasionalmente bifásica",
      rash: "Frecuente",
      rashDetail: "Maculopapular",
      distribution: "Centrífugo",
      cough: "No",
      coryza: "No",
      conjunctivitis: "Puede aparecer",
      arthralgia: "Frecuente",
      lymph: "No",
      note: "Fiebre indispensable; tos, coriza y linfadenopatía ausentes."
    },
    {
      disease: "Chikunguña",
      etiology: "Togaviridae, género Alphavirus",
      incubation: "4–7",
      fever: "Sí",
      feverDetail: "Fiebre alta",
      rash: "Frecuente",
      rashDetail: "Maculopapular",
      distribution: "Cefalocaudal, con prurito intenso",
      cough: "No",
      coryza: "No",
      conjunctivitis: "Puede aparecer (b)",
      arthralgia: "Sí",
      lymph: "Puede aparecer retroauricular",
      note: "(b) La conjuntivitis es poco común en Chikunguña, sin embargo, es frecuente en los niños. Fiebre y artralgia son síntomas indispensables."
    },
    {
      disease: "Zika",
      etiology: "Flaviviridae, género Flavivirus",
      incubation: "2–7",
      fever: "Puede aparecer",
      feverDetail: "Febrícula o ausencia de fiebre",
      rash: "Sí",
      rashDetail: "Maculopapular",
      distribution: "Cefalocaudal, con prurito intenso",
      cough: "No",
      coryza: "No",
      conjunctivitis: "Sí",
      arthralgia: "Frecuente",
      lymph: "Puede aparecer retroauricular",
      note: "Exantema maculopapular y conjuntivitis son síntomas indispensables; tos y coriza ausentes."
    }
  ],

  samplesTable: [
    {
      type: "Serología (Sangre)",
      minTime: "Al primer contacto del caso sospechoso (tomar las 3 muestras juntas)",
      maxTime: "Hasta 30 días a partir del inicio del exantema (ideal dentro de los primeros 7 días)",
      collection: [
        "5 a 8 ml de sangre en tubo estéril y bien rotulado, sin anticoagulante",
        "Centrifugar y separar suero",
        "Mantener cadena de frío (2 a 8 °C)",
        "Completar ficha epidemiológica"
      ],
      purpose: "Detección de anticuerpos IgM e IgG"
    },
    {
      type: "HNF / ANF (Hisopado o Aspirado nasofaríngeo)",
      minTime: "Al primer contacto del caso sospechoso (junto con suero y orina)",
      maxTime: "Hasta 7 días a partir del inicio del exantema",
      collection: [
        "En medio de transporte viral (MTV) bien rotulado",
        "Mantener cadena de frío (2 a 8 °C)",
        "Completar ficha epidemiológica"
      ],
      purpose: "Aislamiento del virus, detección del ARN viral (PCR) y secuenciación para determinar genotipo"
    },
    {
      type: "Orina",
      minTime: "Al primer contacto del caso sospechoso (junto con suero y HNF/ANF)",
      maxTime: "Hasta 14 días a partir del inicio del exantema",
      collection: [
        "En frasco estéril bien rotulado",
        "Mantener cadena de frío (2 a 8 °C)",
        "Completar ficha epidemiológica"
      ],
      purpose: "Aislamiento del virus, detección del ARN viral (PCR) y secuenciación para determinar genotipo"
    }
  ],

  erraAreas: [
    {
      area: "Programa Nacional de Inmunizaciones",
      items: [
        "Verificar la información del caso confirmado, realizar notificación oficial y notificar al Centro Nacional de Enlace del RSI.",
        "Convocar al ERRA nacional y subnacional, elaborar y coordinar el plan de respuesta rápida con presupuesto.",
        "Garantizar las vacunas y otros insumos necesarios para el control del brote.",
        "Acompañar el trabajo operativo de terreno: mapeo de rutas de desplazamiento y zonas intervenidas (bloqueo, barridos y búsqueda activa)."
      ]
    },
    {
      area: "Epidemiología y Vigilancia Epidemiológica",
      items: [
        "Evaluar áreas de mayor riesgo para la diseminación y conducir el análisis epidemiológico en la sala de situación.",
        "Solicitar y analizar a nivel subnacional casos, tiempo, lugar, persona, tamaño del brote, población susceptible, cobertura e hipótesis de fuente.",
        "Fortalecer la notificación inmediata en sectores público y privado y emitir alertas epidemiológicas.",
        "Elaborar reporte ejecutivo diario, alertas nacionales y recomendaciones desde el inicio hasta el cierre del brote."
      ]
    },
    {
      area: "Laboratorio",
      items: [
        "Revisar stock de estuches de reactivos e insumos para toma de muestras y asegurar distribución de medio de transporte viral (MTV).",
        "Brindar instrucciones a la red de salud y laboratorios subnacionales sobre toma adecuada de suero, orina e hisopado y envío oportuno.",
        "Retroalimentar resultados de casos de alto riesgo y procesamiento de muestras negativas de arbovirosis (dengue y zika con fiebre y exantema).",
        "Enviar muestras de casos confirmados para aislamiento y genotificación al laboratorio regional."
      ]
    },
    {
      area: "Sistema de Información y Logística",
      items: [
        "Sistema de Información: presentar en sala de situación coberturas de vacunación, análisis de susceptibles, indicadores de vigilancia y poblaciones de riesgo.",
        "Logística: mantener stock de reserva de vacunas SRP/SR, jeringas e insumos de emergencia y asegurar mecanismos de envío al nivel local.",
        "Informar semanalmente al PNI la disponibilidad y distribución de vacunas SRP/SR, jeringas e insumos."
      ]
    },
    {
      area: "Comunicación Social, Finanzas y OPS/OMS",
      items: [
        "Comunicación Social: preparar vocero de prensa, boletines, cuñas de radio/TV, material educativo y estrategia de comunicación social.",
        "Finanzas/Administración: asegurar transporte local, vehículos para brigadas, viáticos, combustible y solicitud presupuestaria para vacunas e insumos.",
        "OPS/OMS: apoyar verificación de casos, notificación al CNE del RSI, cumplimiento de indicadores y acompañamiento técnico en terreno."
      ]
    }
  ],

  glossary: [
    { term: "Ácido ribonucleico (ARN)", def: "Es uno de los ácidos nucleicos presentes en células y también como material genético de algunos virus." },
    { term: "Avidez de la IgG", def: "Es la fuerza de unión de los anticuerpos IgG a su antígeno específico. Poco después de un primer contacto se detectan anticuerpos IgG con avidez baja, y al cabo de unos pocos meses la avidez cambia a alta." },
    { term: "Barrido documentado", def: "Táctica de vacunación que puede ser selectiva o masiva, dependiendo del escenario epidemiológico. La intervención se realiza a través de la búsqueda y registro de la población vacunada y no vacunada." },
    { term: "Brote de sarampión en la era poseliminación", def: "Es la presencia de un caso confirmado de sarampión o rubéola detectado en la Región de las Américas." },
    { term: "Búsqueda activa institucional", def: "Investigación intencionada de casos sospechosos de sarampión, rubéola o SRC en establecimientos de salud públicos o privados, prospectiva o retrospectiva (últimos 30 días; para SRC hasta 12 meses). Los casos identificados deben ser investigados y obtenerse muestras de laboratorio." },
    { term: "Búsqueda activa comunitaria", def: "Investigación intencionada de casos sospechosos en la comunidad (prospectiva o retrospectiva en últimos 30 días) mediante entrevistas con vecinos, líderes comunales/religiosos, profesores, padres de familia y otros actores en visitas domiciliarias, escuelas o centros de trabajo." },
    { term: "Coinfección", def: "Es la infección simultánea con más de un agente patógeno." },
    { term: "Detección viral", def: "Procedimiento de laboratorio para detectar el ácido ribonucleico (ARN) de un virus mediante la reacción en cadena de la polimerasa (PCR)." },
    { term: "Genotipo", def: "Secuencia de caracterización de un grupo de virus basada en similitudes genéticas." },
    { term: "Falso positivo", def: "Es el resultado positivo de una prueba en un individuo que no tiene la condición o enfermedad." },
    { term: "Falso negativo", def: "Es el resultado negativo de una prueba en un individuo que tiene la condición o enfermedad." },
    { term: "Inmunoglobulina de clase G (IgG)", def: "Clase de anticuerpo producido por células del sistema inmune siendo el más abundante en sangre y otros fluidos corporales." },
    { term: "Inmunoglobulina de clase M (IgM)", def: "Clase de anticuerpo producido por las células del sistema inmune, siendo uno de los primeros que se genera ante una primera infección." },
    { term: "Libre plática", def: "Autorización (según el RSI 2005) para que una embarcación entre en puerto, una aeronave tras aterrizar o un vehículo terrestre tras su llegada puedan embarcar o desembarcar, descargar o cargar suministros o carga." },
    { term: "Monitoreo rápido de vacunación", def: "Herramienta simple, de bajo costo, que evalúa en forma rápida e inmediata la proporción de vacunados y no vacunados en un área determinada mediante la visita casa a casa." },
    { term: "Período de aparición de casos secundarios", def: "Intervalo durante el cual se presenta el exantema en personas susceptibles infectadas: para sarampión es 7 a 21 días después de la exposición; y para rubéola, 12 a 23 días después de la exposición." },
    { term: "Período de incubación", def: "Intervalo entre la exposición inicial y la aparición de síntomas: para sarampión de 7–21 días desde la exposición hasta el inicio del exantema; para rubéola de 12–23 días." },
    { term: "Período de transmisibilidad", def: "Intervalo durante el cual el agente puede transferirse de una persona infectada a otra sana. El sarampión puede transmitirse 4 días antes y hasta 4 días después del inicio del exantema (rubéola: 7 días antes y 7 días después)." },
    { term: "Pruebas virológicas", def: "Ensayos de laboratorio para detección y/o análisis de un virus específico: aislamiento en cultivo celular, detección de material genético mediante RT-PCR o secuenciación." },
    { term: "Pruebas serológicas", def: "Ensayos a partir del suero obtenido de una muestra de sangre para determinar anticuerpos IgM o IgG presentes contra un virus específico." },
    { term: "RT-qPCR (PCR con transcriptasa inversa cuantitativa)", def: "Técnica de laboratorio que permite detectar y/o cuantificar un ARN específico a partir de pequeñas cantidades. En tiempo real combina amplificación y medición en un mismo paso." },
    { term: "Secuenciación", def: "Procedimiento de laboratorio para determinar el orden de nucleótidos (fragmento o genoma completo) permitiendo analizar la información genética." },
    { term: "Seroconversión de IgG", def: "Cambio de IgG-negativo a IgG-positivo, o incremento significativo de concentración de anticuerpos IgG entre muestras recolectadas en fase aguda y fase convaleciente." },
    { term: "Vacunación masiva", def: "Estrategia de vacunación indiscriminada y agresiva en un área geográfica mayor (subnacional o nacional), dependiendo de la magnitud de diseminación del virus." },
    { term: "Vacunación selectiva", def: "Estrategia de bloqueo dirigida a población susceptible sin esquema completo contra sarampión y rubéola, dentro de las primeras 48 horas tras la notificación del caso confirmado, en un mínimo de 9 manzanas alrededor del domicilio y ampliada según la ruta de desplazamiento del caso durante su período de transmisibilidad." }
  ],

  labGlossary: [
    { code: "AD", def: "Personal de laboratorio con rol administrativo." },
    { code: "ANF", def: "Aspirado Nasofaríngeo." },
    { code: "EFE", def: "Enfermedad Febril Exantemática." },
    { code: "ELISA", def: "Enzimoinmunoensayo." },
    { code: "ENO", def: "Evento de Notificación Obligatoria." },
    { code: "FNO", def: "Ficha de Notificación Obligatoria; puede presentarse en formato electrónico o papel." },
    { code: "HNF", def: "Hisopado Nasofaríngeo." },
    { code: "HPN", def: "Hospital Provincial Neuquén \"Dr. Eduardo Castro Rendón\" (Laboratorio de Referencia Provincial)." },
    { code: "IgG", def: "Inmunoglobulina G." },
    { code: "IgM", def: "Inmunoglobulina M." },
    { code: "INEI - ANLIS \"Dr. Carlos Malbrán\"", def: "Instituto Nacional de Enfermedades Infecciosas." },
    { code: "LNR", def: "Laboratorio Nacional de Referencia." },
    { code: "MTV", def: "Medio de Transporte Viral." },
    { code: "RT-PCR", def: "Reacción en cadena de la polimerasa con transcriptasa inversa." },
    { code: "RTL", def: "Referente Temático de Laboratorio." },
    { code: "PUCO", def: "Padrón Único de Cobertura Universal." },
    { code: "PFS", def: "Profesional de Salud." },
    { code: "RPM", def: "Revoluciones por Minuto." },
    { code: "SGC", def: "Sistema de Gestión de la Calidad." },
    { code: "SIL", def: "Sistema de Información de Laboratorio; en SPPS se refiere a la versión centralizada (SIL2)." },
    { code: "SISTEG", def: "Sistema de Embalaje de Triple Envase para Material Sustancia Infecciosa." },
    { code: "SNVS", def: "Sistema Nacional de Vigilancia de la Salud (SNVS 2.0)." },
    { code: "SRC", def: "Síndrome de Rubéola Congénita." },
    { code: "STM", def: "Servicio de Transporte de Muestras; puede ser Público o Privado." },
    { code: "TL", def: "Técnico de Laboratorio." }
  ],

  games: {
    clinicalCases: [
      {
        id: 1,
        title: "Caso 1: Guardia y antecedente de viaje internacional",
        vignette: "Daniel, de 28 años, vuelve de un país endémico de sarampión con 39 °C de fiebre, tos y conjuntivitis. En mucosa bucal se observan puntos blancos de 2 mm sobre base eritematosa.",
        question: "¿Se considera caso sospechoso y qué conducta inmediata corresponde?",
        options: [
          "Sí, es caso sospechoso (trabajador de salud sospecha sarampión + factor de alerta); notificar inmediatamente (<24 h), aislar y tomar las muestras juntas al primer contacto (suero, respiratoria y orina).",
          "No es sospechoso hasta que aparezca el exantema maculopapular; indicar reposo sin notificar.",
          "Esperar 14 días para tomar una muestra de orina únicamente.",
          "Clasificar como dengue y descartar sarampión por la edad del paciente."
        ],
        correct: 0,
        points: 20,
        rationale: "Un caso sospechoso incluye a todo paciente en el que un trabajador de salud sospeche sarampión o rubéola (y Daniel presenta fiebre alta, tos, conjuntivitis, manchas de Koplik y viaje reciente a zona endémica). Se notifica dentro de las 24 h y se toman las muestras correspondientes juntas al primer contacto."
      },
      {
        id: 2,
        title: "Caso 2: Reacción postvacunal vs. virus salvaje",
        vignette: "Niña de 13 meses recibió su 1ra dosis de Triple Viral hace 10 días. Hoy presenta exantema maculopapular leve sin tos ni otros síntomas respiratorios. La muestra de sangre tomada a los 12 días posvacunación da IgM positiva para sarampión y rubéola. La investigación exhaustiva de campo no detecta casos secundarios y se aísla genotipo A.",
        question: "¿Cómo debe clasificarse este caso según las definiciones operacionales?",
        options: [
          "Caso confirmado de sarampión endémico.",
          "Caso descartado por incumplimiento clínico.",
          "Caso relacionado con la vacuna.",
          "Caso de fuente desconocida."
        ],
        correct: 2,
        points: 20,
        rationale: "Cumple los 5 criterios de 'Caso relacionado con la vacuna': 1) sin tos ni síntomas respiratorios, 2) exantema 7–14 días post vacuna sarampión (7–23 rubéola), 3) IgM+ tomada 8–56 días post vacuna, 4) sin casos secundarios en investigación exhaustiva, 5) aislamiento del genotipo A (exclusivamente vacunal)."
      },
      {
        id: 3,
        title: "Caso 3: Ventana de muestras al día 11 desde el exantema",
        vignette: "Una persona con alta sospecha de sarampión inicia exantema el 11 de marzo y recién consulta el 22 de marzo (día 11 desde el inicio del exantema). Recordando que al primer contacto dentro de ventana se deben tomar las 3 muestras juntas (suero, HNF/ANF y orina):",
        question: "¿Qué muestras siguen estando dentro de plazo el día 11 desde el inicio del exantema?",
        options: [
          "Únicamente hisopado nasofaríngeo (HNF), porque las demás muestras vencen antes del día 10.",
          "Las 3 muestras juntas (suero, HNF/ANF y orina) siguen todas dentro de ventana sin límite de días.",
          "Ninguna muestra es válida después del día 7 del inicio del exantema.",
          "Suero (hasta 30 días del exantema) y Orina (hasta 14 días del exantema); HNF/ANF se toma hasta 7 días, por lo que al primer contacto antes del día 7 se toman las 3 juntas."
        ],
        correct: 3,
        points: 20,
        rationale: "Las ventanas de recolección desde el inicio del exantema son: Suero hasta 30 días, HNF y ANF hasta 7 días, y Orina hasta 14 días. Siempre se deben tomar las 3 muestras juntas al primer contacto; al día 11 ya venció la ventana de HNF/ANF (7 días), pero Orina (hasta 14 días) y Suero (hasta 30 días) siguen vigentes."
      },
      {
        id: 4,
        title: "Caso 4: Coinfección en zona con circulación de arbovirosis",
        vignette: "Evelyn presenta IgM positiva tanto para dengue como para sarampión en dos muestras separadas por 14 días. La IgG cuantitativa para sarampión sube de 250 mUI/ml a 5600 mUI/ml, y la IgG contra dengue pasa de 15 a 130 U/ml.",
        question: "¿Cómo se interpretan estos hallazgos de laboratorio?",
        options: [
          "Indican coinfección simultánea de sarampión y dengue, demostrada por la seroconversión/incremento significativo de IgG para ambos virus.",
          "Se descarta sarampión por reacción cruzada con dengue.",
          "Indican un caso relacionado con la vacuna.",
          "Se trata de un falso negativo de IgM."
        ],
        correct: 0,
        points: 20,
        rationale: "La presencia de IgM positiva junto con un incremento significativo de anticuerpos IgG en sueros pareados (fase aguda y convaleciente) para ambos agentes confirma una coinfección por sarampión y dengue."
      },
      {
        id: 5,
        title: "Caso 5: Bloqueo vacunal y primera acción del ERRA",
        vignette: "Se confirma por laboratorio un caso de sarampión en un adulto que viajó en transporte público durante los 4 días previos y 4 posteriores al inicio del exantema.",
        question: "¿Qué debe priorizar el Equipo de Respuesta Rápida (ERRA) y cómo se implementa la vacunación selectiva?",
        options: [
          "Primero revisar ficha epidemiológica y vacunar solo 1 manzana alrededor del domicilio.",
          "Primero organizar el trabajo del equipo y revisar funciones para evitar duplicaciones/demoras; ejecutar vacunación selectiva dentro de las primeras 48 h en mínimo 9 manzanas y siguiendo la ruta de desplazamiento.",
          "Aplicar vacunación masiva nacional inmediata sin investigación de campo.",
          "Esperar los resultados de secuenciación genética antes de notificar al nivel nacional."
        ],
        correct: 1,
        points: 20,
        rationale: "La primera acción del ERRA es organizar al equipo y revisar funciones para evitar duplicaciones y demoras. No se espera genotipo/linaje para notificar. La vacunación selectiva se ejecuta dentro de las primeras 48 h en ≥9 manzanas + ruta de desplazamiento del período de transmisibilidad."
      },
      {
        id: 6,
        title: "Caso 6: Notificación SNVS 2.0 y perfil del caso probable",
        vignette: "En un centro de salud de Neuquén consulta un paciente con fiebre axilar de 38,5 °C y exantema maculopapular sin antecedente de vacunación reciente. La primera muestra de serología arroja un resultado de IgM positivo/indeterminado pendiente de derivación.",
        question: "¿Cómo se registra el evento en SNVS 2.0 y cómo se clasifica transitoriamente?",
        options: [
          "Se espera el resultado del Laboratorio Nacional de Referencia antes de cargar al SNVS 2.0.",
          "Se notifica como caso confirmado definitivo por laboratorio sin necesidad de derivación.",
          "Se notifica de forma inmediata en SNVS 2.0 bajo el evento 'Enfermedad Febril Exantemática - EFE (Sarampión/Rubéola)' (modalidad nominal, CIE-10 B05/B06); se clasifica transitoriamente como Caso probable y se deriva la muestra al LNR porque la IgM aislada no confirma infección aguda.",
          "Se registra únicamente en la planilla de notificación negativa semanal."
        ],
        correct: 2,
        points: 20,
        rationale: "Según el Manual SNVS 2.0, el caso sospechoso de EFE (fiebre axilar >38 °C y exantema, o sospecha clínica) se notifica de forma nominal e inmediata. Con IgM positiva o indeterminada queda como 'Caso probable' (transitorio) y se deriva al Laboratorio Nacional de Referencia; la IgM aislada no confirma infección aguda."
      }
    ],

    dragChallenges: {
      differential: {
        title: "Reto A: Clasificá hallazgos por Diagnóstico Diferencial",
        instruction: "Arrastrá (o tocá para seleccionar y luego tocá una columna) cada tarjeta clínica hacia la enfermedad que corresponde según el cuadro OPS.",
        zones: [
          { id: "sarampion", label: "Sarampión" },
          { id: "rubeola", label: "Rubéola" },
          { id: "dengue", label: "Dengue" },
          { id: "chikunguna", label: "Chikunguña" },
          { id: "zika", label: "Zika" }
        ],
        items: [
          { id: "d1", text: "Fiebre alta + tos, coriza y conjuntivitis frecuentes + distribución cefalocaudal", target: "sarampion" },
          { id: "d2", text: "Manchas de Koplik (2–3 mm en mucosa bucal) + Paramyxoviridae", target: "sarampion" },
          { id: "d3", text: "Hasta 50% subclínicas; tos ausente; artralgia y linfadenopatía frecuentes", target: "rubeola" },
          { id: "d4", text: "Incubación 12–23 días; febrícula o ausencia de fiebre; género Rubivirus", target: "rubeola" },
          { id: "d5", text: "Exantema centrífugo; fiebre moderada o bifásica; sin tos ni coriza", target: "dengue" },
          { id: "d6", text: "Fiebre alta + artralgia indispensable + prurito intenso; conjuntivitis frecuente en niños", target: "chikunguna" },
          { id: "d7", text: "Incubación 2–7 días; conjuntivitis indispensable + prurito intenso; febrícula o sin fiebre", target: "zika" }
        ]
      },
      samples: {
        title: "Reto B: Muestras de Laboratorio y Requisitos",
        instruction: "Ubicá cada especificación técnica en el tipo de muestra o prueba correspondiente.",
        zones: [
          { id: "sangre", label: "Serología (Sangre)" },
          { id: "hisopado", label: "Hisopado (Nasal/Faríngeo)" },
          { id: "orina", label: "Orina" },
          { id: "pareado", label: "Sueros Pareados / Avidez" }
        ],
        items: [
          { id: "s1", text: "5 a 8 ml en tubo estéril sin anticoagulante; centrifugar y separar suero", target: "sangre" },
          { id: "s2", text: "Desde primer contacto hasta 30 días del exantema (detecta IgM e IgG)", target: "sangre" },
          { id: "s3", text: "En Medio de Transporte Viral (MTV); plazo máximo 7 días tras exantema (HNF/ANF)", target: "hisopado" },
          { id: "s4", text: "En frasco estéril rotulado; plazo máximo 14 días tras inicio del exantema", target: "orina" },
          { id: "s5", text: "Aislamiento viral, RT-PCR de ARN y secuenciación N-450 (opción no invasiva)", target: "orina" },
          { id: "s6", text: "Segunda muestra 14–21 días después de la primera para seroconversión IgG", target: "pareado" },
          { id: "s7", text: "Anticuerpos IgG de baja avidez indican infección reciente", target: "pareado" }
        ]
      },
      snvsControl: {
        title: "Reto C: Definiciones SNVS 2.0 y Control de Brote",
        instruction: "Clasificá cada criterio o medida en su categoría correspondiente.",
        zones: [
          { id: "sospechoso", label: "Sospechoso / Probable SNVS" },
          { id: "confirmado", label: "Confirmado / Descartado" },
          { id: "vacunacion", label: "Bloqueo y Vacunación" },
          { id: "campo48", label: "Investigación 48 h y Contactos" }
        ],
        items: [
          { id: "c1", text: "Fiebre axilar > 38 °C y exantema o sospecha clínica, sin importar antecedente vacunal", target: "sospechoso" },
          { id: "c2", text: "Resultado de IgM positivo o indeterminado pendiente de derivación al LNR (transitorio)", target: "sospechoso" },
          { id: "c3", text: "Seroconversión IgG (14 días), rRT-PCR o aislamiento viral sin vacunación reciente", target: "confirmado" },
          { id: "c4", text: "IgM negativa a partir del 4.º día del exantema o sin seroconversión en pareadas", target: "confirmado" },
          { id: "c5", text: "Selectiva en 48–72 h (mínimo 9 manzanas + ruta) vs. Masiva si hay varias cadenas", target: "vacunacion" },
          { id: "c6", text: "Inmunoglobulina de pool (≤ 6 días del contacto) en < 6 meses, inmunodeprimidos y embarazadas", target: "vacunacion" },
          { id: "c7", text: "Concluir investigación domiciliaria y ficha epidemiológica completa dentro de las 48 h", target: "campo48" },
          { id: "c8", text: "Seguimiento de contactos directos por 30 días y búsqueda activa institucional/comunitaria", target: "campo48" }
        ]
      }
    },

    trivia: [
      {
        q: "¿Dentro de cuántas horas debe notificarse un caso sospechoso de sarampión al sistema de vigilancia?",
        options: ["Dentro de las 24 horas (notificación inmediata)", "Dentro de las 72 horas", "Dentro de los 7 días", "Al confirmar IgM positiva"],
        correct: 0,
        exp: "La notificación de un caso sospechoso debe ser INMEDIATA, dentro de las 24 horas de haber sido detectado."
      },
      {
        q: "¿Cuál de estas enfermedades infecciosas tiene la mayor tasa de reproducción / contagio (R0)?",
        options: ["Hepatitis C", "Parotiditis", "Sarampión", "VIH"],
        correct: 2,
        exp: "El sarampión posee la tasa de reproducción (R0) más alta entre estas enfermedades infecciosas."
      },
      {
        q: "¿Qué ayuda a identificar la detección del genotipo y el linaje del virus del sarampión?",
        options: [
          "Únicamente la edad del paciente",
          "Las rutas de transmisión del virus y el posible origen de un brote",
          "La necesidad de notificar al nivel nacional",
          "El tiempo de cuarentena"
        ],
        correct: 1,
        exp: "La secuenciación (genotipo y linaje) permite identificar las rutas de transmisión del virus y el posible origen del brote; pero NO se debe esperar para notificar."
      },
      {
        q: "¿Cuál es el período de transmisibilidad del sarampión respecto al inicio del exantema?",
        options: ["2 días antes y 2 días después", "4 días antes y hasta 4 días después", "7 días antes y 7 días después", "Solo mientras dura la fiebre"],
        correct: 1,
        exp: "El sarampión puede transmitirse 4 días antes y hasta 4 días después del inicio del exantema (en rubéola son 7 días antes y 7 después)."
      },
      {
        q: "¿Qué genotipo del virus del sarampión es exclusivamente de origen vacunal y NO causa infección por virus salvaje?",
        options: ["Genotipo D8", "Genotipo B3", "Genotipo A", "Genotipo H1"],
        correct: 2,
        exp: "El genotipo A es exclusivamente de origen vacunal y no es agente causal de una infección por virus salvaje."
      },
      {
        q: "¿Cuál es el rango de temperatura de la cadena de frío para las muestras de sangre, hisopado y orina?",
        options: ["−20 °C a −10 °C", "0 °C exactos", "2 °C a 8 °C", "15 °C a 20 °C"],
        correct: 2,
        exp: "Las tres muestras (suero, hisopado en MTV y orina) deben mantenerse en cadena de frío de 2 a 8 °C."
      },
      {
        q: "¿Dentro de cuántas horas debe concluirse la investigación en el domicilio y el llenado completo de la ficha epidemiológica?",
        options: ["Dentro de las 24 horas", "Dentro de las 48 horas", "Dentro de las 72 horas", "Dentro de los 7 días"],
        correct: 1,
        exp: "La investigación domiciliaria y el llenado completo de la ficha epidemiológica deben concluirse dentro de las 48 horas posteriores a la notificación."
      },
      {
        q: "¿Durante cuántos días debe hacerse el seguimiento de los contactos directos de un caso confirmado?",
        options: ["7 días", "14 días", "21 días", "30 días"],
        correct: 3,
        exp: "El censo y seguimiento de síntomas de los contactos directos se realiza durante 30 días."
      },
      {
        q: "¿Qué grupo de edad presenta mayor riesgo de complicaciones graves por sarampión?",
        options: [
          "Únicamente niños mayores de 5 años",
          "Solo adultos mayores de 65 años",
          "Niños menores de 5 años y adultos mayores de 20 años",
          "Exclusivamente recién nacidos"
        ],
        correct: 2,
        exp: "Por grupo de edad, los menores de 5 años y los adultos mayores de 20 años presentan mayor riesgo de complicaciones graves (desnutrición e inmunodeficiencias también aumentan el riesgo)."
      },
      {
        q: "¿Qué condición se requiere para nombrar un nuevo 'linaje' viral además de secuenciar la región N-450?",
        options: [
          "Al menos 5 secuencias en un municipio en 3 meses",
          "Al menos 50 secuencias idénticas en varios países durante un mínimo de 2 años",
          "Cualquier secuencia distinta del genotipo A",
          "Un brote con más de 10 casos secundarios"
        ],
        correct: 1,
        exp: "Para nombrar un linaje se requiere el reporte de al menos 50 secuencias idénticas presentes en varios países durante un período mínimo de dos años."
      },
      {
        q: "¿Cuál es la primera acción que deben realizar los integrantes del Equipo de Respuesta Rápida (ERRA) ante un caso confirmado?",
        options: [
          "Elaborar la línea de tiempo sin coordinarse",
          "Organizar el trabajo del equipo y revisar las funciones de cada integrante",
          "Iniciar la vacunación masiva nacional",
          "Esperar el informe del Comité de Sostenibilidad"
        ],
        correct: 1,
        exp: "Los integrantes del ERRA deben organizarse y revisar las funciones de cada integrante para evitar duplicaciones y demoras en la implementación de la respuesta."
      },
      {
        q: "En el estudio de laboratorio, ¿qué indica una IgG de 'baja avidez'?",
        options: ["Inmunidad antigua por vacunación infantil", "Falso negativo de PCR", "Infección reciente", "Resistencia al virus"],
        correct: 2,
        exp: "Poco después de un primer contacto se detectan anticuerpos IgG con avidez baja (asociados a infección reciente); al cabo de unos meses cambia a avidez alta."
      },
      {
        q: "Según el Manual Nacional (SNVS 2.0), ¿bajo qué nombre de evento y modalidad se notifica un caso sospechoso de sarampión?",
        options: [
          "Evento 'Sarampión aislado', modalidad agrupada semanal",
          "Evento 'Enfermedad Febril Exantemática - EFE (Sarampión/Rubéola)', modalidad nominal, estrategia universal y periodicidad inmediata",
          "Evento 'Exantema viral', periodicidad mensual",
          "Solo se notifica en el módulo ESAVI del SISA"
        ],
        correct: 1,
        exp: "En SNVS 2.0 se notifica como 'Enfermedad Febril Exantemática - EFE (Sarampión/Rubéola)', modalidad nominal, estrategia universal, periodicidad inmediata (más notificación negativa semanal) y código CIE-10 B05/B06."
      },
      {
        q: "Según la normativa nacional (SNVS 2.0), ¿qué indica una detección aislada de IgM positiva en suero?",
        options: [
          "Confirma definitivamente la infección aguda sin necesidad de estudios adicionales",
          "No confirma por sí sola la infección aguda; clasifica transitoriamente como Caso probable y requiere derivación al Laboratorio Nacional de Referencia",
          "Descarta el caso automáticamente",
          "Confirma infección por dengue"
        ],
        correct: 1,
        exp: "Según el Manual SNVS 2.0, el valor predictivo positivo de la serología disminuye en ausencia de circulación endémica; la IgM aislada no confirma infección aguda y toda muestra positiva o indeterminada debe derivarse al LNR."
      },
      {
        q: "Según el Manual SNVS 2.0, ¿dentro de cuántos días posteriores al contacto se indica Inmunoglobulina de pool en pacientes inmunodeprimidos, embarazadas sin evidencia de inmunidad y menores de 6 meses?",
        options: ["Dentro de las primeras 24 horas", "Dentro de los 6 días posteriores al contacto", "Hasta los 14 días posteriores", "Hasta los 21 días posteriores"],
        correct: 1,
        exp: "La inmunoglobulina de pool se indica dentro de los 6 días posteriores al contacto (0,25 ml/kg IM; en inmunocomprometidos 0,5 ml/kg, dosis máxima 15 ml)."
      }
    ]
  }
};
