(function () {
  const D = window.SARAMPION_DATA;

  const state = {
    view: "cover",
    moduleId: "ap1",
    moduleTab: "clinica",
    expandedMod: "ap1",
    gameId: "cases",
    toolId: "timeline_tool",
    sessionScore: 0,
    // Simulador clínico
    caseIdx: 0,
    caseScore: 0,
    caseAnswered: false,
    // Drag & Drop
    dragChallenge: "differential",
    dragPlacements: {},
    dragChecked: false,
    selectedCardId: null,
    // Línea de tiempo
    explorerYear: 2026,
    explorerMonth: 12,
    explorerDay0: 11,
    timelineQIdx: 0,
    timelineScore: 0,
    timelinePicked: [],
    timelineChecked: false,
    // Trivia
    triviaRunning: false,
    triviaQuestions: [],
    triviaIdx: 0,
    triviaScore: 0,
    triviaStreak: 0,
    triviaTimer: 25,
    triviaInterval: null,
    triviaAnswered: false,
    // Herramientas
    glossaryQuery: "",
    labGlossaryQuery: "",
    // Filtro diferencial, marcadores y Red de Labs
    diffHighlight: "Sarampión",
    markerDay: 4,
    redLabView: "algoritmo"
  };

  function addScore(pts) {
    state.sessionScore += pts;
  }

  function stopTriviaTimer() {
    if (state.triviaInterval) {
      clearInterval(state.triviaInterval);
      state.triviaInterval = null;
    }
  }

  function switchView(view) {
    if (view !== "games") stopTriviaTimer();
    state.view = view;
    document.body.classList.toggle("on-cover", view === "cover");
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.view === view);
    });

    if (view === "modules") renderModules();
    if (view === "games") renderGames();
    if (view === "tools") renderTools();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== APARTADOS TÉCNICOS ====================
  function renderModules() {
    const navList = document.getElementById("modules-nav-list");
    navList.innerHTML = D.modules.map(m => {
      const isOpen = state.expandedMod === m.id;
      const isActive = m.id === state.moduleId;
      return `
        <div class="module-nav-group ${isOpen ? "is-open" : ""}">
          <button type="button" class="module-nav-item ${isActive ? "active" : ""}" data-mod="${m.id}" aria-expanded="${isOpen}">
            <span class="module-nav-title">${m.title}</span>
            <span class="module-nav-chevron" aria-hidden="true">${isOpen ? "▾" : "▸"}</span>
          </button>
          <div class="module-subnav-list" ${isOpen ? "" : "hidden"}>
            ${m.tabs.map(t => `
              <button type="button" class="module-subnav-item ${isActive && t.id === state.moduleTab ? "active" : ""}" data-submod="${m.id}" data-subtab="${t.id}">
                ${t.label}
              </button>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    navList.querySelectorAll("[data-mod]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mod = D.modules.find(m => m.id === btn.dataset.mod);
        if (state.moduleId === mod.id && state.expandedMod === mod.id) {
          state.expandedMod = null;
        } else {
          state.moduleId = mod.id;
          state.moduleTab = mod.tabs[0].id;
          state.expandedMod = mod.id;
        }
        renderModules();
      });
    });

    navList.querySelectorAll("[data-submod]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.moduleId = btn.dataset.submod;
        state.moduleTab = btn.dataset.subtab;
        state.expandedMod = btn.dataset.submod;
        renderModules();
      });
    });

    const mod = D.modules.find(m => m.id === state.moduleId);
    const stage = document.getElementById("module-stage");
    const labGlossaryBtn = mod.id === "ap2"
      ? `<button type="button" class="btn btn-outline" id="go-lab-glossary" style="background:#fff;white-space:nowrap;">Ver Glosario de Laboratorio (Siglas) →</button>`
      : "";
    stage.innerHTML = `
      <div class="module-header" style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;">
        <div style="flex:1;min-width:260px;">
          <span class="card-badge">${mod.badge}</span>
          <h2>${mod.title}</h2>
          <p>${mod.summary}</p>
        </div>
        ${labGlossaryBtn}
      </div>
      <div class="subtabs">
        ${mod.tabs.map(t => `
          <button type="button" class="subtab-btn ${t.highlight ? "subtab-btn-highlight" : ""} ${t.large ? "subtab-btn-lg" : ""} ${t.id === state.moduleTab ? "active" : ""}" data-subtab="${t.id}">${t.label}</button>
        `).join("")}
      </div>
      <div id="module-body"></div>
    `;

    const labBtnEl = document.getElementById("go-lab-glossary");
    if (labBtnEl) {
      labBtnEl.addEventListener("click", () => {
        state.toolId = "lab_glossary";
        switchView("tools");
      });
    }

    stage.querySelectorAll("[data-subtab]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.moduleTab = btn.dataset.subtab;
        renderModules();
      });
    });

    renderModuleBody(document.getElementById("module-body"));
  }

  function renderModuleBody(container) {
    const t = state.moduleTab;

    if (t === "virus") {
      container.innerHTML = `
        <div class="info-grid">
          <div class="info-box info-box-navy">
            <h4>El virus del sarampión</h4>
            <ul>
              <li><strong>Virus monotípico</strong> — Género: <em>Morbillivirus</em> · Familia: <em>Paramyxoviridae</em>.</li>
              <li><strong>Clasificación:</strong> 8 grupos (A, B, C, D, E, F, G y H) y <strong>24 genotipos</strong> (A, B1, B2, B3, C1, C2, D1–D11, E, F, G1–G3, H1 y H2).</li>
              <li><strong>Protección:</strong> Vacuna antisarampionosa.</li>
              <li><strong>Contagiosidad:</strong> Entre las enfermedades infecciosas, posee la mayor tasa de reproducción/contagio (R0).</li>
            </ul>
          </div>
        </div>
        <div class="dashed-callout">
          <span class="callout-alert-badge">!</span>
          <div>
            <strong>Transmisión:</strong> De persona a persona a través de gotitas expulsadas por una persona infectada al hablar o respirar (también por vía aérea y, con menor frecuencia, contacto directo). Estas gotitas quedan suspendidas en el aire y entran en contacto con las mucosas de las vías respiratorias altas o la conjuntiva de una persona sana.
          </div>
        </div>
      `;
    } else if (t === "clinica") {
      container.innerHTML = `
        <div class="info-grid">
          <div class="info-box info-box-navy">
            <h4>Síntomas prodrómicos (2 a 4 días)</h4>
            <ul>
              <li>Fiebre (alta, + de 38 °C)</li>
              <li>Malestar general</li>
              <li>Tos</li>
              <li>Coriza</li>
              <li>Conjuntivitis</li>
              <li>Bronquitis</li>
            </ul>
          </div>
          <div class="info-box info-box-green">
            <h4>Manchas de Koplik</h4>
            <p style="margin:0;font-size:0.9rem;">Puntos blancos algo abultados de <strong>2 a 3 mm de diámetro</strong> sobre una base eritematosa en la <strong>mucosa bucal</strong>.</p>
          </div>
          <div class="info-box info-box-orange">
            <h4>Exantema maculopapular</h4>
            <ul>
              <li>Aparece <strong>2 a 4 días</strong> después del inicio de los síntomas prodrómicos en cara, orejas y cuello.</li>
              <li>Alcanza su máxima intensidad <strong>2 o 3 días</strong> desde su aparición y se extiende desde la cabeza al tronco y extremidades (<strong>cefalocaudal</strong>).</li>
              <li>Persiste de <strong>3 a 7 días</strong> y luego se desvanece.</li>
            </ul>
          </div>
        </div>
        <div class="info-box info-box-coral">
          <h4>Complicaciones y grupos de mayor riesgo</h4>
          <ul>
            <li><strong>Complicaciones frecuentes y graves:</strong> Otitis media, neumonía, diarrea, crisis convulsivas febriles, encefalitis y ceguera.</li>
            <li><strong>Mayor riesgo de complicaciones graves:</strong> Niños <strong>menores de 5 años</strong> y adultos <strong>mayores de 20 años</strong>; la desnutrición y las inmunodeficiencias también aumentan esos riesgos.</li>
          </ul>
        </div>
      `;
    } else if (t === "diferencial") {
      container.innerHTML = `
        <p style="margin-top:0;">Enfermedades como rubéola, roséola, eritema infeccioso, dengue, chikunguña y zika pueden enmascarar casos de sarampión. Seleccioná una enfermedad para resaltar sus características clave:</p>
        <div class="subtabs" id="diff-pills">
          ${D.differentialTable.map(row => `
            <button type="button" class="subtab-btn ${state.diffHighlight === row.disease ? "active" : ""}" data-diff="${row.disease}">${row.disease}</button>
          `).join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Enfermedad</th>
                <th>Etiología</th>
                <th>Incubación (días)</th>
                <th>Fiebre</th>
                <th>Exantema / Distribución</th>
                <th>Tos / Coriza / Conjuntivitis</th>
                <th>Artralgia / Linfadenopatía</th>
              </tr>
            </thead>
            <tbody>
              ${D.differentialTable.map(r => {
                const hi = state.diffHighlight === r.disease ? "col-highlight" : "";
                return `
                  <tr>
                    <td class="${hi}"><strong>${r.disease}</strong></td>
                    <td class="${hi}">${r.etiology}</td>
                    <td class="${hi}">${r.incubation}</td>
                    <td class="${hi}">${r.fever} (${r.feverDetail})</td>
                    <td class="${hi}">${r.rash} · ${r.rashDetail} · <em>${r.distribution}</em></td>
                    <td class="${hi}">Tos: ${r.cough}<br/>Coriza: ${r.coryza}<br/>Conj.: ${r.conjunctivitis}</td>
                    <td class="${hi}">Artralgia: ${r.arthralgia}<br/>Linfadenop.: ${r.lymph}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <div class="dashed-callout" style="margin-bottom:0;">
          <span class="callout-alert-badge">i</span>
          <div><strong>Nota clínica (${state.diffHighlight}):</strong> ${D.differentialTable.find(x => x.disease === state.diffHighlight).note}</div>
        </div>
      `;
      container.querySelectorAll("[data-diff]").forEach(b => {
        b.addEventListener("click", () => {
          state.diffHighlight = b.dataset.diff;
          renderModuleBody(container);
        });
      });
    } else if (t === "alerta") {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">!</span>
          <div>
            <strong>Notificación al SNVS 2.0 (Manual de Normas y Procedimientos):</strong> El caso se considera formalmente notificado cuando se encuentra consignado en el Sistema Nacional de Vigilancia de la Salud. Debe realizarse de forma <strong>INMEDIATA (dentro de las 24 horas)</strong> ante la sola sospecha clínica, sin esperar resultados de laboratorio ni de genotipo/linaje.
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Grupo / Evento SNVS 2.0</th>
                <th>CIE-10</th>
                <th>Criterio de ingreso</th>
                <th>Modalidad / Estrategia</th>
                <th>Periodicidad</th>
                <th>Configuración SNVS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Enfermedad Febril Exantemática - EFE (Sarampión / Rubéola)</strong></td>
                <td><strong>B05</strong> Sarampión<br/><strong>B06</strong> Rubéola</td>
                <td>Sospecha (componentes: Clínico, Laboratorio, Epidemiológico)</td>
                <td>Nominal · Universal</td>
                <td><strong>Inmediata</strong></td>
                <td>Alerta inmediata: <strong>SÍ</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="info-grid">
          <div class="info-box info-box-orange" style="grid-column:1/-1;">
            <h4>Factores epidemiológicos de alerta e Indicadores SNVS</h4>
            <ul>
              <li><strong>Alerta de alto riesgo:</strong> Viaje fuera del país (7–21 días previos), contacto con viajero de zona con circulación o brotes simultáneos de arbovirosis.</li>
              <li><strong>Indicadores de calidad de vigilancia:</strong> Tasa de notificación EFE ≥ 2 sospechosos / 100.000 hab.; investigación adecuada &gt; 80%; muestra de sangre adecuada &gt; 80%; llegada al laboratorio &lt; 5 días &gt; 80%; resultados dentro de 4 días &gt; 80%.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (t === "definiciones") {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">i</span>
          <div>
            <strong>Criterio operativo SNVS 2.0 (Argentina) y comparación con fichas OPS:</strong> Todos los casos sospechosos deben contar con clasificación final (no pueden quedar como sospechosos, probables o no conclusivos). Las diferencias operativas vigentes respecto a las láminas regionales OPS se detallan abajo.
          </div>
        </div>
        <div class="info-grid">
          <div class="info-box info-box-navy">
            <h4>Caso sospechoso de EFE y Caso probable</h4>
            <ul>
              <li><strong>Caso sospechoso de EFE:</strong> Paciente de cualquier edad con fiebre (temperatura axilar <strong>&gt; 38 °C</strong>) y exantema, o bien que un trabajador de la salud sospeche sarampión o rubéola, <strong>independientemente del antecedente vacunal</strong>.</li>
              <li><strong>Caso probable (transitorio):</strong> Caso sospechoso con algún resultado de laboratorio indeterminado o positivo, hasta completar estudios de laboratorio e investigación epidemiológica.</li>
            </ul>
          </div>
          <div class="info-box info-box-green">
            <h4>Confirmado por laboratorio o nexo (SNVS 2.0)</h4>
            <ul>
              <li><strong>Confirmado por laboratorio:</strong> Caso sospechoso sin vacunación reciente con: (1) <strong>seroconversión de IgG</strong> en muestras pareadas (intervalo de 14 días), (2) detección de genoma viral por <strong>rRT-PCR</strong>, o (3) <strong>aislamiento viral</strong> en muestras respiratorias u orina. <em>La detección aislada de IgM no confirma infección aguda</em>; toda muestra positiva/indeterminada se deriva al Laboratorio Nacional de Referencia (LNR) para genotipo y linaje.</li>
              <li><strong>Confirmado por nexo epidemiológico:</strong> Contacto directo con caso confirmado por laboratorio que inició exantema <strong>7–21 días antes</strong> (12–23 rubéola).</li>
            </ul>
          </div>
          <div class="info-box info-box-orange">
            <h4>Confirmado por clínica y Otra causa</h4>
            <ul>
              <li><strong>Confirmado por clínica:</strong> Caso sospechoso sin muestra adecuada y sin investigación que permita descartar (se considera falla del sistema de vigilancia).</li>
              <li><strong>Por otra causa diferente:</strong> Caso sospechoso en el que tras investigación completa se verifica otro agente etiológico causal.</li>
            </ul>
          </div>
          <div class="info-box info-box-sand">
            <h4>Relacionado a la vacunación (ESAVI en SISA)</h4>
            <ul>
              <li><strong>Clínicos:</strong> Exantemática febril sin tos ni síntomas respiratorios; inicio <strong>5–23 días</strong> post vacunación (considerar rubéola). Si recibió Triple Viral 5–21 días previos, puede ser ESAVI (notificar en módulo ESAVI de SISA).</li>
              <li><strong>Laboratorio:</strong> IgM+ 8–56 días post vacuna; sin otras causas ni virus salvaje, o virus vacunal por rRT-PCR / genotipo A.</li>
              <li><strong>Epidemiológicos:</strong> Investigación exhaustiva sin fuente conocida ni secundarios; sin bloqueo previo ni viaje 7–21 d (12–23 rubéola).</li>
            </ul>
          </div>
          <div class="info-box info-box-coral">
            <h4>Caso EFE descartado (SNVS 2.0)</h4>
            <ul>
              <li><strong>IgM negativa</strong> a partir del 4.º día del inicio del exantema, o</li>
              <li><strong>Ausencia de seroconversión de IgG</strong> en dos muestras pareadas con 14 días de intervalo, o</li>
              <li><strong>IgM y PCR negativas</strong> antes del 4.º día de comienzo del exantema en muestras virológicas aptas.</li>
            </ul>
          </div>
          <div class="info-box info-box-navy">
            <h4>Aclaración: SNVS 2.0 vs. Láminas OPS</h4>
            <ul>
              <li><strong>Aislamiento respiratorio:</strong> Manual SNVS 2.0 indica hasta <strong>7 días</strong> siguientes al exantema (lámina OPS indica mínimo 4 días).</li>
              <li><strong>Muestras virológicas:</strong> Manual SNVS 2.0 indica <strong>orina hasta 14 días</strong> (preferentemente ≤7) e <strong>HNF hasta 7 días</strong> (en 2 ml MTV o sol. fisiológica, derivación ≤48 h); tabla OPS indica HNF hasta 14 d y orina hasta 10 d.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (t === "fuente") {
      container.innerHTML = `
        <div class="info-grid">
          <div class="info-box info-box-navy">
            <h4>Clasificación según fuente de infección</h4>
            <ul>
              <li><strong>Caso importado:</strong> Expuesto fuera del país durante los <strong>7 a 21 días</strong> previos al exantema (12 a 23 días para rubéola).</li>
              <li><strong>Relacionado con la importación:</strong> Adquirido localmente en cadena originada por un caso importado.</li>
              <li><strong>Fuente desconocida:</strong> No fue posible determinar la fuente.</li>
              <li><strong>Caso endémico:</strong> Cadena con el mismo genotipo y linaje circulando <strong>≥ 12 meses</strong> en el país.</li>
              <li><strong>Restablecimiento de transmisión endémica:</strong> Circulación ininterrumpida ≥ 12 meses de una cepa en zona delimitada (post verificación si ya había sido eliminada).</li>
              <li><strong>Muerte relacionada a sarampión:</strong> Fallecimiento dentro de los <strong>30 días</strong> posteriores al inicio del exantema por complicación (p. ej., neumonía). Encefalitis posinfecciosa y PEES ocurren meses o años después.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (t === "marcadores") {
      renderMarkersChart(container);
    } else if (t === "confirmacion") {
      container.innerHTML = `
        <div class="info-grid">
          <div class="info-box info-box-navy">
            <h4>Pruebas Serológicas (Suero)</h4>
            <ul>
              <li><strong>IgM:</strong> Primeros anticuerpos producidos; indica infección activa o reciente. Sigue siendo el análisis rutinario en vigilancia integrada.</li>
              <li><strong>IgG:</strong> Informa estado inmune (infección o vacunación reciente/pasada).</li>
              <li><strong>Seroconversión en sueros pareados:</strong> Incremento significativo de IgG entre fase aguda (primeros 7 días) y convaleciente (14–21 días tras la 1.ª muestra).</li>
              <li><strong>Avidez de IgG:</strong> Baja avidez = infección reciente; al cabo de unos meses cambia a alta avidez.</li>
            </ul>
          </div>
          <div class="info-box info-box-green">
            <h4>Pruebas Virológicas y Secuenciación</h4>
            <ul>
              <li><strong>Aislamiento viral</strong> en cultivos celulares.</li>
              <li><strong>Detección de ARN viral</strong> por RT-PCR en tiempo real.</li>
              <li><strong>Secuenciación región N-450:</strong> Identifica el <strong>genotipo</strong> (rutas de transmisión y posible origen).</li>
              <li><strong>Linaje:</strong> Requiere reporte de al menos <strong>50 secuencias idénticas</strong> presentes en varios países durante un período mínimo de <strong>2 años</strong>.</li>
            </ul>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-box info-box-orange">
            <h4>4 Criterios de confirmación (basta 1; se aconseja &gt;1 en Américas)</h4>
            <ol>
              <li>IgM específica positiva.</li>
              <li>Seroconversión o aumento significativo de IgG en sueros pareados.</li>
              <li>Aislamiento viral o detección de ARN por PCR en tiempo real.</li>
              <li>Detección de secuencia del genoma viral de tipo salvaje.</li>
            </ol>
          </div>
          <div class="info-box info-box-coral">
            <h4>Si NO hay muestra de laboratorio</h4>
            <ol>
              <li>Confirmación por <strong>nexo epidemiológico</strong> con caso confirmado por laboratorio (investigación minuciosa).</li>
              <li>Si no es posible, clasificar por <strong>características clínicas</strong>.</li>
              <li>Convocar al <strong>Comité Nacional de Sostenibilidad</strong> (o equivalente) para decidir confirmación o descarte.</li>
            </ol>
          </div>
        </div>
      `;
    } else if (t === "control") {
      container.innerHTML = `
        <div class="info-grid">
          <div class="info-box info-box-green">
            <h4>1. Vacunación Selectiva / Bloqueo</h4>
            <ul>
              <li>Ante 1 solo caso confirmado (aislado rápidamente) + contactos vacunados, en observación o aislados si síntomas.</li>
              <li>Realizar dentro de las <strong>48 horas</strong> tras la notificación.</li>
              <li>Área: mínimo <strong>9 manzanas</strong> alrededor del domicilio y siguiendo la <strong>ruta de desplazamiento</strong>.</li>
              <li>Priorizar: <strong>personal sanitario</strong> (remunerado y no remunerado), personas sin tarjeta y sin 2 dosis documentadas.</li>
            </ul>
          </div>
          <div class="info-box info-box-orange">
            <h4>2. Vacunación Masiva y Barrido Documentado</h4>
            <ul>
              <li><strong>Masiva (indiscriminada y agresiva):</strong> Cuando el brote se detecta tardíamente y hay varias cadenas de transmisión (nivel subnacional o nacional). Requiere <strong>microplanificación</strong>.</li>
              <li>Depende de: proporción por edad, cobertura de campañas previas, número de casos, coberturas rutinarias y recursos humanos/financieros.</li>
              <li><strong>Barrido documentado:</strong> Selectivo o masivo, buscando y registrando población vacunada y no vacunada.</li>
            </ul>
          </div>
          <div class="info-box info-box-navy">
            <h4>3. Vigilancia activa y Sala de Situación</h4>
            <ul>
              <li>Intensificar vigilancia activa local en paralelo a la pasiva nacional (obligatorio incluso ante 1 solo caso confirmado).</li>
              <li>Triangular diariamente en la <strong>sala de situación</strong> datos epidemiológicos y avances de vacunación para adelantarse al virus.</li>
            </ul>
          </div>
        </div>

        <div class="info-grid" style="margin-top:0.25rem;">
          <div class="info-box info-box-green">
            <h4>Esquema de vacunación (Triple y Doble Viral)</h4>
            <ul>
              <li><strong>Dosis Cero:</strong> Aplicación adicional de vacuna (doble viral o triple viral) indicada de forma puntual para bebés de <strong>6 a 11 meses</strong> en situaciones de riesgo o viajes a zonas con brote.</li>
              <li><strong>1.ª dosis:</strong> 12 meses de vida.</li>
              <li><strong>2.ª dosis:</strong> Nacidos/as a partir del 01/07/2024 a los <strong>15–18 meses</strong>; nacidos/as hasta el 30/06/2024 en el año que cumplen <strong>5 años</strong> (4/5 años ingreso escolar).</li>
              <li><strong>Contexto de brote:</strong> En contexto de brote se aplica una dosis extra de refuerzo a menores de 5 años que no reemplaza el esquema tradicional de dos dosis.</li>
              <li><strong>Mayores de 5 años, adolescentes y adultos:</strong> Acreditar al menos <strong>2 dosis</strong> aplicadas después del año de vida o contar con serología IgG positiva para sarampión.</li>
              <li><strong>Nacidos antes de 1965:</strong> Se consideran inmunes y no necesitan vacunarse.</li>
              <li><strong>Viajeros:</strong> Verificar esquemas completos antes de viajar. Bebés de <strong>6 a 11 meses</strong> que viajen a zonas con brotes activos requieren dosis cero.</li>
            </ul>
          </div>
          <div class="info-box info-box-orange">
            <h4>Profilaxis y Medidas ante Brotes (SNVS 2.0)</h4>
            <ul>
              <li><strong>Inmunoglobulina de pool:</strong> Indicada dentro de los <strong>6 días</strong> posteriores al contacto con casos confirmados en pacientes severamente inmunodeprimidos (sin importar vacunación), embarazadas sin inmunidad y menores de 6 meses. Vía IM: <strong>0,25 ml/kg</strong> (en inmunocomprometidos: <strong>0,5 ml/kg</strong>, máx. 15 ml).</li>
              <li><strong>Acciones de control ante todo caso sospechoso:</strong> Sin esperar confirmación diagnóstica. Instituciones públicas y privadas notifican en 24 h a epidemiología local; bloqueo con vacuna triple/doble viral o gammaglobulina dentro de las <strong>48 horas</strong> del diagnóstico de caso sospechoso.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (t === "erra") {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">!</span>
          <div>
            <strong>Primera acción del ERRA frente a un caso confirmado:</strong> Organizar el trabajo del equipo y revisar las funciones que cada integrante realizará para evitar duplicaciones y demoras en la respuesta.
          </div>
        </div>
        <div class="info-grid">
          ${D.erraAreas.map((a, i) => `
            <div class="info-box ${i % 2 === 0 ? "info-box-navy" : "info-box-green"}">
              <h4>${a.area}</h4>
              <ul>${a.items.map(it => `<li>${it}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
      `;
    } else if (t === "algoritmo" || t === "efe" || t === "embalaje" || t === "muestras") {
      renderLabSection(container, t);
    } else if (t === "documentos" || t === "legales") {
      renderDocumentationSection(container, t);
    } else if (t === "abordaje") {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">!</span>
          <div>
            <strong>Flujo operativo ante sospecha de sarampión:</strong> El abordaje inmediato busca evitar la transmisión aérea en salas de espera y transporte, garantizar la notificación dentro de las <strong>24 horas</strong> e iniciar la investigación y control dentro de las <strong>48–72 horas</strong>.
          </div>
        </div>
        <div class="flow-grid">
          <div class="info-box info-box-coral">
            <h4>Abordaje por guardia (atención presencial)</h4>
            <ol class="step-list">
              <li><strong>Detección clínica:</strong> Fiebre (&gt; 38 °C) y exantema maculopapular, o sospecha de sarampión/rubéola por parte del trabajador de salud independientemente del antecedente vacunal.</li>
              <li><strong>Aislamiento respiratorio inmediato:</strong> Separar de otras personas (evitar salas de espera comunes) e iniciar aislamiento respiratorio inmediato.</li>
              <li><strong>Notificación inmediata (&lt; 24 h):</strong> Confeccionar la FNO completa (en formato electrónico o papel) y cargar el evento nominal en <strong>SNVS 2.0</strong> (<em>Enfermedad Febril Exantemática - EFE</em>) sin esperar resultados de laboratorio.</li>
              <li><strong>Toma de muestras al primer contacto:</strong> Obtener suero + muestra respiratoria (HNF/ANF) + orina según algoritmo vigente, rotular y mantener refrigeradas para derivación dentro de las 48 h.</li>
              <li><strong>Contactos e inicio de bloqueo:</strong> Identificar contactos (convivientes y personas que compartieron espacio cerrado hasta 2 h después de retirarse el caso), verificar carnet/NomiVac y evaluar vacunación en ≤72 h o exclusión preventiva.</li>
            </ol>
          </div>
          <div class="info-box info-box-navy">
            <h4>Abordaje por teléfono (consulta o seguimiento)</h4>
            <ol class="step-list">
              <li><strong>Indicar aislamiento domiciliario inmediato:</strong> Si un paciente o contacto en seguimiento refiere fiebre, síntomas respiratorios o exantema, indicarle <strong>permanecer en su domicilio</strong>, no concurrir en transporte público y evitar contacto con otras personas.</li>
              <li><strong>Recabar datos clave en entrevista breve:</strong> Fecha de inicio de fiebre y exantema, antecedentes de viaje o contacto en los 7–21 días previos (7–23 días en FNO), estado vacunal, convivientes y presencia de <strong>embarazadas, menores de 1 año o inmunosuprimidos</strong>.</li>
              <li><strong>Notificar y coordinar circuito seguro:</strong> Cargar la sospecha de forma inmediata (&lt; 24 h) en SNVS 2.0 y coordinar toma de muestras (visita domiciliaria o ingreso directo por circuito sin circulación en áreas comunes) dentro de las 48 h.</li>
              <li><strong>Evaluar contactos expuestos:</strong> Realizar censo y seguimiento durante 30 días, evaluar vacunación de bloqueo dentro de las 72 h, indicar inmunoglobulina (≤ 6 días) en grupos vulnerables e indicar exclusión preventiva si corresponde.</li>
            </ol>
          </div>
        </div>

        <div class="info-grid" style="margin-top:1.15rem;">
          <div class="info-box info-box-orange">
            <h4>Pasos que deben INICIARSE dentro de las 48 horas</h4>
            <ul>
              <li><strong>Investigación en domicilio</strong> y llenado completo de la ficha epidemiológica (<em>concluir dentro de las 48 h</em>).</li>
              <li><strong>Entrevista estructurada</strong> (determinar fuente de infección y rutas).</li>
              <li><strong>Censo de contactos</strong> para seguimiento de síntomas durante <strong>30 días</strong>.</li>
              <li><strong>Obtención y envío de muestras</strong> (suero, respiratorias o de orina) del caso y sus contactos sintomáticos.</li>
            </ul>
          </div>
          <div class="info-box info-box-navy">
            <h4>Los 3 ejes de la entrevista eficaz y la Línea de Tiempo</h4>
            <ul>
              <li><strong>1) Exposición / incubación (7 a 21 días antes del exantema):</strong> <em>¿Dónde se produjo el contagio?</em> Personas con las que vive, lugares visitados, viajes (3 semanas previas) y medios de transporte.</li>
              <li><strong>2) Transmisibilidad (4 días antes y 4 días después del exantema):</strong> <em>¿A quién contagió?</em> Fechas, rutas de desplazamiento, convivientes, visitas y lugares visitados.</li>
              <li><strong>3) Aparición de casos secundarios (7 días después del 1.er día de transmisibilidad hasta 21 días después del último día de transmisibilidad):</strong> <em>¿Cómo evitar el contagio?</em> Seguimiento de contactos, vacunación de susceptibles y adelantarse al virus.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (t === "aislamientos") {
      renderAislamientos(container);
    }
  }

  // ==================== LABORATORIO, DOCUMENTACIÓN Y AISLAMIENTOS ====================
  function renderDocumentationSection(container, tab) {
    if (tab === "legales") {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">i</span>
          <div>
            <strong>Marco Legal y Resoluciones Ministeriales vigentes:</strong> Descargá las resoluciones provinciales vinculadas al fortalecimiento de acciones de vacunación y vigilancia de sarampión.
          </div>
        </div>
        <div class="download-card">
          <div>
            <strong>Resolución del fortalecimiento de las acciones de vacunación contra el sarampión</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);">Documento oficial: RS-2026-04299045-NEU-MS</div>
          </div>
          <a class="btn btn-primary" href="assets/RS-2026-04299045-NEU-MS.pdf" download="RS-2026-04299045-NEU-MS.pdf" style="text-decoration:none;">Descargar PDF ↓</a>
        </div>
        <div class="download-card">
          <div>
            <strong>Resolución Ministerial — RESOL-2026-3401-E-NEU-MS</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);">Documento oficial: RESOL-2026-3401-E-NEU-MS.pdf</div>
          </div>
          <a class="btn btn-primary" href="assets/RESOL-2026-3401-E-NEU-MS.pdf" download="RESOL-2026-3401-E-NEU-MS.pdf" style="text-decoration:none;">Descargar PDF ↓</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="dashed-callout">
        <span class="callout-alert-badge">i</span>
        <div>
          <strong>Repositorio centralizado de documentos técnicos:</strong> Desde aquí podés descargar todas las guías, instructivos operativos, algoritmos diagnósticos y protocolos de aislamiento vigentes. Para resoluciones legales, ingresá a la pestaña <strong>Legales</strong>.
        </div>
      </div>
      <div class="download-card">
        <div>
          <strong>Guía de vigilancia y manejo de casos Neuquén (Marzo 2024)</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Enfermedad Febril Exantemática — Ministerio de Salud de Neuquén</div>
        </div>
        <a class="btn btn-primary" href="assets/ENFERMEDAD-FEBRIL-EXANTEMATICA.pdf" download="Guía de vigilancia y manejo de casos Neuquén (Marzo 2024).pdf" style="text-decoration:none;">Descargar PDF ↓</a>
      </div>
      <div class="download-card">
        <div>
          <strong>Algoritmo Diagnostico - Sarampión NQN - 2026</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Algoritmo oficial de diagnóstico por laboratorio (Red de Laboratorios)</div>
        </div>
        <a class="btn btn-primary" href="assets/Algoritmo diagnostico.pdf" download="Algoritmo Diagnostico - Sarampión NQN - 2026.pdf" style="text-decoration:none;">Descargar PDF ↓</a>
      </div>
      <div class="download-card">
        <div>
          <strong>Instructivo Operativo Laboratorio - Enfermedades Exantemáticas v01 [2026] (IO-RL-EFE)</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Red de Laboratorios de Neuquén</div>
        </div>
        <a class="btn btn-primary" href="assets/IO-RL-EFE-v01-2026.pdf" download="Intructivo Operativo Laboratorio-Enfermedades Exantematicas v01 [2026].pdf" style="text-decoration:none;">Descargar PDF ↓</a>
      </div>
      <div class="download-card">
        <div>
          <strong>Embalaje para muestras biológicas v01 [2026] (IO-RL-BS-01)</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Sistema de Triple Envase (SISTEG / UN 3373)</div>
        </div>
        <a class="btn btn-primary" href="assets/IO-RL-BS-01-Embalaje-v01-2026.pdf" download="IO-RL-BS-01-Embalaje para muestras biológicas v01 [2026].pdf" style="text-decoration:none;">Descargar PDF ↓</a>
      </div>
      <div class="download-card">
        <div>
          <strong>Sarampión | Aislamiento de casos y exclusión de contactos</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Ministerio de Salud de Neuquén</div>
        </div>
        <a class="btn btn-primary" href="assets/Sarampion-aislamientos.pdf" download="Sarampión aislamientos.pdf" style="text-decoration:none;">Descargar PDF ↓</a>
      </div>
    `;
  }

  function renderLabSection(container, tab) {
    if (tab === "algoritmo") {
      container.innerHTML = `
        <div class="info-box info-box-navy" style="background:#FFFFFF;">
          <div style="text-align:center;">
            <img src="assets/Algoritmo-diagnostico.png" alt="Algoritmo diagnóstico" style="max-width:860px;width:100%;height:auto;border:1px solid var(--border);border-radius:10px;" />
          </div>
        </div>
        <div class="download-card">
          <div>
            <strong>Algoritmo Diagnostico - Sarampión NQN - 2026</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);">Documento oficial completo</div>
          </div>
          <a class="btn btn-primary" href="assets/Algoritmo diagnostico.pdf" download="Algoritmo Diagnostico - Sarampión NQN - 2026.pdf" style="text-decoration:none;">Descargar PDF completo ↓</a>
        </div>
      `;
    } else if (tab === "efe") {
      container.innerHTML = `
        <div class="info-box info-box-navy" style="margin-bottom:1rem;">
          <h4>Desarrollo (IO-RL-EFE v01)</h4>
          <ul class="step-list">
            <li>Cada efector público y privado debe revisar su circuito de derivación hasta los laboratorios de referencia y definir responsables y medios de traslado.</li>
            <li>Registrar las peticiones en SIL según la tabla de códigos vigente:</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Código SIL</th><th>Descripción</th><th>Muestra</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1145</strong></td><td>Rubéola, Ac. IgG Anti-</td><td>Suero</td></tr>
                <tr><td><strong>1150</strong></td><td>Rubéola, Ac. IgM Anti-</td><td>Suero</td></tr>
                <tr><td><strong>1151</strong></td><td>Rubéola, ARN [PCR]</td><td>Aspirado Nasofaríngeo · Hisopado Nasofaríngeo · Orina</td></tr>
                <tr><td><strong>8982</strong></td><td>Sarampión, Ac. IgG Anti-</td><td>Suero* <em>(*No corresponde por algoritmo. No se realiza en Salud Pública Provincial.)</em></td></tr>
                <tr><td><strong>8990</strong></td><td>Sarampión, Ac. IgM Anti-</td><td>Suero</td></tr>
                <tr><td><strong>8991</strong></td><td>Sarampión, ARN [PCR]</td><td>Aspirado Nasofaríngeo · Hisopado Nasofaríngeo · Orina</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="step-list">
            <li>Gestionar la derivación en el SIL.</li>
            <li>El laboratorio de origen debe registrar las muestras en la pestaña del laboratorio dentro del evento SNVS denunciado por el PFS y gestionar la derivación en la misma plataforma.</li>
            <li>Preparar y conservar las muestras según el procedimiento vigente:
              <ul>
                <li>Mantener las muestras refrigeradas entre <strong>4 y 8 °C</strong> hasta el momento de su envío, el cual debe efectuarse a la mayor brevedad posible (si supera 48 h, conservar congelado según muestra).</li>
                <li>Acondicionar las muestras estrictamente en sistema de triple envase de acuerdo a <em>IO-RL-BS-01-Embalaje para muestras biológicas</em>.</li>
              </ul>
            </li>
            <li>Enviar muestra de suero para estudios serológicos al Laboratorio del HPN lo antes posible.</li>
            <li>En caso de <strong>Reactividad IgM Positiva o Indeterminada</strong>: derivar inmediatamente la muestra de suero junto con las muestras de orina e HNF/ANF al Laboratorio Nacional de Referencia (INEI-ANLIS Malbrán) para confirmación serológica y procesamiento por RT-PCR.</li>
          </ul>
        </div>

        <div class="info-grid">
          <div class="info-box info-box-green">
            <h4>Formularios y Registros</h4>
            <ul class="step-list">
              <li>Ficha Epidemiológica en formato papel.</li>
              <li>Solicitud médica de análisis de laboratorio firmada y sellada.</li>
              <li>Notificación Nominal en SNVS.</li>
              <li>Registros analíticos y de derivación en SIL.</li>
              <li>Registro y derivación de muestras en SNVS.</li>
            </ul>
          </div>
          <div class="info-box info-box-orange">
            <h4>Matriz de Responsabilidades (IO-RL-EFE)</h4>
            <p style="margin:0 0 0.45rem;font-size:0.81rem;line-height:1.45;">
              <strong>Siglas:</strong> <strong>AD:</strong> Personal administrativo de laboratorio · <strong>TL:</strong> Técnico/a de laboratorio · <strong>BQ:</strong> Bioquímico/a · <strong>RTL:</strong> Referente Temático de Laboratorio · <strong>STM:</strong> Servicio de Transporte de Muestras · <strong>PFS:</strong> Profesional de Salud<br/>
              <strong>Roles:</strong> <strong>R:</strong> Responsable · <strong>A:</strong> Quién rinde cuentas · <strong>C:</strong> Consultado · <strong>I:</strong> Informado
            </p>
            <div class="table-wrap" style="margin:0;">
              <table>
                <thead>
                  <tr><th>Actividad</th><th>AD</th><th>TL</th><th>BQ</th><th>RTL</th><th>STM</th><th>PFS</th></tr>
                </thead>
                <tbody>
                  <tr><td>Notificación de evento en SISA</td><td>-</td><td>-</td><td>I</td><td>I</td><td>-</td><td><strong>R</strong></td></tr>
                  <tr><td>Toma de muestras</td><td>-</td><td>R</td><td>R/A</td><td>I</td><td>-</td><td>-</td></tr>
                  <tr><td>Recepción en SIL</td><td>R</td><td>R</td><td>R/A</td><td>-</td><td>-</td><td>-</td></tr>
                  <tr><td>Acondicionamiento y embalaje para derivar</td><td>I</td><td>R</td><td>R/A</td><td>-</td><td>-</td><td>-</td></tr>
                  <tr><td>Gestión de Derivación en SIL y Registro en SNVS</td><td>I</td><td>I</td><td>R</td><td>C/I</td><td>-</td><td>I</td></tr>
                  <tr><td>Transporte de muestras</td><td>I</td><td>I</td><td>A</td><td>I</td><td><strong>R</strong></td><td>I</td></tr>
                  <tr><td>Procesamiento de muestras</td><td>I</td><td>R</td><td>R/A</td><td>R/C</td><td>-</td><td>I</td></tr>
                  <tr><td>Registro de Resultados en SIL y SNVS</td><td>I</td><td>I</td><td>R</td><td>R/A</td><td>-</td><td>-</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="download-card">
          <div>
            <strong>Documento oficial completo — Red de Laboratorios</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);">Instructivo Operativo Laboratorio - Enfermedades Exantemáticas v01 [2026] (IO-RL-EFE)</div>
          </div>
          <a class="btn btn-primary" href="assets/IO-RL-EFE-v01-2026.pdf" download="Intructivo Operativo Laboratorio-Enfermedades Exantematicas v01 [2026].pdf" style="text-decoration:none;">Descargar PDF completo ↓</a>
        </div>
      `;
    } else if (tab === "embalaje") {
      container.innerHTML = `
        <div class="info-box info-box-navy" style="margin-bottom:1rem;">
          <h4>Desarrollo — Embalaje para Muestras Biológicas (Sistema de Triple Envase)</h4>
          <ul class="step-list">
            <li><strong>Fundamento Técnico:</strong> El principio del sistema de triple envase se basa en la superposición de tres capas independientes de contención y protección mecánica para contener la totalidad del fluido ante una rotura eventual del recipiente primario, protegiendo al personal de transporte y salvaguardando la calidad analítica.</li>
            <li><strong>Materiales e Insumos Requeridos:</strong>
              <ul>
                <li>Recipiente primario hermético, a prueba de fugas y debidamente rotulado (tubos de muestra).</li>
                <li>Material absorbente suficiente (papel o paños absorbentes) capaz de absorber la totalidad del volumen líquido de los recipientes primarios.</li>
                <li>Gradillas separadoras u organizadores para mantener múltiples tubos ordenados e independientes.</li>
                <li>Recipiente secundario rígido con tapa de rosca o cierre hermético a prueba de filtraciones (<strong>está expresamente prohibido utilizar recipientes de vidrio</strong>).</li>
                <li>Aislante térmico (caja de poliestireno expandido/telgopor) y refrigerantes acumuladores congelados (bloques fríos), en caso de requerir transporte refrigerado.</li>
                <li>Recipiente terciario (caja exterior rígida de cartón corrugado o telgopor; caja especificada P620 para envíos aéreos).</li>
                <li>Material amortiguador (espuma plástica o plástico de burbujas) y cinta adhesiva reforzada para sellado.</li>
                <li>Bolsas plásticas impermeables con cierre hermético para resguardar la documentación.</li>
                <li>Etiquetas oficiales de Sustancia Infecciosa Categoría B (UN3373).</li>
                <li>Equipos de Protección Personal (EPP: guantes impermeables) y desinfectante de superficies.</li>
              </ul>
            </li>
            <li><strong>Acondicionamiento del recipiente primario:</strong> Colocarse guantes antes de manipular; verificar cierre hermético y rótulo con identificación (etiqueta térmica con código de barras); desinfectar superficie externa del recipiente primario; retirar guantes, descartarlos en bolsa de material patológico y lavarse las manos.</li>
            <li><strong>Acondicionamiento del recipiente secundario:</strong> Abrir recipiente secundario rígido de tamaño adecuado; colocar suficiente material absorbente para retener todo el líquido en caso de ruptura; envolver el recipiente primario con material absorbente y amortiguador; si van varios primarios, envolver cada uno independientemente o separarlos en gradillas; introducirlos en el secundario rígido; cerrar firmemente la tapa de rosca o mecanismo hermético.</li>
            <li><strong>Acondicionamiento de recipiente terciario:</strong> Para envíos refrigerados, colocar el secundario dentro de la caja de poliestireno expandido rodeado de bloques fríos congelados; introducir la caja de poliestireno ajustada dentro del recipiente terciario (caja exterior rígida); a temperatura ambiente, colocar el secundario protegido con amortiguador directo en la caja exterior rígida.</li>
            <li><strong>Documentación del envío:</strong> Colocar planillas de remisión y fichas epidemiológicas en sobre o bolsa plástica impermeable con cierre hermético; ubicarla dentro del recipiente terciario pero <strong>por fuera</strong> de la caja de poliestireno expandido para evitar que la humedad deteriore los datos.</li>
            <li><strong>Sellado y etiquetado exterior:</strong> Cerrar y sellar la parte superior con cinta adhesiva; escribir claramente nombres, dirección precisa y teléfonos de remitente y consignatario (laboratorio receptor); pegar etiqueta de Sustancia Infecciosa y denominación oficial con número <strong>UN3373</strong> (ver Anexo 3).</li>
            <li><strong>Incumplimiento por embalaje inapropiado:</strong> Rechazo y no procesamiento por el LNR; riesgo de bioseguridad por derrames o roturas; demoras operativas graves en el diagnóstico oportuno.</li>
          </ul>
        </div>

        <div class="info-grid">
          <div class="info-box info-box-green">
            <h4>Formularios y Registros (IO-RL-BS-01)</h4>
            <ul class="step-list">
              <li><strong>Planillas para remisión de muestras biológicas:</strong> Registro oficial con datos del paciente, establecimiento remitente y solicitudes analíticas (en Red de Laboratorios se usa la planilla de derivación generada por <strong>SIL2</strong>).</li>
              <li><strong>Ficha Epidemiológica</strong> correspondiente al evento en vigilancia.</li>
              <li><strong>Remito u Orden de Pedido:</strong> Documento formal de solicitud analítica enviado con el lote.</li>
              <li><strong>DJTA:</strong> Registro obligatorio de transporte aéreo para sustancias biológicas potencialmente infecciosas.</li>
            </ul>
          </div>
          <div class="info-box info-box-orange">
            <h4>Matriz de Responsabilidades (IO-RL-BS-01)</h4>
            <p style="margin:0 0 0.45rem;font-size:0.81rem;line-height:1.45;">
              <strong>Siglas:</strong> <strong>AD:</strong> Personal administrativo de laboratorio · <strong>TL:</strong> Técnico/a de laboratorio · <strong>BQ:</strong> Bioquímico/a · <strong>RTL:</strong> Referente Temático de Laboratorio · <strong>STM:</strong> Servicio de Transporte de Muestras · <strong>PFS:</strong> Profesional de Salud<br/>
              <strong>Roles:</strong> <strong>R:</strong> Responsable de ejecución · <strong>A:</strong> Quién rinde cuentas · <strong>C:</strong> Consultado · <strong>I:</strong> Informado
            </p>
            <div class="table-wrap" style="margin:0;">
              <table>
                <thead>
                  <tr><th>Actividad</th><th>TL Lab. Der.</th><th>BQ Lab. Der.</th><th>Servicio de Transporte</th><th>Laboratorio Receptor</th></tr>
                </thead>
                <tbody>
                  <tr><td>Planificación y notificación logística previa</td><td>R</td><td>A</td><td>C</td><td>I</td></tr>
                  <tr><td>Acondicionamiento, desinfección y armado del embalaje</td><td>R</td><td>A</td><td>I</td><td>I</td></tr>
                  <tr><td>Control de muestras con planilla de remisión</td><td>A</td><td>R</td><td>I</td><td>I</td></tr>
                  <tr><td>Custodia y traslado físico del paquete</td><td>I</td><td>I</td><td><strong>R</strong></td><td>I</td></tr>
                  <tr><td>Recepción, control de conformidad y procesamiento</td><td>I</td><td>I</td><td>I</td><td><strong>R</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <h4 style="color:var(--navy);margin:1.25rem 0 0.5rem;text-transform:uppercase;">Anexos gráficos de embalaje (SISTEG y UN 3373)</h4>
        <div class="annex-grid">
          <div class="annex-card">
            <h5>Anexo 1: Esquema de Embalaje con caja SISTEG comercial</h5>
            <img src="assets/Anexo-1.png" alt="Anexo 1: Esquema de Embalaje con caja SISTEG comercial" />
          </div>
          <div class="annex-card">
            <h5>Anexo 2: Esquema de Embalaje con caja SISTEG artesanal</h5>
            <img src="assets/Anexo-2.png" alt="Anexo 2: Esquema de Embalaje con caja SISTEG artesanal" />
          </div>
          <div class="annex-card">
            <h5>Anexo 3: Etiqueta de Sustancia Infecciosa UN 3373</h5>
            <img src="assets/Anexo-3.png" alt="Anexo 3: Etiqueta de Sustancia Infecciosa UN 3373" />
          </div>
        </div>

        <div class="download-card">
          <div>
            <strong>Documento oficial completo — Embalaje Triple Envase</strong>
            <div style="font-size:0.86rem;color:var(--text-muted);">IO-RL-BS-01 - Embalaje para muestras biológicas v01 [2026]</div>
          </div>
          <a class="btn btn-primary" href="assets/IO-RL-BS-01-Embalaje-v01-2026.pdf" download="IO-RL-BS-01-Embalaje para muestras biológicas v01 [2026].pdf" style="text-decoration:none;">Descargar PDF completo ↓</a>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="dashed-callout">
          <span class="callout-alert-badge">0</span>
          <div>
            <strong>Día "cero" y toma simultánea de muestras:</strong> El día de aparición del exantema se define como <strong>día cero</strong>. En el primer contacto dentro de ventana se deben <strong>tomar las 3 muestras juntas</strong>: <strong>Suero hasta 30 días</strong>, <strong>HNF y ANF hasta 7 días</strong>, y <strong>Orina hasta 14 días</strong> desde el inicio del exantema (con hisopo de nylon, dacrón o poliéster en 2 ml de MTV o solución fisiológica, refrigerado y derivado dentro de las 48 h). Algunas situaciones requieren una <strong>segunda muestra de suero 14 días</strong> después de la primera.
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tipo de muestra</th>
                <th>Tiempo mínimo</th>
                <th>Tiempo máximo</th>
                <th>Obtención y transporte</th>
                <th>Finalidad</th>
              </tr>
            </thead>
            <tbody>
              ${D.samplesTable.map(s => `
                <tr>
                  <td><strong>${s.type}</strong></td>
                  <td>${s.minTime}</td>
                  <td>${s.maxTime}</td>
                  <td><ul style="margin:0;padding-left:1rem;">${s.collection.map(c => `<li>${c}</li>`).join("")}</ul></td>
                  <td>${s.purpose}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function renderAislamientos(container) {
    container.innerHTML = `
      <div class="dashed-callout">
        <span class="callout-alert-badge">!</span>
        <div>
          <strong>Sarampión | Aislamiento de casos y exclusión de contactos (Ministerio de Salud de Neuquén):</strong> Ante un caso sospechoso, identificar a todos los contactos (incluidos convivientes), verificar estado de vacunación y evaluar completar esquema dentro de las <strong>72 horas</strong> sin esperar confirmación del caso. El seguimiento de los contactos no implica necesariamente excluirlos de sus actividades habituales.
        </div>
      </div>

      <h4 style="color:var(--navy);margin:1.1rem 0 0.4rem;">Conducta ante casos y contactos comunitarios</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Situación</th><th>Conducta</th><th>Qué hacer</th></tr>
          </thead>
          <tbody>
            <tr><td>Caso sospechoso o confirmado</td><td class="cell-red">● Aislar</td><td>Iniciar aislamiento respiratorio inmediato.</td></tr>
            <tr><td>Contacto con síntomas compatibles, aun sin exantema</td><td class="cell-red">● Aislar</td><td>Separar de otras personas y avisar al equipo de salud.</td></tr>
            <tr><td>Contacto susceptible de un caso confirmado (incluido conviviente) que no recibió vacuna dentro de las 72 h de la exposición</td><td class="cell-red">● Exclusión preventiva comunitaria estricta</td><td>Exclusión obligatoria de escuela, jardín, trabajo presencial y reuniones durante <strong>21 días</strong> desde la última exposición al caso (o hasta el <strong>día 28</strong> si recibió inmunoglobulina). Registrar ámbitos y fechas de inicio y fin.</td></tr>
            <tr><td>Contacto susceptible de un caso sospechoso</td><td class="cell-amber">● Evaluar exclusión preventiva comunitaria</td><td>Si la sospecha es alta y la exposición fue estrecha, evaluar exclusión preventiva comunitaria hasta aclarar el diagnóstico. Revisar al recibir el resultado.</td></tr>
            <tr><td>Contacto susceptible vacunado después de las 72 h de la primera exposición</td><td class="cell-amber">● Evaluar exclusión preventiva comunitaria</td><td>La vacuna tardía puede no proteger frente a esta exposición. Evaluar duración del contacto y ámbitos a los que asiste.</td></tr>
            <tr><td>Lactante, gestante sin evidencia de inmunidad o persona inmunocomprometida</td><td class="cell-amber">● Evaluar sin demora</td><td>Chequear de inmediato indicación de inmunoglobulina dentro de los <strong>6 días</strong> de la exposición. Evaluar exclusión preventiva comunitaria.</td></tr>
            <tr><td>Asintomático inmunocompetente con esquema completo (2 dosis)</td><td class="cell-green">● Sin exclusión preventiva</td><td>Continuar las actividades con vigilancia de síntomas.</td></tr>
            <tr><td>Susceptible asintomático que recibió triple viral dentro de las 72 h de la primera exposición</td><td class="cell-green">● Sin exclusión</td><td>Con vigilancia de síntomas.</td></tr>
            <tr><td>Contacto de un contacto asintomático, sin exposición al caso</td><td class="cell-green">● Sin exclusión</td><td>Sin restricciones por ese vínculo.</td></tr>
          </tbody>
        </table>
      </div>

      <h4 style="color:var(--navy);margin:1.25rem 0 0.4rem;">Personal de salud expuesto y asintomático | Criterio del CDC</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Situación</th><th>Conducta</th><th>Qué hacer</th></tr>
          </thead>
          <tbody>
            <tr><td>Sin acreditación de esquema completo</td><td class="cell-red">● Excluir del trabajo</td><td>Aplicar profilaxis postexposición y excluir del ámbito laboral del <strong>día 5 al día 21</strong> postexposición (ver plazos en el cuadro siguiente).</td></tr>
            <tr><td>Con 1 dosis previa documentada que recibe la 2.ª dosis dentro de las 72 h de la exposición</td><td class="cell-green">● Sin exclusión</td><td>Continuar trabajando con vigilancia diaria de síntomas durante <strong>21 días</strong>. Si no recibe la 2.ª dosis dentro de las 72 h, excluir del día 5 al 21.</td></tr>
            <tr><td>Con evidencia de inmunidad</td><td class="cell-green">● Sin exclusión</td><td>Continuar trabajando con vigilancia diaria de síntomas.</td></tr>
          </tbody>
        </table>
      </div>

      <h4 style="color:var(--navy);margin:1.25rem 0 0.4rem;">Exclusión laboral del personal susceptible sin dosis previa | Exposición única</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Período</th><th>Conducta</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Día 0</strong></td><td>Primera exposición. Evaluar la profilaxis de inmediato.</td></tr>
            <tr><td><strong>Días 1 a 4</strong></td><td>Puede trabajar si permanece asintomático.</td></tr>
            <tr><td><strong>Días 5 a 21</strong></td><td>Excluir del trabajo hasta el día 21 inclusive.</td></tr>
            <tr><td><strong>Día 22</strong></td><td>Reintegro si sigue asintomático y no se indicó extender la exclusión.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="info-box info-box-sand" style="margin-top:0.85rem;">
        <h4>Notas operativas clave</h4>
        <ul>
          <li><strong>Exposiciones reiteradas:</strong> La exclusión comienza el día 5 tras la primera exposición y termina el día 21 tras la última, inclusive (evaluar extender hasta el día 28 tras la última exposición si recibió inmunoglobulina).</li>
          <li><strong>Vigilancia de síntomas:</strong> Vigilar síntomas a diario del día 5 tras la primera exposición al día 21 tras la última. Ante síntomas, suspender la actividad, aislarse de inmediato y avisar al servicio.</li>
          <li><strong>Ámbitos comunitarios vs. salud:</strong> Los ámbitos comunitarios incluyen escuelas, jardines maternales, trabajos, clubes, gimnasios, centros religiosos y reuniones. Los establecimientos de salud se rigen por criterios específicos de prevención sanitaria.</li>
          <li><strong>Si se administró inmunoglobulina:</strong> El CDC indica vigilar síntomas hasta el <strong>día 28</strong> tras la última exposición y excluir de ámbitos sanitarios (los 28 días de vigilancia no implican igual duración de exclusión en otros ámbitos).</li>
        </ul>
      </div>

      <div class="download-card">
        <div>
          <strong>Documento oficial completo — Aislamiento y Exclusión de Contactos</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">Sarampión | Aislamiento de casos y exclusión de contactos (Ministerio de Salud de Neuquén)</div>
        </div>
        <a class="btn btn-primary" href="assets/Sarampion-aislamientos.pdf" download="Sarampión aislamientos.pdf" style="text-decoration:none;">Descargar PDF completo ↓</a>
      </div>
    `;
  }

  function renderMarkersChart(container) {
    // Valores aproximados fieles al gráfico "positividad de los marcadores biológicos"
    const days = [-3, -1, 0, 1, 3, 5, 7, 14, 21, 28, 30, 60];
    const arnVals = [89, 88, 86, 84, 80, 76, 68, 28, 3, 0, 0, 0];
    const culVals = [72, 72, 70, 66, 52, 16, 1, 0, 0, 0, 0, 0];
    const igmVals = [0, 0, 1, 14, 52, 85, 96, 100, 88, 44, 24, 0];
    const iggVals = [0, 0, 0, 0, 6, 48, 78, 97, 100, 100, 99, 76];

    const W = 700, H = 260, padL = 46, padR = 24, padT = 20, padB = 36;
    const xMap = idx => padL + (idx / (days.length - 1)) * (W - padL - padR);
    const yMap = val => padT + (1 - val / 100) * (H - padT - padB);
    const poly = arr => arr.map((v, i) => `${xMap(i).toFixed(1)},${yMap(v).toFixed(1)}`).join(" ");

    const idx = Math.max(0, Math.min(days.length - 1, state.markerDay));

    container.innerHTML = `
      <div class="chart-card">
        <h4 style="margin:0 0 0.5rem;color:var(--navy);">Positividad de los marcadores biológicos de infección por sarampión</h4>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:#9AB7D3;"></span> PCR</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--coral);"></span> Cultivo viral</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--orange);"></span> IgM</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--navy);"></span> IgG</span>
        </div>
        <div id="markers-svg-wrap"></div>
        <div class="day-slider-box">
          <label for="marker-slider"><strong>Explorar día de enfermedad:</strong> Día <span id="marker-day-label" style="color:var(--coral);font-weight:800;">${days[idx]}</span></label>
          <input id="marker-slider" type="range" min="0" max="${days.length - 1}" value="${idx}" />
          <div id="marker-day-stats" style="font-size:0.84rem;"></div>
        </div>
      </div>
    `;

    function updateMarkersVisual(curIdx) {
      const dLabel = days[curIdx];
      document.getElementById("marker-day-label").textContent = dLabel;
      document.getElementById("marker-day-stats").innerHTML = `
        <strong>Clínica:</strong> ${dLabel <= 5 ? (dLabel < 0 ? "Fiebre (-3 a 5 d)" : "Fiebre y Exantema (0 a 5 d)") : "Post-exantema"} ·
        <strong>PCR:</strong> ~${arnVals[curIdx]}% · <strong>Cultivo:</strong> ~${culVals[curIdx]}% · <strong>IgM:</strong> ~${igmVals[curIdx]}% · <strong>IgG:</strong> ~${iggVals[curIdx]}%
      `;
      document.getElementById("markers-svg-wrap").innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;max-height:280px;display:block;">
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H-padB}" stroke="#9AA5AD" stroke-width="1.5"/>
          <line x1="${padL}" y1="${H-padB}" x2="${W-padR}" y2="${H-padB}" stroke="#9AA5AD" stroke-width="1.5"/>
          ${[25, 50, 75, 100].map(y => `
            <line x1="${padL}" y1="${yMap(y)}" x2="${W-padR}" y2="${yMap(y)}" stroke="#E8ECEF" stroke-dasharray="4 4"/>
            <text x="${padL-8}" y="${yMap(y)+4}" text-anchor="end" font-size="11" fill="#5A6B77">${y}%</text>
          `).join("")}
          <line x1="${xMap(2)}" y1="${padT}" x2="${xMap(2)}" y2="${H-padB}" stroke="#666" stroke-dasharray="4 4"/>
          <text x="${xMap(2)+4}" y="${padT+12}" font-size="11" font-weight="700" fill="#2B3E4C">Día 0 (Exantema)</text>
          <polyline fill="none" stroke="#9AB7D3" stroke-width="3.5" points="${poly(arnVals)}"/>
          <polyline fill="none" stroke="#E63337" stroke-width="3.5" points="${poly(culVals)}"/>
          <polyline fill="none" stroke="#F16436" stroke-width="3.5" points="${poly(igmVals)}"/>
          <polyline fill="none" stroke="#2B3E4C" stroke-width="3.5" points="${poly(iggVals)}"/>
          <line x1="${xMap(curIdx)}" y1="${padT}" x2="${xMap(curIdx)}" y2="${H-padB}" stroke="#87B867" stroke-width="2.5"/>
          <circle cx="${xMap(curIdx)}" cy="${yMap(arnVals[curIdx])}" r="5" fill="#9AB7D3" stroke="#fff" stroke-width="1.5"/>
          <circle cx="${xMap(curIdx)}" cy="${yMap(culVals[curIdx])}" r="5" fill="#E63337" stroke="#fff" stroke-width="1.5"/>
          <circle cx="${xMap(curIdx)}" cy="${yMap(igmVals[curIdx])}" r="5" fill="#F16436" stroke="#fff" stroke-width="1.5"/>
          <circle cx="${xMap(curIdx)}" cy="${yMap(iggVals[curIdx])}" r="5" fill="#2B3E4C" stroke="#fff" stroke-width="1.5"/>
          ${days.map((d, i) => `<text x="${xMap(i)}" y="${H-12}" text-anchor="middle" font-size="11" font-weight="${i===curIdx?800:500}" fill="#2B3E4C">${d}</text>`).join("")}
        </svg>
      `;
    }

    updateMarkersVisual(idx);
    document.getElementById("marker-slider").addEventListener("input", e => {
      state.markerDay = Number(e.target.value);
      updateMarkersVisual(state.markerDay);
    });
  }

  // ==================== CENTRO DE JUEGOS ====================
  function renderGames() {
    document.querySelectorAll(".game-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.game === state.gameId);
    });
    const arena = document.getElementById("game-arena");
    if (state.gameId !== "trivia") stopTriviaTimer();

    if (state.gameId === "cases") renderCaseSimulator(arena);
    if (state.gameId === "dragdrop") renderDragDrop(arena);
    if (state.gameId === "timeline") renderTimelineGame(arena);
    if (state.gameId === "trivia") renderTriviaGame(arena);
  }

  // 1. SIMULADOR CLÍNICO
  function renderCaseSimulator(arena) {
    const cases = D.games.clinicalCases;
    if (state.caseIdx >= cases.length) {
      arena.innerHTML = `
        <div style="text-align:center;padding:1.5rem 0;">
          <span class="card-badge card-badge-green">Simulador completado</span>
          <h3 style="color:var(--navy);margin:0.75rem 0;">Puntaje obtenido: ${state.caseScore} / ${cases.length * 20} pts</h3>
          <p style="color:var(--text-muted);">Completaste los ${cases.length} escenarios clínicos basados en los protocolos OPS/OMS.</p>
          <button type="button" class="btn btn-primary" id="restart-cases">Volver a intentar los casos</button>
        </div>
      `;
      document.getElementById("restart-cases").addEventListener("click", () => {
        state.caseIdx = 0; state.caseScore = 0; state.caseAnswered = false;
        renderCaseSimulator(arena);
      });
      return;
    }

    const c = cases[state.caseIdx];
    arena.innerHTML = `
      <div class="game-topbar">
        <div>
          <span class="card-badge card-badge-coral">Escenario ${state.caseIdx + 1} de ${cases.length}</span>
          <h3 style="margin:0.35rem 0 0;color:var(--navy);">${c.title}</h3>
        </div>
        <span class="score-pill">Simulador: ${state.caseScore} pts</span>
      </div>
      <div class="dashed-callout" style="margin-bottom:1rem;">
        <span class="callout-alert-badge">!</span>
        <div>${c.vignette}</div>
      </div>
      <p style="font-weight:700;color:var(--navy);">${c.question}</p>
      <div class="option-list" id="case-options">
        ${c.options.map((opt, idx) => `<button type="button" class="option-btn" data-opt="${idx}">${opt}</button>`).join("")}
      </div>
      <div id="case-feedback"></div>
    `;

    arena.querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.caseAnswered) return;
        state.caseAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const ok = chosen === c.correct;
        arena.querySelectorAll("[data-opt]").forEach((b, i) => {
          b.disabled = true;
          if (i === c.correct) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });
        if (ok) {
          state.caseScore += c.points;
          addScore(c.points);
        }
        document.getElementById("case-feedback").innerHTML = `
          <div class="feedback-banner ${ok ? "feedback-ok" : "feedback-err"}">
            <strong>${ok ? `¡Correcto! (+${c.points} pts)` : "Respuesta incorrecta"}</strong><br/>
            ${c.rationale}
          </div>
          <button type="button" class="btn btn-primary" style="margin-top:0.9rem;" id="next-case-btn">
            ${state.caseIdx + 1 < cases.length ? "Siguiente caso →" : "Ver resultado final →"}
          </button>
        `;
        document.getElementById("next-case-btn").addEventListener("click", () => {
          state.caseIdx++;
          state.caseAnswered = false;
          renderCaseSimulator(arena);
        });
      });
    });
  }

  // 2. ARRASTRAR Y SOLTAR
  function renderDragDrop(arena) {
    const ch = D.games.dragChallenges[state.dragChallenge];
    const unplaced = ch.items.filter(it => !state.dragPlacements[it.id]);

    arena.innerHTML = `
      <div class="game-topbar">
        <div>
          <h3 style="margin:0;color:var(--navy);">${ch.title}</h3>
          <p style="margin:0.2rem 0 0;font-size:0.87rem;color:var(--text-muted);">${ch.instruction}</p>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="subtab-btn ${state.dragChallenge === "differential" ? "active" : ""}" data-dch="differential">A: Diferencial</button>
          <button type="button" class="subtab-btn ${state.dragChallenge === "samples" ? "active" : ""}" data-dch="samples">B: Muestras</button>
          <button type="button" class="subtab-btn ${state.dragChallenge === "snvsControl" ? "active" : ""}" data-dch="snvsControl">C: SNVS y Control</button>
        </div>
      </div>

      <div class="dnd-pool" id="dnd-pool">
        ${unplaced.length ? unplaced.map(it => `
          <div class="dnd-card ${state.selectedCardId === it.id ? "selected" : ""}" draggable="true" data-card="${it.id}">${it.text}</div>
        `).join("") : '<span style="color:var(--text-muted);font-size:0.88rem;">Todas las tarjetas fueron ubicadas. Presioná "Verificar respuestas".</span>'}
      </div>

      <div class="dnd-zones">
        ${ch.zones.map(z => {
          const placed = ch.items.filter(it => state.dragPlacements[it.id] === z.id);
          return `
            <div class="dnd-zone" data-zone="${z.id}">
              <div class="dnd-zone-title">${z.label}</div>
              ${placed.map(it => {
                let st = "";
                if (state.dragChecked) st = it.target === z.id ? "status-ok" : "status-err";
                return `<div class="dnd-card ${st}" draggable="true" data-card="${it.id}">${it.text}</div>`;
              }).join("")}
            </div>
          `;
        }).join("")}
      </div>

      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:1.15rem;">
        <button type="button" class="btn btn-secondary" id="dnd-check">Verificar respuestas</button>
        <button type="button" class="btn btn-outline" id="dnd-reset">Reiniciar tablero</button>
      </div>
      <div id="dnd-feedback"></div>
    `;

    arena.querySelectorAll("[data-dch]").forEach(b => {
      b.addEventListener("click", () => {
        state.dragChallenge = b.dataset.dch;
        state.dragPlacements = {};
        state.dragChecked = false;
        state.selectedCardId = null;
        renderDragDrop(arena);
      });
    });

    arena.querySelectorAll("[data-card]").forEach(card => {
      card.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", card.dataset.card);
      });
      card.addEventListener("click", e => {
        e.stopPropagation();
        state.selectedCardId = state.selectedCardId === card.dataset.card ? null : card.dataset.card;
        renderDragDrop(arena);
      });
    });

    arena.querySelectorAll("[data-zone]").forEach(zone => {
      zone.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("drag-over"); });
      zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));
      zone.addEventListener("drop", e => {
        e.preventDefault();
        zone.classList.remove("drag-over");
        const cid = e.dataTransfer.getData("text/plain");
        if (cid) {
          state.dragPlacements[cid] = zone.dataset.zone;
          state.dragChecked = false;
          renderDragDrop(arena);
        }
      });
      zone.addEventListener("click", () => {
        if (state.selectedCardId) {
          state.dragPlacements[state.selectedCardId] = zone.dataset.zone;
          state.selectedCardId = null;
          state.dragChecked = false;
          renderDragDrop(arena);
        }
      });
    });

    document.getElementById("dnd-pool").addEventListener("click", () => {
      if (state.selectedCardId && state.dragPlacements[state.selectedCardId]) {
        delete state.dragPlacements[state.selectedCardId];
        state.selectedCardId = null;
        state.dragChecked = false;
        renderDragDrop(arena);
      }
    });

    document.getElementById("dnd-check").addEventListener("click", () => {
      state.dragChecked = true;
      let okCount = 0;
      ch.items.forEach(it => { if (state.dragPlacements[it.id] === it.target) okCount++; });
      const pts = okCount * 5;
      if (okCount === ch.items.length) addScore(25);
      renderDragDrop(arena);
      document.getElementById("dnd-feedback").innerHTML = `
        <div class="feedback-banner ${okCount === ch.items.length ? "feedback-ok" : "feedback-err"}">
          <strong>Resultado: ${okCount} de ${ch.items.length} tarjetas ubicadas correctamente.</strong>
          ${okCount === ch.items.length ? " ¡Excelente clasificación! (+25 pts de bonificación)" : ` Revisá las tarjetas en rojo (${pts} pts parciales de referencia) y corregilas.`}
        </div>
      `;
    });

    document.getElementById("dnd-reset").addEventListener("click", () => {
      state.dragPlacements = {};
      state.dragChecked = false;
      state.selectedCardId = null;
      renderDragDrop(arena);
    });
  }

  // 3. DESAFÍO PRÁCTICO DE LÍNEA DE TIEMPO
  function renderTimelineGame(arena) {
    const challenges = [
      {
        title: "Desafío 1: Período de transmisibilidad (Caso Regina)",
        prompt: "Regina inicia su exantema maculopapular el día 1 de mayo (Día 0 = día 15 en la regla). Seleccioná en la grilla los días que corresponden a su período de transmisibilidad (4 días antes y 4 días después).",
        day0: 15,
        expected: [11, 12, 13, 14, 15, 16, 17, 18, 19],
        hint: "El sarampión se transmite 4 días antes (días 11–14, equivalente al 27–30 de abril) y hasta 4 días después del inicio del exantema (días 16–19, equivalente al 2–5 de mayo)."
      },
      {
        title: "Desafío 2: Ventana de exposición/incubación (Caso índice)",
        prompt: "Un paciente presenta el inicio del exantema el día 25 (Día 0 = 25). Marcá el intervalo completo en el que pudo haberse contagiado (7 a 21 días antes del exantema).",
        day0: 25,
        expected: Array.from({ length: 15 }, (_, i) => 4 + i),
        hint: "Para sarampión, el período de exposición/incubación abarca desde 21 días antes (día 4) hasta 7 días antes (día 18) del inicio del exantema."
      },
      {
        title: "Desafío 3: Plazo máximo de toma de muestra de Orina",
        prompt: "Con inicio del exantema en el día 10 (Día 0 = 10), marcá los días válidos desde el inicio del exantema para recolectar una muestra de ORINA (hasta 14 días después).",
        day0: 10,
        expected: Array.from({ length: 15 }, (_, i) => 10 + i),
        hint: "La muestra de orina se toma desde el primer día del exantema (día 10) hasta 14 días después (día 24); recordá tomar las 3 muestras juntas al primer contacto dentro de ventana."
      }
    ];

    const ch = challenges[state.timelineQIdx % challenges.length];
    const days = Array.from({ length: 30 }, (_, i) => i + 1);
    arena.innerHTML = `
      <div class="game-topbar">
        <div>
          <h3 style="margin:0;color:var(--navy);">Desafío Práctico de Línea de Tiempo</h3>
          <p style="margin:0.2rem 0 0;font-size:0.86rem;color:var(--text-muted);">Marcá los días exactos según las ventanas epidemiológicas. (Para calcular fechas reales de calendario, usá la Línea de Tiempo en Herramientas).</p>
        </div>
        <span class="score-pill">Línea de tiempo: ${state.timelineScore} pts</span>
      </div>
      <span class="card-badge card-badge-orange">${ch.title}</span>
      <p style="font-weight:700;color:var(--navy);margin:0.65rem 0;">${ch.prompt}</p>
      <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">Tocá los días en la grilla para seleccionarlos/deseleccionarlos. El recuadro rojo marca el Día 0.</p>
      <div class="timeline-cells">
        ${days.map(d => {
          const isD0 = d === ch.day0;
          const picked = state.timelinePicked.includes(d);
          return `<button type="button" class="t-cell ${isD0 ? "day0" : ""} ${picked ? "picked" : ""}" data-tday="${d}">${d}</button>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.9rem;">
        <button type="button" class="btn btn-secondary" id="tl-check">Verificar selección</button>
        <button type="button" class="btn btn-outline" id="tl-next">Siguiente desafío →</button>
      </div>
      <div id="tl-feedback"></div>
    `;

    arena.querySelectorAll("[data-tday]").forEach(c => {
      c.addEventListener("click", () => {
        if (state.timelineChecked) return;
        const d = Number(c.dataset.tday);
        if (state.timelinePicked.includes(d)) state.timelinePicked = state.timelinePicked.filter(x => x !== d);
        else state.timelinePicked.push(d);
        renderTimelineGame(arena);
      });
    });
    document.getElementById("tl-check").addEventListener("click", () => {
      state.timelineChecked = true;
      const a = [...state.timelinePicked].sort((x, y) => x - y);
      const b = [...ch.expected].sort((x, y) => x - y);
      const ok = a.length === b.length && a.every((v, i) => v === b[i]);
      if (ok) {
        state.timelineScore += 25;
        addScore(25);
      }
      document.getElementById("tl-feedback").innerHTML = `
        <div class="feedback-banner ${ok ? "feedback-ok" : "feedback-err"}">
          <strong>${ok ? "¡Exacto! (+25 pts)" : `Selección incompleta o incorrecta. Días esperados: ${b.join(", ")}.`}</strong><br/>
          ${ch.hint}
        </div>
      `;
    });
    document.getElementById("tl-next").addEventListener("click", () => {
      state.timelineQIdx = (state.timelineQIdx + 1) % challenges.length;
      state.timelinePicked = [];
      state.timelineChecked = false;
      renderTimelineGame(arena);
    });
  }

  // 4. TRIVIA CRONOMETRADA
  function renderTriviaGame(arena) {
    if (!state.triviaRunning) {
      arena.innerHTML = `
        <div style="text-align:center;padding:1.5rem 0;">
          <span class="card-badge">${D.games.trivia.length} preguntas oficiales OPS/OMS y SNVS 2.0 · 25 seg. por pregunta</span>
          <h3 style="color:var(--navy);margin:0.75rem 0;">Desafío Rápido de Vigilancia, Laboratorio y Respuesta</h3>
          <p style="color:var(--text-muted);max-width:600px;margin:0 auto 1.25rem;">Respondé antes de que se agote el reloj. Cada acierto consecutivo suma bonificación por racha.</p>
          <button type="button" class="btn btn-orange" id="start-trivia">Iniciar Trivia Cronometrada</button>
        </div>
      `;
      document.getElementById("start-trivia").addEventListener("click", () => {
        state.triviaQuestions = [...D.games.trivia].sort(() => Math.random() - 0.5).slice(0, 10);
        state.triviaIdx = 0;
        state.triviaScore = 0;
        state.triviaStreak = 0;
        state.triviaRunning = true;
        state.triviaAnswered = false;
        startTriviaQuestion(arena);
      });
      return;
    }

    if (state.triviaIdx >= state.triviaQuestions.length) {
      stopTriviaTimer();
      state.triviaRunning = false;
      arena.innerHTML = `
        <div style="text-align:center;padding:1.5rem 0;">
          <span class="card-badge card-badge-green">Trivia finalizada</span>
          <h3 style="color:var(--navy);margin:0.75rem 0;">Puntaje final de la ronda: ${state.triviaScore} pts</h3>
          <p style="color:var(--text-muted);">Completaste 10 preguntas aleatorias del banco técnico OPS/OMS.</p>
          <button type="button" class="btn btn-primary" id="replay-trivia">Jugar otra ronda de 10 preguntas</button>
        </div>
      `;
      document.getElementById("replay-trivia").addEventListener("click", () => renderTriviaGame(arena));
      return;
    }

    const q = state.triviaQuestions[state.triviaIdx];
    const pct = Math.max(0, (state.triviaTimer / 25) * 100);
    arena.innerHTML = `
      <div class="game-topbar">
        <div>
          <span class="card-badge">Pregunta ${state.triviaIdx + 1} de ${state.triviaQuestions.length}</span>
          <span class="card-badge card-badge-green" style="margin-left:0.4rem;">Racha: ${state.triviaStreak}</span>
        </div>
        <div style="display:flex;gap:0.6rem;align-items:center;">
          <span class="score-pill" id="trivia-clock">⏱ ${state.triviaTimer}s</span>
          <span class="score-pill">Trivia: ${state.triviaScore} pts</span>
        </div>
      </div>
      <div class="timer-track"><div class="timer-fill" id="timer-fill" style="width:${pct}%;background:${state.triviaTimer <= 7 ? "var(--coral)" : "var(--green)"};"></div></div>
      <h3 style="color:var(--navy);margin-top:0;">${q.q}</h3>
      <div class="option-list">
        ${q.options.map((o, i) => `<button type="button" class="option-btn" data-topt="${i}">${o}</button>`).join("")}
      </div>
      <div id="trivia-feedback"></div>
    `;

    arena.querySelectorAll("[data-topt]").forEach(btn => {
      btn.addEventListener("click", () => handleTriviaAnswer(arena, Number(btn.dataset.topt)));
    });
  }

  function startTriviaQuestion(arena) {
    stopTriviaTimer();
    state.triviaTimer = 25;
    state.triviaAnswered = false;
    renderTriviaGame(arena);
    state.triviaInterval = setInterval(() => {
      if (state.triviaAnswered) return;
      state.triviaTimer--;
      const clock = document.getElementById("trivia-clock");
      const fill = document.getElementById("timer-fill");
      if (clock) clock.textContent = `⏱ ${state.triviaTimer}s`;
      if (fill) {
        fill.style.width = `${Math.max(0, (state.triviaTimer / 25) * 100)}%`;
        if (state.triviaTimer <= 7) fill.style.background = "var(--coral)";
      }
      if (state.triviaTimer <= 0) {
        handleTriviaAnswer(arena, -1);
      }
    }, 1000);
  }

  function handleTriviaAnswer(arena, chosen) {
    if (state.triviaAnswered) return;
    state.triviaAnswered = true;
    stopTriviaTimer();
    const q = state.triviaQuestions[state.triviaIdx];
    const ok = chosen === q.correct;

    arena.querySelectorAll("[data-topt]").forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add("correct");
      else if (i === chosen) b.classList.add("wrong");
    });

    let earned = 0;
    if (ok) {
      state.triviaStreak++;
      earned = 10 + Math.min(10, (state.triviaStreak - 1) * 2);
      state.triviaScore += earned;
      addScore(earned);
    } else {
      state.triviaStreak = 0;
    }

    document.getElementById("trivia-feedback").innerHTML = `
      <div class="feedback-banner ${ok ? "feedback-ok" : "feedback-err"}">
        <strong>${ok ? `¡Correcto! (+${earned} pts)` : (chosen === -1 ? "¡Tiempo agotado!" : "Incorrecto")}</strong><br/>
        ${q.exp}
      </div>
      <button type="button" class="btn btn-primary" style="margin-top:0.9rem;" id="next-trivia-btn">
        ${state.triviaIdx + 1 < state.triviaQuestions.length ? "Siguiente pregunta →" : "Ver puntaje final →"}
      </button>
    `;
    document.getElementById("next-trivia-btn").addEventListener("click", () => {
      state.triviaIdx++;
      if (state.triviaIdx < state.triviaQuestions.length) startTriviaQuestion(arena);
      else renderTriviaGame(arena);
    });
  }

  // ==================== HERRAMIENTAS Y GLOSARIO ====================
  function renderTools() {
    document.querySelectorAll(".tool-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.tool === state.toolId);
    });
    const stage = document.getElementById("tools-stage");
    if (state.toolId === "timeline_tool") renderDiscoTool(stage);
    if (state.toolId === "glossary") renderGlossary(stage);
    if (state.toolId === "lab_glossary") renderLabGlossary(stage);
  }

  function renderDiscoTool(stage) {
    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const monthShort = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    const daysInMonth = (y, m) => new Date(y, m, 0).getDate();
    const addDays = (y, m, d, offset) => new Date(y, m - 1, d + offset);
    const fmtDate = dt => `${dt.getDate()} ${monthShort[dt.getMonth()]}`;

    const maxD = daysInMonth(state.explorerYear, state.explorerMonth);
    if (state.explorerDay0 > maxD) state.explorerDay0 = maxD;

    stage.innerHTML = `
      <div class="game-topbar">
        <div>
          <h3 style="margin:0;color:var(--navy);">Línea de Tiempo</h3>
          <p style="margin:0.2rem 0 0;font-size:0.86rem;color:var(--text-muted);">Seleccioná el mes, el año y deslizá hasta el día del inicio del exantema (Día 0) para calcular los períodos en calendario real.</p>
        </div>
      </div>
      <div class="day-slider-box" style="margin-top:0;">
        <div style="display:flex;gap:0.65rem;align-items:center;flex-wrap:wrap;">
          <label for="d0-month"><strong>Mes:</strong></label>
          <select id="d0-month" style="padding:0.38rem 0.6rem;border-radius:7px;border:1px solid var(--border);font-family:inherit;font-weight:600;">
            ${monthNames.map((n, i) => `<option value="${i + 1}" ${state.explorerMonth === i + 1 ? "selected" : ""}>${n}</option>`).join("")}
          </select>
          <label for="d0-year"><strong>Año:</strong></label>
          <select id="d0-year" style="padding:0.38rem 0.6rem;border-radius:7px;border:1px solid var(--border);font-family:inherit;font-weight:600;">
            ${[2024, 2025, 2026, 2027, 2028].map(y => `<option value="${y}" ${state.explorerYear === y ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;gap:0.75rem;align-items:center;flex:1;min-width:240px;">
          <label for="d0-slider"><strong>Día 0 (Exantema):</strong> <span id="d0-label" style="color:var(--coral);font-weight:800;">${state.explorerDay0} ${monthShort[state.explorerMonth - 1]}</span></label>
          <input id="d0-slider" type="range" min="1" max="${maxD}" value="${state.explorerDay0}" style="flex:1;" />
        </div>
      </div>
      <div id="disco-output"></div>
    `;

    function updateDisco() {
      const y = state.explorerYear;
      const m = state.explorerMonth;
      const d0 = state.explorerDay0;
      const dt0 = addDays(y, m, d0, 0);
      document.getElementById("d0-label").textContent = `${fmtDate(dt0)} ${y}`;

      const expStart = addDays(y, m, d0, -21), expEnd = addDays(y, m, d0, -7);
      const trStart = addDays(y, m, d0, -4), trEnd = addDays(y, m, d0, 4);
      const secStart = addDays(y, m, d0, 3), secEnd = addDays(y, m, d0, 25);
      const swEnd = addDays(y, m, d0, 7), urEnd = addDays(y, m, d0, 14), srEnd = addDays(y, m, d0, 30);

      const cells = [];
      for (let off = -21; off <= 30; off++) {
        const cdt = addDays(y, m, d0, off);
        let cls = "";
        if (off === 0) cls = "day0";
        else if (off >= -4 && off <= 4) cls = "trans";
        else if (off >= -21 && off <= -7) cls = "exp";
        else if (off > 4 && off <= 25) cls = "sec";
        const showM = cdt.getDate() === 1 || off === -21 || off === 0;
        cells.push(`<div class="t-cell ${cls}" title="${fmtDate(cdt)} ${cdt.getFullYear()}">${cdt.getDate()}${showM ? `<div style="font-size:0.62rem;opacity:0.85;">${monthShort[cdt.getMonth()]}</div>` : ""}</div>`);
      }

      document.getElementById("disco-output").innerHTML = `
        <div class="info-grid" style="margin-top:1rem;">
          <div class="info-box info-box-navy"><h4>Exposición / Incubación</h4><p style="margin:0;font-size:0.88rem;">Del <strong>${fmtDate(expStart)}</strong> al <strong>${fmtDate(expEnd)}</strong> (7 a 21 días antes del exantema)</p></div>
          <div class="info-box info-box-sand"><h4>Transmisibilidad</h4><p style="margin:0;font-size:0.88rem;">Del <strong>${fmtDate(trStart)}</strong> al <strong>${fmtDate(trEnd)}</strong> (4 días antes y 4 días después)</p></div>
          <div class="info-box info-box-green"><h4>Aparición casos secundarios</h4><p style="margin:0;font-size:0.88rem;">Del <strong>${fmtDate(secStart)}</strong> al <strong>${fmtDate(secEnd)}</strong> (seguimiento contactos hasta <strong>${fmtDate(srEnd)}</strong>)</p></div>
          <div class="info-box info-box-highlight"><h4>Ventana de Muestras</h4><p style="margin:0;font-size:0.88rem;line-height:1.5;"><strong>Suero:</strong> ${fmtDate(dt0)}–${fmtDate(srEnd)} (hasta 30 días) · <strong>HNF y ANF:</strong> ${fmtDate(dt0)}–${fmtDate(swEnd)} (hasta 7 días) · <strong>Orina:</strong> ${fmtDate(dt0)}–${fmtDate(urEnd)} (hasta 14 días)<br/><em>Tomar las 3 muestras juntas al primer contacto dentro de ventana.</em></p></div>
        </div>
        <div class="timeline-cells">${cells.join("")}</div>
      `;
    }

    updateDisco();
    document.getElementById("d0-month").addEventListener("change", e => {
      state.explorerMonth = Number(e.target.value);
      renderDiscoTool(stage);
    });
    document.getElementById("d0-year").addEventListener("change", e => {
      state.explorerYear = Number(e.target.value);
      renderDiscoTool(stage);
    });
    document.getElementById("d0-slider").addEventListener("input", e => {
      state.explorerDay0 = Number(e.target.value);
      updateDisco();
    });
  }

  function renderGlossary(stage) {
    stage.innerHTML = `
      <h3 style="margin-top:0;color:var(--navy);">Glosario Técnico Oficial OPS (${D.glossary.length} términos)</h3>
      <input type="search" class="search-input" id="glossary-search" placeholder="Buscar término o palabra clave (ej. avidez, bloqueo, RT-qPCR)..." value="${state.glossaryQuery.replace(/"/g, "&quot;")}" />
      <div class="glossary-grid" id="glossary-grid"></div>
    `;
    function updateGlossaryList() {
      const q = state.glossaryQuery.trim().toLowerCase();
      const list = D.glossary.filter(g => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
      document.getElementById("glossary-grid").innerHTML = list.map(g => `
        <article class="glossary-item">
          <h4>${g.term}</h4>
          <p>${g.def}</p>
        </article>
      `).join("");
    }
    updateGlossaryList();
    const inp = document.getElementById("glossary-search");
    inp.addEventListener("input", () => {
      state.glossaryQuery = inp.value;
      updateGlossaryList();
    });
  }

  function renderLabGlossary(stage) {
    stage.innerHTML = `
      <div class="game-topbar">
        <div>
          <h3 style="margin:0;color:var(--navy);">Glosario de Laboratorio — Definiciones y Siglas (IO-RL-EFE, Punto 3)</h3>
          <p style="margin:0.2rem 0 0;font-size:0.86rem;color:var(--text-muted);">Siglas oficiales de la Red de Laboratorios de Neuquén (${D.labGlossary.length} términos).</p>
        </div>
        <button type="button" class="btn btn-outline" id="back-to-redlab">← Volver a Laboratorio</button>
      </div>
      <input type="search" class="search-input" id="lab-glossary-search" placeholder="Buscar sigla o significado (ej. SISTEG, HPN, SIL, MTV)..." value="${state.labGlossaryQuery.replace(/"/g, "&quot;")}" />
      <div class="glossary-grid" id="lab-glossary-grid"></div>
    `;
    function updateLabList() {
      const q = state.labGlossaryQuery.trim().toLowerCase();
      const list = D.labGlossary.filter(g => g.code.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
      document.getElementById("lab-glossary-grid").innerHTML = list.map(g => `
        <article class="glossary-item">
          <h4>${g.code}</h4>
          <p>${g.def}</p>
        </article>
      `).join("");
    }
    updateLabList();
    document.getElementById("lab-glossary-search").addEventListener("input", e => {
      state.labGlossaryQuery = e.target.value;
      updateLabList();
    });
    document.getElementById("back-to-redlab").addEventListener("click", () => {
      state.moduleId = "ap2";
      state.expandedMod = "ap2";
      state.moduleTab = "algoritmo";
      switchView("modules");
    });
  }

  // ==================== INICIALIZACIÓN ====================
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-go-view]").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.goView));
  });
  const abordajeShortcut = document.getElementById("go-abordaje-btn");
  if (abordajeShortcut) {
    abordajeShortcut.addEventListener("click", () => {
      state.moduleId = "ap4";
      state.expandedMod = "ap4";
      state.moduleTab = "abordaje";
      switchView("modules");
    });
  }
  document.querySelectorAll(".game-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      state.gameId = btn.dataset.game;
      renderGames();
    });
  });
  document.querySelectorAll(".tool-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      state.toolId = btn.dataset.tool;
      renderTools();
    });
  });
})();
