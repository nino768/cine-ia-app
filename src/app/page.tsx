'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Navbar scroll effect
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Expose functions to window for onclick handlers
    (window as any).switchModule = (idx: number) => {
      document.querySelectorAll('.syllabus-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
      document.querySelectorAll('.syllabus-panel').forEach((p, i) => p.classList.toggle('active', i === idx));
    };

    (window as any).toggleTemario = () => {
      const el = document.getElementById('temarioDetallado');
      if (el) {
        const isOpen = el.classList.toggle('open');
        if (isOpen) el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    (window as any).resetForm = () => {
      const form = document.getElementById('enrollForm') as HTMLFormElement;
      const success = document.getElementById('formSuccess');
      if (form && success) {
        form.style.display = 'block';
        success.style.display = 'none';
        form.reset();
      }
    };

    // Enrollment form
    const form = document.getElementById('enrollForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('formSubmitBtn') as HTMLButtonElement;
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'PROCESANDO...';
        }
        setTimeout(() => {
          const lead = {
            id: crypto.randomUUID(),
            name: (document.getElementById('formName') as HTMLInputElement)?.value,
            email: (document.getElementById('formEmail') as HTMLInputElement)?.value,
            age: (document.getElementById('formAge') as HTMLInputElement)?.value,
            motivation: (document.getElementById('formMotivation') as HTMLTextAreaElement)?.value,
            date: new Date().toISOString()
          };
          const leads = JSON.parse(localStorage.getItem('cine_ia_leads') || '[]');
          leads.unshift(lead);
          localStorage.setItem('cine_ia_leads', JSON.stringify(leads));

          const formEl = document.getElementById('enrollForm');
          const successEl = document.getElementById('formSuccess');
          if (formEl) formEl.style.display = 'none';
          if (successEl) successEl.style.display = 'block';
          if (btn) {
            btn.disabled = false;
            btn.textContent = 'SOLICITAR ADMISION \u279C';
          }
        }, 1000);
      });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      delete (window as any).switchModule;
      delete (window as any).toggleTemario;
      delete (window as any).resetForm;
    };
  }, []);

  return (
    <div ref={mainRef} dangerouslySetInnerHTML={{ __html: bodyHTML }} />
  );
}

const bodyHTML = `
<!-- ===== NAVBAR ===== -->
<nav class="navbar" id="navbar">
  <a href="#inicio" class="navbar-logo">
    <span class="navbar-logo-box">CINE+IA</span>
    <span class="navbar-logo-sub">
      <span>RE-IMAGINAR</span>
      <span>El Futuro</span>
    </span>
  </a>
  <div class="navbar-links">
    <a href="#detalles">Detalles</a>
    <button onclick="document.getElementById('programa').scrollIntoView({behavior:'smooth'})">Temario</button>
    <a href="#instructor">Docente</a>
    <a href="#inversion">Inversion</a>
    <a href="#inscripcion" class="navbar-cta">Admision</a>
  </div>
</nav>

<!-- ===== HERO ===== -->
<section class="hero" id="inicio">
  <div class="hero-left"></div>
  <div class="hero-right">
    <div class="hero-quote">
      <p>&quot;La fotografia es verdad, y el cine es verdad 24 veces por segundo.&quot;</p>
      <span>Jean-Luc Godard</span>
    </div>
    <div class="hero-divider">
      <div class="hero-divider-line"></div>
      <div class="hero-divider-dot"></div>
      <div class="hero-divider-line"></div>
    </div>
    <div class="hero-quote">
      <p>&quot;El cine es 24 mentiras por segundo al servicio de la verdad.&quot;</p>
      <span>Michael Haneke</span>
    </div>
  </div>
  <div class="hero-content">
    <div class="hero-badge">
      <span class="hero-badge-box">ESTUDIO</span>
      <span class="hero-badge-sub">CREACION 2026</span>
    </div>
    <h1 class="display-xl hero-title">QUE ES<br>EL CINE?</h1>
    <div class="hero-ctas">
      <a href="#inscripcion" class="hero-cta-primary">INSCRIBIRSE &#10140;</a>
      <button class="hero-cta-secondary" onclick="toggleTemario()">VER TEMARIO</button>
    </div>
  </div>
</section>

<!-- ===== FEATURES ===== -->
<section class="section" id="detalles" style="border-top: 1px solid rgba(242,240,235,0.05);">
  <div class="container">
    <div class="feature-header">
      <div>
        <div class="section-label">Programa Academico</div>
        <h2 class="display-lg">DE ESPECTADOR<br><span class="italic">A CREADOR.</span></h2>
      </div>
      <p class="feature-header-desc">Dominar la IA no es saber escribir prompts. Es saber contar historias. Fusionamos la formacion cinematografica clasica con las herramientas de 2026.</p>
    </div>
    <div class="feature-grid">
      <div class="feature-card">
        <div class="feature-card-num">01</div>
        <div class="feature-card-tag">CLASSIC</div>
        <div class="feature-card-title">Lenguaje Cinematografico</div>
        <p class="feature-card-desc">Domina la gramatica visual: planos, montaje y composicion de grandes directores clasicos.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card-num">02</div>
        <div class="feature-card-tag">GEN-AI</div>
        <div class="feature-card-title">IA de Vanguardia</div>
        <p class="feature-card-desc">Uso profesional de Higgsfield, Kling, Sora y Nano Banana Pro para generar video de alta fidelidad.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card-num">03</div>
        <div class="feature-card-tag">RESULTS</div>
        <div class="feature-card-title">Portfolio Propio</div>
        <p class="feature-card-desc">Finaliza con 8-10 piezas originales y un reel profesional de 60 segundos para tu carrera.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card-num">04</div>
        <div class="feature-card-tag">AUDIO</div>
        <div class="feature-card-title">Diseno Sonoro</div>
        <p class="feature-card-desc">Crea musica original con SUNO y dialogos realistas con Eleven Labs y clonacion de voz.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card-num">05</div>
        <div class="feature-card-tag">THEORY</div>
        <div class="feature-card-title">Analisis Critico</div>
        <p class="feature-card-desc">Aprende de David Lynch, Tarantino, Scorsese y Kubrick para enriquecer tu propia vision creativa.</p>
      </div>
      <div class="feature-card">
        <div class="feature-card-num">06</div>
        <div class="feature-card-tag">CREATION</div>
        <div class="feature-card-title">Autonomia Creativa</div>
        <p class="feature-card-desc">Fomentamos la toma de decisiones y el pensamiento independiente en cada proyecto audiovisual.</p>
      </div>
    </div>
  </div>
</section>

<!-- ===== SYLLABUS ===== -->
<section class="section section-dark" id="programa">
  <div class="container">
    <div class="section-label">Estructura del Diplomado</div>
    <h2 class="display-lg section-title">24 SESIONES DE <span class="text-red" style="font-style:italic;">CREACION</span></h2>
    <div class="syllabus-layout">
      <div>
        <div class="syllabus-tabs">
          <button class="syllabus-tab active" onclick="switchModule(0)">
            <div class="syllabus-tab-phase">FASE 01</div>
            <div class="syllabus-tab-name">Historia y Lenguaje</div>
          </button>
          <button class="syllabus-tab" onclick="switchModule(1)">
            <div class="syllabus-tab-phase">FASE 02</div>
            <div class="syllabus-tab-name">Maestros del Estilo</div>
          </button>
          <button class="syllabus-tab" onclick="switchModule(2)">
            <div class="syllabus-tab-phase">FASE 03</div>
            <div class="syllabus-tab-name">Proyecto Final</div>
          </button>
        </div>
        <div class="syllabus-calendar">
          <p><strong>Calendario:</strong> Lunes y jueves de 17:30 a 19:30 h (MX).<br>Inicio: 19 de enero de 2026.</p>
        </div>
      </div>
      <div>
        <div class="syllabus-panel active" id="module0">
          <div class="syllabus-sessions">
            <div class="syllabus-session"><div class="syllabus-session-num">S1</div><div><div class="syllabus-session-title">Que es el cine?</div><div class="syllabus-session-desc">De la imagen fija al movimiento. El concepto de 24 verdades por segundo.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S2</div><div><div class="syllabus-session-title">Origenes del Cine</div><div class="syllabus-session-desc">Del cinematografo Lumiere al lenguaje narrativo de Georges Melies.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S3</div><div><div class="syllabus-session-title">Anatomia de la Imagen</div><div class="syllabus-session-desc">Funciones: Representativa, Simbolica, Semantica y Estetica.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S4</div><div><div class="syllabus-session-title">El Plano - Unidad Basica</div><div class="syllabus-session-desc">Escalas de plano, angulaciones y profundidad de campo.</div></div></div>
            <a href="/composicion_visual.html" class="syllabus-session-link"><div class="syllabus-session"><div class="syllabus-session-num">S5</div><div><div class="syllabus-session-title">Composicion Visual</div><div class="syllabus-session-desc">Regla de tercios, lineas de fuerza y espacio negativo.</div></div></div></a>
            <div class="syllabus-session"><div class="syllabus-session-num">S6</div><div><div class="syllabus-session-title">Montaje I - Significado</div><div class="syllabus-session-desc">Efecto Kuleshov y teorias del montaje de Sergei Eisenstein.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S7</div><div><div class="syllabus-session-title">Montaje II - Ritmo</div><div class="syllabus-session-desc">Manipulacion del tiempo: elipsis, expansion y simultaneidad.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S8</div><div><div class="syllabus-session-title">Dimension Sonora</div><div class="syllabus-session-desc">Sonido diegetico vs no-diegetico y diseno de ambientes.</div></div></div>
          </div>
        </div>
        <div class="syllabus-panel" id="module1">
          <div class="syllabus-sessions">
            <div class="syllabus-session"><div class="syllabus-session-num">S9-10</div><div><div class="syllabus-session-title">David Lynch</div><div class="syllabus-session-desc">Logica del sueno y surrealismo industrial. Diseno sonoro como atmosfera narrativa principal.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S11-12</div><div><div class="syllabus-session-title">Robert Bresson</div><div class="syllabus-session-desc">Minimalismo radical y el poder de lo no mostrado. Enfoque en gestos y 'modelos'.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S13-14</div><div><div class="syllabus-session-title">Quentin Tarantino</div><div class="syllabus-session-desc">Dialogos estilizados y narrativa no lineal. Cultura pop y violencia coreografiada.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S15-16</div><div><div class="syllabus-session-title">Krzysztof Kieslowski</div><div class="syllabus-session-desc">Uso simbolico del color y conexiones invisibles entre personas.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S17-18</div><div><div class="syllabus-session-title">Wes Anderson</div><div class="syllabus-session-desc">Simetria obsesiva, paletas de color pastel y movimientos milimetricos.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S19-20</div><div><div class="syllabus-session-title">Martin Scorsese</div><div class="syllabus-session-desc">El montaje como pulso vital. Movimientos de camara dinamicos y narrativa de genero.</div></div></div>
          </div>
        </div>
        <div class="syllabus-panel" id="module2">
          <div class="syllabus-sessions">
            <div class="syllabus-session"><div class="syllabus-session-num">S21</div><div><div class="syllabus-session-title">Pre-produccion</div><div class="syllabus-session-desc">Seleccion de concepto y desarrollo de guion con Claude.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S22</div><div><div class="syllabus-session-title">Produccion de Assets</div><div class="syllabus-session-desc">Generacion masiva de key frames y conversion a video con IA.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S23</div><div><div class="syllabus-session-title">Post-produccion</div><div class="syllabus-session-desc">Montaje fino, correccion de color y mezcla de audio completa.</div></div></div>
            <div class="syllabus-session"><div class="syllabus-session-num">S24</div><div><div class="syllabus-session-title">Presentacion Final</div><div class="syllabus-session-desc">Proyeccion de obras y reflexion sobre el portafolio del trimestre.</div></div></div>
          </div>
        </div>
        <div class="syllabus-actions">
          <button class="btn-primary" onclick="toggleTemario()">Ver Temario Detallado &#8599;</button>
          <a href="#" class="btn-ghost">Descargar PDF</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== TEMARIO DETALLADO ===== -->
<div class="temario" id="temarioDetallado">
  <div class="container">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:60px; flex-wrap:wrap; gap:20px;">
      <div>
        <div class="section-label" style="font-style:italic;">Documentacion Tecnica</div>
        <h2 class="display-md">DIPLOMADO EN <span class="text-red">CREACION</span> CON IA.</h2>
        <div style="display:flex; gap:24px; margin-top:16px; flex-wrap:wrap;">
          <span class="text-mono text-muted">&#9783; 24 Sesiones / 12 Semanas</span>
          <span class="text-mono text-muted">&#9201; Lunes y Jueves 17:30 - 19:30 (MX)</span>
        </div>
      </div>
      <button class="btn-primary" onclick="toggleTemario()">&#10094; Cerrar Temario</button>
    </div>

    <div class="temario-module">
      <div class="temario-module-header">
        <span class="temario-module-num">01</span>
        <span class="temario-module-name">Historia, Lenguaje y Fundamentos Tecnologicos</span>
      </div>
      <p class="temario-module-obj">Comprender los origenes del cine y dominar la gramatica visual basica utilizando IA como herramienta de creacion.</p>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 01</span><span class="temario-session-date">Lun 19 Ene</span><span class="temario-session-title">Que es el cine?</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>De la imagen fija al movimiento</li><li>El concepto de '24 verdades por segundo'</li><li>El cine como arte del tiempo y del espacio</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Introduccion a Claude como asistente creativo</li><li>Configuracion de cuentas y herramientas</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Reflexion escrita de 1 parrafo sobre "Que es el cine para mi?"</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 02</span><span class="temario-session-date">Jue 22 Ene</span><span class="temario-session-title">Origenes del Cine</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Del cinematografo Lumiere al lenguaje narrativo</li><li>Georges Melies y el cine como magia</li><li>Construccion del lenguaje primitivo</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Configuracion de HIGGSFIELD Suite</li><li>Primeras generaciones de imagenes con Nano Banana Pro</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>3-5 imagenes estilo cine primitivo (1895-1910)</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 03</span><span class="temario-session-date">Lun 26 Ene</span><span class="temario-session-title">Anatomia de la Imagen</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Las cuatro funciones: Representativa, Simbolica, Semantica y Estetica</li><li>Analisis de fotogramas clasicos</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Introduccion profunda a Key Frames (fotogramas clave)</li><li>Concepto de momentos visuales definitorios</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>4 key frames con explicacion de su funcion dominante</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 04</span><span class="temario-session-date">Jue 29 Ene</span><span class="temario-session-title">El Plano - Unidad Basica</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Escalas de plano (GPG a PD)</li><li>Angulaciones: Cenital, Nadir, Holandes</li><li>Profundidad de campo y foco</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Analisis de Citizen Kane</li><li>Generar 6 escalas del mismo sujeto</li><li>Conversion a video con HIGGSFIELD</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Serie de 6 key frames + 1-2 videos generados</p></div></div></div></div>

      <a href="/composicion_visual.html" class="temario-session-link"><div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 05</span><span class="temario-session-date">Lun 02 Feb</span><span class="temario-session-title">Composicion y Narrativa Visual</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Regla de tercios y puntos de interes</li><li>Espacio negativo y balance visual</li><li>Lineas de fuerza y direccion de lectura</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Aplicar principios de composicion en IA</li><li>Crear 5 composiciones que cuenten historias diferentes</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>5 imagenes con composiciones narrativamente distintas</p></div></div></div></div></a>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 06</span><span class="temario-session-date">Jue 05 Feb</span><span class="temario-session-title">El Montaje I - Significado</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Efecto Kuleshov: el orden crea sentido</li><li>Teoria del montaje de Eisenstein</li><li>Montaje narrativo, expresivo e ideologico</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Disenar secuencia narrativa con Nano Banana</li><li>Montaje en DaVinci Resolve o CapCut</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>3-5 key frames + 2 videos con montajes distintos</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 07</span><span class="temario-session-date">Lun 09 Feb</span><span class="temario-session-title">El Montaje II - Ritmo y Tiempo</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Ritmo cinematografico: tempo y cadencia</li><li>Manipulacion del tiempo: elipsis, expansion, simultaneidad</li><li>Montaje paralelo y alterno</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear secuencia con ritmo especifico</li><li>Experimento con duraciones de planos</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Cortometraje de 30-45 seg con montaje expresivo</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 08</span><span class="temario-session-date">Jue 12 Feb</span><span class="temario-session-title">La Dimension Sonora</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Sonido diegetico vs no-diegetico</li><li>Diseno sonoro: ambientes, foleys, efectos</li><li>El poder del silencio en el cine</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Introduccion a SUNO: musica original</li><li>Eleven Labs: voces y dialogos sinteticos</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Video de 60 seg con musica original + dialogos + ambientes</p></div></div></div></div>
    </div>

    <div class="temario-module">
      <div class="temario-module-header">
        <span class="temario-module-num">02</span>
        <span class="temario-module-name">Maestros del Estilo y Recreacion Creativa</span>
      </div>
      <p class="temario-module-obj">Analizar el estilo de directores fundamentales y reinterpretar sus obras mediante procesos de IA.</p>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 09-10</span><span class="temario-session-date">Feb 16 - 19</span><span class="temario-session-title">David Lynch</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Logica del sueno y subconsciente</li><li>El diseno sonoro como presencia (industrial/onirico)</li><li>Surrealismo en lo cotidiano y 'Twin Peaks' style</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear atmosfera inquietante con texturas de sonido industrial</li><li>Generacion de 'Dream Logic' visual en video</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Secuencia onirica estilo Lynch de 90 segundos</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 11-12</span><span class="temario-session-date">Feb 23 - 26</span><span class="temario-session-title">Robert Bresson</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Concepto de 'modelos' vs actores</li><li>Minimalismo radical y elipsis</li><li>Enfoque en gestos y objetos cotidianos</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear secuencia bressoniana de 45-60 segundos</li><li>Sonidos diegeticos precisos con Eleven Labs</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Secuencia minimalista estilo Bresson</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 13-14</span><span class="temario-session-date">Mar 02 - 05</span><span class="temario-session-title">Quentin Tarantino</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Dialogos extensos y estilizados</li><li>Narrativa no lineal</li><li>Referencias cinefilas y violencia coreografiada</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Recrear escena de dialogo (trunk shot, dutch angle)</li><li>Dialogo escrito con Claude</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Escena de dialogo 60-90 seg estilo Tarantino</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 15-16</span><span class="temario-session-date">Mar 09 - 12</span><span class="temario-session-title">Krzysztof Kieslowski</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Uso simbolico del color</li><li>Conexiones invisibles y destino compartido</li><li>Primeros planos de rostros y miradas</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear diptico visual sobre personajes conectados</li><li>Montaje paralelo</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Secuencia dual 90 segundos estilo Kieslowski</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 17-18</span><span class="temario-session-date">Mar 16 - 19</span><span class="temario-session-title">Wes Anderson</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Simetria obsesiva en composicion</li><li>Paletas pastel (color scripting)</li><li>Planimetria perpendicular</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear mundo en miniatura</li><li>Movimientos de camara precisos con HIGGSFIELD</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Secuencia simetrica 60 seg estilo Wes Anderson</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 19-20</span><span class="temario-session-date">Mar 23 - 26</span><span class="temario-session-title">Martin Scorsese</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>El montaje como pulso (Thelma Schoonmaker)</li><li>Movimientos dinamicos: tracking shots y zooms expresivos</li><li>Narrativa de personajes y dilemas morales</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Crear secuencia con ritmo acelerado y montaje dinamico</li><li>Uso avanzado de herramientas de camara pro en HIGGSFIELD</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Secuencia virtuosa 90-120 seg estilo Scorsese</p></div></div></div></div>
    </div>

    <div class="temario-module">
      <div class="temario-module-header">
        <span class="temario-module-num">03</span>
        <span class="temario-module-name">Proyecto Final de Portfolio</span>
      </div>
      <p class="temario-module-obj">Desarrollar una obra audiovisual original de 2-4 minutos integrando todos los conocimientos adquiridos.</p>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 21</span><span class="temario-session-date">Mar 30</span><span class="temario-session-title">Pre-produccion</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Seleccion de concepto personal</li><li>Desarrollo de guion con Claude</li><li>Moodboard y storyboard</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Brainstorming de estructura</li><li>Key frames preliminares en Nano Banana</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Documento de concepto + Storyboard (8-12 frames)</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 22</span><span class="temario-session-date">Abr 02</span><span class="temario-session-title">Produccion de Assets</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Generacion masiva y control de calidad</li><li>Diseno sonoro inicial</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Conversion masiva a video</li><li>Iteracion de montaje</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Clips de video + Pistas de audio + Rough cut</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 23</span><span class="temario-session-date">Abr 06</span><span class="temario-session-title">Post-produccion</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Correccion de color y grading final</li><li>Mezcla de audio completa</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Refinamiento de planos</li><li>Ajustes finales basados en feedback</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Video final exportado + Statement artistico</p></div></div></div></div>

      <div class="temario-session"><div class="temario-session-header"><span class="temario-session-badge">Sesion 24</span><span class="temario-session-date">Abr 09</span><span class="temario-session-title">Presentacion y Cierre</span></div><div class="temario-session-grid"><div class="temario-col"><div class="temario-col-label">Contenido Teorico</div><ul><li>Estructura de una exposicion oral</li><li>Reflexion sobre el portafolio</li></ul></div><div class="temario-col"><div class="temario-col-label">Actividad Practica</div><ul><li>Proyeccion de obras (90 min)</li><li>Exposicion del proceso creativo</li></ul></div><div class="temario-col"><div class="temario-col-deliverable"><div class="temario-col-label">Entregable</div><p>Certificado de finalizacion + Reel de 60 seg (opcional)</p></div></div></div></div>
    </div>

    <div style="background:var(--white); padding:60px; text-align:center; margin-top:60px;">
      <h3 class="display-md" style="color:var(--black); margin-bottom:16px;">LISTO PARA COMENZAR?</h3>
      <p style="color:#666; font-size:14px; line-height:1.6; margin-bottom:24px; max-width:500px; margin-left:auto; margin-right:auto;">Las inscripciones estan abiertas. Minimo 4 y maximo 10 alumnos por grupo para garantizar atencion personalizada.</p>
      <a href="#inscripcion" class="btn-primary" style="background:var(--red); color:var(--white); display:inline-flex;" onclick="toggleTemario()">SOLICITAR ADMISION &#10140;</a>
    </div>
  </div>
</div>

<!-- ===== TOOLS ===== -->
<section class="section" id="herramientas">
  <div class="container">
    <div class="section-label">Arsenal Creativo</div>
    <h2 class="display-lg section-title">HERRAMIENTAS <span class="text-red" style="font-style:italic;">2026</span></h2>
    <div class="tools-grid">
      <div class="tool-card"><div class="tool-card-cat">ESTRUCTURA</div><div class="tool-card-name">CLAUDE 4.5</div><p class="tool-card-desc">Desarrollo de guion y determinaciones abstractas de alto nivel.</p></div>
      <div class="tool-card"><div class="tool-card-cat">MULTIMODAL</div><div class="tool-card-name">GEMINI 3.0</div><p class="tool-card-desc">Analisis de video y razonamiento cinematografico profundo.</p></div>
      <div class="tool-card"><div class="tool-card-cat">NARRATIVA</div><div class="tool-card-name">CHAT GPT 5.2</div><p class="tool-card-desc">Arquitectura de historias y dialogos de complejidad humana.</p></div>
      <div class="tool-card"><div class="tool-card-cat">GENERACION</div><div class="tool-card-name">HIGGSFIELD</div><p class="tool-card-desc">Produccion de planos cinematicos con control fisico total.</p></div>
      <div class="tool-card"><div class="tool-card-cat">SONIDO</div><div class="tool-card-name">ELEVENLABS</div><p class="tool-card-desc">Diegetico y extra-diegetico: voces y Foley de vanguardia.</p></div>
      <div class="tool-card"><div class="tool-card-cat">MONTAJE</div><div class="tool-card-name">DAVINCI + CAPCUT</div><p class="tool-card-desc">Post-produccion profesional, edicion agil, colorimetria y acabado final.</p></div>
    </div>
    <div class="tools-banner">
      <div class="tools-banner-title">EXISTE LA REALIDAD?</div>
      <p class="tools-banner-quote">&quot;Un mapa del mundo real no es menos imaginario que un mapa de un mundo imaginario.&quot; &mdash; Alberto Blanco</p>
      <span class="tools-banner-badge">TECNOLOGIA 2026</span>
    </div>
  </div>
</section>

<!-- ===== INSTRUCTOR ===== -->
<section class="section section-dark" id="instructor">
  <div class="container">
    <div class="section-label">Equipo Docente</div>
    <h2 class="display-lg section-title">TU <span class="text-red" style="font-style:italic;">DIRECTOR</span></h2>

    <div class="instructor-quote">
      <div class="instructor-quote-label">Filosofia de la Imagen</div>
      <p class="instructor-quote-text">&quot;Mi film nace primero en mi cabeza, muere en el papel, lo resucitan las personas vivas y los objetos reales que utilizo, que mueren en el celuloide pero que, colocados en un cierto orden y proyectados sobre una pantalla, se reaniman como flores en el agua.&quot;</p>
      <div class="instructor-quote-attr">&mdash; Robert Bresson, Notas sobre el cinematografo</div>
    </div>

    <div class="instructor-profile">
      <div class="instructor-photo">
        <img src="/nino-cozzi.jpg" alt="Nino Cozzi">
      </div>
      <div>
        <div class="instructor-name">Nino Cozzi</div>
        <div class="instructor-role">Docente Principal</div>
        <div class="instructor-social">
          <a href="https://instagram.com/ninocozzi" target="_blank" rel="noopener noreferrer">IG</a>
          <a href="https://linkedin.com/in/ninocozzi" target="_blank" rel="noopener noreferrer">IN</a>
        </div>
        <div class="instructor-badges">
          <div class="instructor-badge"><span class="instructor-badge-icon">&#9889;</span> Cine Experimental &amp; IA Generativa</div>
          <div class="instructor-badge"><span class="instructor-badge-icon">&#9733;</span> 10+ Anos en Docencia Cinematografica</div>
        </div>
        <div class="instructor-bio">
          <p>Cineasta con mas de 10 anos de experiencia en produccion audiovisual y docencia. Becario FONCA en cinematografia y fundador de Dreams Matter Studios. Fundador y director del Festival del Puerto en Puerto Escondido, Oaxaca. Jurado en FICUNAM y FIC Monterrey.</p>
          <p>Coordinador academico en la escuela de cine Arte7, donde ha desarrollado curriculas especializadas en cine de autor analizando directores como David Lynch y Martin Scorsese para la creacion de atmosferas cinematograficas.</p>
        </div>
        <div class="instructor-footer">
          <span>Dreams Matter Studios</span>
          <span>MEXICO / 2026</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== PRICING ===== -->
<section class="section" id="inversion">
  <div class="container">
    <div class="section-label">Inversion y Logistica</div>
    <h2 class="display-lg section-title">VALOR DEL <span class="text-red" style="font-style:italic;">PROGRAMA</span></h2>
    <div class="pricing-grid">
      <div class="pricing-card">
        <div class="pricing-card-label">FEE ACADEMICO</div>
        <div class="pricing-card-price">$3,250 MXN / Mes</div>
        <div class="pricing-card-sub">Total trimestre: $9,750 MXN</div>
        <ul class="pricing-list">
          <li>24 sesiones grupales en linea</li>
          <li>Horario: Lun y Jue 17:30-19:30 h</li>
          <li>Materiales educativos curados</li>
          <li>Grabaciones disponibles para revision</li>
          <li>Certificado de finalizacion</li>
        </ul>
      </div>
      <div class="pricing-card">
        <div class="pricing-card-label">HERRAMIENTAS IA</div>
        <div class="pricing-card-price">$1,200 MXN / Mes</div>
        <div class="pricing-card-sub">Costo adicional aproximado</div>
        <div class="pricing-info-box">
          <strong>Incluye suscripciones a:</strong><br>
          Claude Pro ($20 USD), HIGGSFIELD Suite ($30 USD), Eleven Labs y SUNO Pro ($10 USD).
        </div>
        <div class="pricing-note">* Los costos en dolares pueden variar segun el tipo de cambio.</div>
      </div>
      <div class="pricing-card featured">
        <div class="pricing-card-label">INVERSION TOTAL</div>
        <div class="pricing-card-price">$13,350</div>
        <div class="pricing-card-sub">MXN / TRIMESTRE COMPLETO</div>
        <div class="pricing-highlight">
          <div class="pricing-highlight-title">&#8599; Descuento Pronto Pago</div>
          <div class="pricing-highlight-text">-10% de descuento si liquidas el trimestre antes del inicio.</div>
        </div>
        <div class="pricing-highlight" style="margin-top:8px;">
          <div class="pricing-highlight-title">&#10022; Portfolio Digital</div>
          <div class="pricing-highlight-text">Salida profesional con obra final de 2-4 minutos.</div>
        </div>
        <a href="#inscripcion" class="pricing-cta">INICIAR ADMISION</a>
      </div>
    </div>
  </div>
</section>

<!-- ===== ENROLLMENT ===== -->
<section class="section section-dark" id="inscripcion">
  <div class="container">
    <div class="enrollment-layout">
      <div>
        <div class="enrollment-info-label">Inscripciones 2026</div>
        <h2 class="display-lg" style="margin-bottom:40px;">UNETE AL<br><span class="text-red">PROXIMO</span><br>COHORT.</h2>
        <div class="enrollment-info-stat">
          <span class="enrollment-info-stat-num">4 - 10</span>
          <span class="enrollment-info-stat-label">Alumnos por grupo</span>
        </div>
        <div class="enrollment-info-stat" style="border-left-color: rgba(242,240,235,0.1);">
          <span class="enrollment-info-stat-num">12</span>
          <span class="enrollment-info-stat-label">Semanas intensivas</span>
        </div>
      </div>
      <div class="enrollment-form-box">
        <form id="enrollForm">
          <div class="form-group">
            <label class="form-label">Nombre Completo</label>
            <input type="text" class="form-input" placeholder="Ej. Juan Perez" required id="formName">
          </div>
          <div class="form-group form-row">
            <div>
              <label class="form-label">Email</label>
              <input type="email" class="form-input" placeholder="tu@correo.com" required id="formEmail">
            </div>
            <div>
              <label class="form-label">Edad</label>
              <input type="number" class="form-input" placeholder="Edad" id="formAge">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Por que este curso?</label>
            <textarea class="form-input" rows="3" placeholder="Cuentanos brevemente tu interes..." id="formMotivation"></textarea>
          </div>
          <button type="submit" class="form-submit" id="formSubmitBtn">SOLICITAR ADMISION &#10140;</button>
        </form>
        <div class="form-success" id="formSuccess" style="display:none;">
          <div class="form-success-icon">&#10003;</div>
          <h3>Solicitud Recibida.</h3>
          <p>Nino Cozzi revisara tu perfil personalmente. Te contactaremos via email en menos de 48h.</p>
          <a href="#" onclick="resetForm(); return false;">Enviar otra solicitud</a>
        </div>
        <div class="form-footer">DREAMS MATTER STUDIOS &middot; &copy; 2026</div>
      </div>
    </div>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-logo">
          <div class="footer-logo-icon">&#9654;</div>
          <span class="footer-logo-text">Cine + IA</span>
        </div>
        <p class="footer-desc">Un programa disenado para la proxima generacion de directores y artistas audiovisuales impulsados por IA generativa y lenguaje cinematografico clasico.</p>
        <div class="footer-social">
          <a href="https://instagram.com/ninocozzi" target="_blank" rel="noopener noreferrer">IG</a>
          <a href="#" target="_blank" rel="noopener noreferrer">TW</a>
          <a href="https://linkedin.com/in/ninocozzi" target="_blank" rel="noopener noreferrer">IN</a>
        </div>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Contacto</div>
        <p>&#9993; nino@dreamsmatter.ai</p>
        <p>CDMX, Mexico / Global Online</p>
        <p style="margin-top:12px; font-size:11px; color:#555; line-height:1.6;">Para inscripciones grupales o convenios institucionales, escribenos directamente.</p>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">Politicas</div>
        <a href="#">Derechos de autor</a>
        <a href="#">Cancelaciones</a>
        <a href="#">Privacidad</a>
        <a href="#">Terminos de servicio</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 Cine + IA Generativa. Todos los derechos reservados.</span>
      <span>Disenado por Nino Cozzi <span style="color:var(--red);">&#9679;</span> V 2.0</span>
    </div>
  </div>
</footer>
`;
