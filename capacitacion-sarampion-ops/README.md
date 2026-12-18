# Sarampión — Capacitación para Personal de Salud

Aplicación web educativa, interactiva y 100% estática diseñada para la formación y actualización de equipos de salud en vigilancia epidemiológica, clínica, diagnóstico de laboratorio y control de brotes de sarampión.

> **Contenido técnico OPS / OMS · Residencia Interdisciplinaria en Epidemiología y Dirección de Epidemiología de Neuquén**

---

## Nota para el equipo de desarrollo

Hola 👋 ¡Les comparto este proyecto para que lo revisen, mejoren o publiquen!  
Aclaro con total sinceridad que **no sé programar (¡todavía!), aunque me encantaría aprender** 😄. Todo el proyecto fue ideado, estructurado y validado desde la perspectiva sanitaria y pedagógica (contenido técnico oficial, flujos de trabajo de guardia, laboratorio y epidemiología), armando una base estática sencilla para que sea fácil de mantener y desplegar.

---

## Descripción general del proyecto

Es una **Single Page Application (SPA) estática** construida únicamente con **HTML5, CSS3 y JavaScript puro (Vanilla JS)**, sin frameworks ni pasos de compilación (*build step*). Puede abrirse en cualquier servidor estático o subirse directamente a **Netlify** o **GitHub Pages**.

### Estructura de archivos

```text
capacitacion-sarampion-ops/
├── index.html          # Portada de ingreso (100vh), navegación, Inicio, Contenidos, Juegos y Herramientas
├── styles.css          # Sistema visual institucional (paleta Salud Neuquén + diseño responsivo)
├── data.js             # Datos estructurados (apartados, diagnóstico diferencial, glosarios, casos y trivia)
├── app.js              # Lógica de navegación, renderizado modular, simuladores, SVG, juegos y herramientas
├── SARAMPION.jpeg      # Imagen principal utilizada en la portada de ingreso
└── assets/             # Recursos descargables y material gráfico oficial
    ├── Anexo-1.png                        # Esquema de embalaje con caja SISTEG comercial
    ├── Anexo-2.png                        # Esquema de embalaje con caja SISTEG artesanal
    ├── Anexo-3.png                        # Etiqueta de Sustancia Infecciosa UN 3373
    ├── IO-RL-EFE-v01-2026.pdf             # Instructivo Operativo Red de Laboratorios - EFE
    ├── IO-RL-BS-01-Embalaje-v01-2026.pdf  # Instructivo Operativo de Embalaje Triple Envase
    ├── Sarampion-aislamientos.pdf         # Documento de aislamiento de casos y exclusión de contactos
    └── RS-2026-04299045-NEU-MS.pdf        # Resolución de fortalecimiento de acciones de vacunación
```

---

## Secciones y funcionalidades

1. **Portada de ingreso (pantalla completa)**
   - Presenta la imagen institucional (`SARAMPION.jpeg`), los créditos autorales y accesos directos a **Inicio (Resumen General)**, **Contenidos Técnicos**, **Herramientas** y **Centro de Juegos**.
2. **Inicio (Resumen General)**
   - Alerta clínica inmediata, esquema de vacunación (Triple y Doble Viral) y pautas para viajeros.
   - Reproductor de video HTML5 (*"Sarampión - Clínica y Respuesta Sanitaria"*).
   - Acceso directo a **Cómo abordar un caso sospechoso** y descarga de la resolución `RS-2026-04299045-NEU-MS.pdf`.
3. **Contenidos Técnicos (4 apartados)**
   - **1. Clínica**: Clínica y complicaciones; Diagnóstico diferencial (tabla comparativa interactiva de 7 enfermedades febriles exantemáticas).
   - **2. Laboratorio**:
     - **Red de Laboratorios** (sección destacada para personal de la Red de Laboratorios de Neuquén): *Instructivo Operativo EFE (IO-RL-EFE)* con descarga de PDF, *Embalaje de muestra (IO-RL-BS-01)* con Anexos 1–3 y descarga de PDF, y *Recolección de muestras*.
     - *Virus y transmisión*, *Curva de marcadores biológicos* (gráfico SVG interactivo por día de enfermedad) y *Pruebas y confirmación*.
   - **3. Definición de caso y notificación en SNVS 2.0**: Notificación SNVS 2.0 y Alerta, Definiciones de Caso EFE (con comparativa normativa SNVS 2.0 vs. OPS) y Fuente de Infección.
   - **4. Control de brote. ¿Cómo actuar?**:
     - **Abordaje inicial: Guardia y Teléfono** (flujo presencial y telefónico + pasos a iniciar en 48 h y los 3 ejes de entrevista).
     - **Aislamiento y exclusión de contactos** (tablas comunitarias y criterio CDC para personal de salud + descarga de PDF).
     - **Organización de equipos de trabajo** (ERRA por áreas).
     - **Vacunación** (selectiva/bloqueo en 9 manzanas, masiva/barrido, vigilancia activa, esquema de vacunación y profilaxis con inmunoglobulina).
4. **Centro de Juegos (sin registro de usuario, puntaje de sesión en memoria)**
   - **1. Simulador Clínico**: 6 escenarios con retroalimentación técnica inmediata.
   - **2. Arrastrar y Soltar** (compatible también con clic/táctil): 3 tableros (*Diferencial*, *Muestras*, *SNVS y Control*).
   - **3. Desafío Línea de Tiempo**: 3 retos interactivos sobre grillas de días.
   - **4. Trivia Cronometrada**: banco de 15 preguntas (rondas de 10 al azar, reloj de 25 s por pregunta y bonificación por racha).
5. **Herramientas y Glosario**
   - **Línea de Tiempo OPS**: calculadora en calendario real (selector de Mes, Año y deslizador de Día 0 con reinicio automático en 28/29, 30 o 31 días).
   - **Glosario Oficial**: 25 términos OPS con buscador en tiempo real.
   - **Glosario de Laboratorio (Siglas)**: 25 siglas y definiciones del instructivo `IO-RL-EFE` con buscador.

---

## Cómo ejecutarlo localmente y desplegarlo

- **En local**: levantar cualquier servidor HTTP estático desde la raíz del proyecto (por ejemplo `npx serve .` o `python -m http.server 8000`) para asegurar la carga correcta del embed de YouTube y las descargas de PDFs.
- **Netlify / GitHub Pages**: subir directamente toda la carpeta manteniendo intacta la estructura de `assets/` y `SARAMPION.jpeg` (rutas relativas, sin dependencias de compilación).
- **Consideración para despliegue**: el video introductorio se carga embebido desde YouTube (`https://www.youtube.com/watch?v=NRD9F1ZGGEY`), por lo que el archivo local pesado `assets/Capacitación.mp4` figura en `.gitignore` y no es necesario subirlo al repositorio.
