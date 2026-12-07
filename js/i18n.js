import { PAPER_LINKS } from './data/papers-data.js';

/**
 * Bilingual ES / EN dictionary & reactive helper for AegisEcon Interactive.
 */

let currentLang = localStorage.getItem('aegisecon-lang') === 'en' ? 'en' : 'es';

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  localStorage.setItem('aegisecon-lang', currentLang);
  document.documentElement.lang = currentLang;
}

export function bi(es, en) {
  return currentLang === 'en' ? en : es;
}

export const UI = {
  es: {
    brandSub: 'Serie Interactiva · Papers 1–4',
    navOverview: 'Mapa',
    navP1: 'Barreras MVS',
    navP2: 'Instituciones',
    navP3: 'Abierta 2D',
    navP4: 'Riesgo Soberano',
    btnRigor: 'Glosario & Zero-Trust',
    prev: 'Anterior',
    next: 'Siguiente',
    dialogKicker: 'Arquitectura de Verificación & Glosario',
    dialogTitle: 'Rigor Matemático Zero-Trust y Conceptos Clave',
    mathToggle: 'Ver formulación matemática y respaldo Lean 4',
    explorePaper: 'Explorar paper',
  },
  en: {
    brandSub: 'Interactive Series · Papers 1–4',
    navOverview: 'Series Map',
    navP1: 'MVS Barriers',
    navP2: 'Institutions',
    navP3: 'Open 2D',
    navP4: 'Sovereign Risk',
    btnRigor: 'Glossary & Zero-Trust',
    prev: 'Previous',
    next: 'Next',
    dialogKicker: 'Verification Architecture & Glossary',
    dialogTitle: 'Zero-Trust Mathematical Rigor & Key Concepts',
    mathToggle: 'View math formulation & Lean 4 proof status',
    explorePaper: 'Explore paper',
  },
};

export function t(key) {
  return UI[currentLang][key] ?? key;
}

export function renderGlossaryHTML() {
  const papersLinksHtml = ['p1', 'p2', 'p3', 'p4']
    .map((k, idx) => {
      const l = PAPER_LINKS[k];
      return `
        <div class="glossary-item">
          <h2>Paper ${idx + 1} / 4</h2>
          <p>
            <a class="ext-link-pill" href="${l.doiUrl}" target="_blank" rel="noopener noreferrer">DOI: ${l.doi}</a>
            <a class="ext-link-pill" href="${l.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </div>
      `;
    })
    .join('');

  if (currentLang === 'en') {
    return `
      <div class="callout callout-emerald">
        <strong>Zero-Trust Proposer–Verifier Architecture:</strong> Every certificate in AegisEcon Papers 1–4 separates heuristic search (sparse LP <code>highspy</code>) from independent verification: a <strong>libm-free Rust Branch-and-Bound TCB</strong>, a <strong>50-digit pure-Python Decimal auditor</strong> (zero external packages), and <strong>Lean 4.36.0 mechanized proofs</strong> (<code>0 sorry</code>, standard axioms only).
      </div>
      <div class="glossary-grid">
        <div class="glossary-item">
          <h2>Skiba Threshold (S)</h2>
          <p>Under increasing returns to scale (θ &gt; 1), development is non-linear. Below capital threshold <em>S</em>, economies slide into stagnation; above <em>S</em>, they take off to a prosperous steady state.</p>
        </div>
        <div class="glossary-item">
          <h2>Bellman Barrier Sandwich (W ≤ V ≤ Ψ)</h2>
          <p>Instead of trusting unverified grids or neural nets, we bound the true value function <em>V</em> between a feasible witness <em>W</em> and a Bellman ceiling <em>Ψ</em>, proving finite escape time via a staying barrier <em>B</em>.</p>
        </div>
        <div class="glossary-item">
          <h2>Doob Optional Stopping &amp; Flight to Safety</h2>
          <p>Extends finite-time escape bounds to stochastic shocks. Under recoverable recessions or endogenous ruin, planners accelerate investment (<em>precautionary flight to safety</em>) rather than collapsing.</p>
        </div>
        <div class="glossary-item">
          <h2>ARA Reserves &amp; 5D → 2D + 3D Split</h2>
          <p>In open economies (d = 2), factoring decisions through post-decision portfolio <em>a(K', f')</em> breaks the curse of dimensionality while capturing Sudden Stops and IMF ARA liquidity cliffs.</p>
        </div>
        ${papersLinksHtml}
      </div>
    `;
  }
  return `
    <div class="callout callout-emerald">
      <strong>Arquitectura Zero-Trust Proposer–Verifier:</strong> Cada certificado de los Papers 1–4 separa la síntesis heurística (LP disperso <code>highspy</code>) de su verificación independiente: un <strong>núcleo Rust Branch-and-Bound sin <code>libm</code></strong>, un <strong>auditor en Python puro (<code>Decimal</code> de 50 dígitos)</strong> y <strong>pruebas mecanizadas en Lean 4.36.0</strong> (<code>0 sorry</code>, solo axiomas estándar).
    </div>
    <div class="glossary-grid">
      <div class="glossary-item">
        <h2>Umbral de Skiba (S)</h2>
        <p>Con rendimientos crecientes a escala (θ &gt; 1), el desarrollo no es lineal. Por debajo del capital crítico <em>S</em> la economía recae al estancamiento; por encima de <em>S</em> despega hacia la prosperidad.</p>
      </div>
      <div class="glossary-item">
        <h2>Sándwich de Bellman (W ≤ V ≤ Ψ)</h2>
        <p>En lugar de depender de mallas heurísticas o redes neuronales, encerramos la función valor real <em>V</em> entre un testigo factible <em>W</em> y un techo <em>Ψ</em>, certificando el escape en tiempo finito con una barrera <em>B</em>.</p>
      </div>
      <div class="glossary-item">
        <h2>Parada de Doob y Huida Precautoria</h2>
        <p>Extiende las garantías a choques estocásticos. Ante recesiones recuperables o ruina endógena, el planificador acelera la inversión (<em>huida precautoria hacia la seguridad</em>) para escapar antes del choque.</p>
      </div>
      <div class="glossary-item">
        <h2>Reservas ARA y Ruptura 5D → 2D + 3D</h2>
        <p>En economías abiertas (d = 2), factorizar las decisiones mediante la cartera <em>a(K', f')</em> rompe la maldición de la dimensionalidad y captura <em>Sudden Stops</em> y brechas de liquidez ARA del FMI.</p>
      </div>
      ${papersLinksHtml}
    </div>
  `;
}
