import { bi, t } from '../i18n.js';
import {
  PAPER1_STAGES,
  PAPER1_STOCHASTIC_TABLE,
  PAPER1_MARKOV_COMPRESSION,
} from '../data/papers-data.js';

export const PAPER1_META = {
  tagEs: 'Paper 1 · Barreras MVS',
  tagEn: 'Paper 1 · MVS Barriers',
  dim: 'd = 1',
  chapters: [
    { shortEs: 'Sándwich de Bellman', shortEn: 'Bellman Sandwich' },
    { shortEs: 'Ley Asintótica A→∞', shortEn: 'Asymptotic Law A→∞' },
    { shortEs: 'Dicotomía Estocástica', shortEn: 'Stochastic Dichotomy' },
    { shortEs: 'Supervivencia de Doob', shortEn: 'Doob Survival' },
  ],
};

export function renderPaper1Chapter(container, chapterIdx) {
  if (chapterIdx === 0) return renderCh1Sandwich(container);
  if (chapterIdx === 1) return renderCh2Asymptotic(container);
  if (chapterIdx === 2) return renderCh3Dichotomy(container);
  return renderCh4Doob(container);
}

/* --------------------------------------------------------------------------
   Chapter 1.1: Bellman Sandwich (W ≤ V ≤ Ψ) & Horizon Compression (46 → 4)
   -------------------------------------------------------------------------- */
function renderCh1Sandwich(container) {
  let stageIdx = 1; // default Theorem 1

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 1 · ${bi('Capítulo 1 de 4', 'Chapter 1 of 4')}</p>
          <h1 class="chapter-title">${bi('El Sándwich de Bellman y la Compresión de 46 a 4 Períodos', 'The Bellman Sandwich & Compressing 46 to 4 Periods')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'En lugar de confiar en una malla numérica sin garantías, encerramos la función valor real <strong>V(K)</strong> entre un piso factible <strong>W(K)</strong> y un techo <strong>Ψ(K)</strong>. Luego construimos una barrera de permanencia <strong>B(K)</strong>: si permanecer en la zona vulnerable <em>M = [0.10, 0.28)</em> rinde menos que <em>W(K)</em>, el escape está matemáticamente garantizado.',
            'Instead of trusting an unverified grid, we sandwich the true value function <strong>V(K)</strong> between a feasible witness <strong>W(K)</strong> and a Bellman ceiling <strong>Ψ(K)</strong>. A staying barrier <strong>B(K)</strong> then proves that lingering in <em>M = [0.10, 0.28)</em> is strictly suboptimal, guaranteeing finite-time escape.'
          )}
        </p>
        <div class="callout callout-emerald" id="p1-c1-callout"></div>
        <div class="controls-box">
          <div class="control-head">
            <span>${bi('Seleccioná el nivel de refinamiento', 'Select refinement stage')}</span>
          </div>
          <div class="preset-group" id="p1-c1-presets">
            <button type="button" class="preset-btn" data-idx="0">MR (2026): τ ≤ 46</button>
            <button type="button" class="preset-btn" data-idx="1">${bi('Teo. 1 Afín: τ ≤ 23', 'Thm. 1 Affine: τ ≤ 23')}</button>
            <button type="button" class="preset-btn" data-idx="2">CEGIS-LP: T = 5</button>
            <button type="button" class="preset-btn" data-idx="3">${bi('No Estac.: T = 4 = VFI', 'Non-Stat.: T = 4 = VFI')}</button>
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">B₁(K) = B* − m_ω (h − K),  m_ω = 1.717123,  W_M(0.10) − B₁(0.10) ≥ 7.7756</div>
            ${bi(
              'Formalizado en Lean 4.36.0 (<code>MVS/Theorem1.lean</code>, <code>MVS/CEGISCert.lean</code>, <code>0 sorry</code>). El motor Proposer–Verifier usa LP disperso HiGHS y verificación Branch-and-Bound 3D en Rust sin <code>libm</code>.',
              'Mechanized in Lean 4.36.0 (<code>MVS/Theorem1.lean</code>, <code>MVS/CEGISCert.lean</code>, <code>0 sorry</code>). Proposer–Verifier uses sparse HiGHS LP and libm-free 3D Branch-and-Bound in Rust.'
            )}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Sándwich W ≤ V ≤ Ψ y Barrera de Permanencia B(K) en M = [0.10, 0.28)', 'Sandwich W ≤ V ≤ Ψ & Staying Barrier B(K) on M = [0.10, 0.28)')}</h2>
          <span class="status-badge badge-emerald" id="p1-c1-badge">τ_H ≤ 23</span>
        </div>
        <div class="svg-frame">
          <svg id="p1-c1-svg" viewBox="0 0 560 320" role="img" aria-label="${bi('Gráfico del Sándwich de Bellman', 'Bellman Sandwich diagram')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Horizonte Máximo', 'Max Horizon')}</div>
            <div class="metric-value tabular-nums" id="p1-c1-m1">23</div>
            <div class="metric-sub">${bi('períodos en M', 'periods in M')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Margen W − B', 'Margin W − B')}</div>
            <div class="metric-value tabular-nums" id="p1-c1-m2">+7.78</div>
            <div class="metric-sub">${bi('en K = 0.10', 'at K = 0.10')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Compresión vs. MR', 'Compression vs MR')}</div>
            <div class="metric-value tabular-nums" id="p1-c1-m3">2.0×</div>
            <div class="metric-sub">${bi('reducción del plazo', 'horizon reduction')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p1-c1-svg');
  const callout = container.querySelector('#p1-c1-callout');
  const badge = container.querySelector('#p1-c1-badge');
  const m1 = container.querySelector('#p1-c1-m1');
  const m2 = container.querySelector('#p1-c1-m2');
  const m3 = container.querySelector('#p1-c1-m3');

  const descriptions = [
    bi('<strong>Barrera constante de 2 pasos (MR 2026):</strong> Deja un margen angosto (+2.56) respecto al testigo W y requiere hasta 46 períodos para probar el escape.', '<strong>2-step constant barrier (MR 2026):</strong> Leaves a narrow gap (+2.56) below witness W, requiring up to 46 periods to prove escape.'),
    bi('<strong>Teorema 1 (Barrera Afín B₁):</strong> Aprovecha paso a paso la pendiente analítica m_ω = 1.717, triplicando el margen (+7.78) y cortando el plazo <strong>exactamente a la mitad (46 → 23)</strong>.', '<strong>Theorem 1 (Affine Barrier B₁):</strong> Exploits the exact slope m_ω = 1.717 step by step, tripling the margin (+7.78) and cutting the horizon <strong>exactly in half (46 → 23)</strong>.'),
    bi('<strong>Síntesis CEGIS-LP (log-PWL):</strong> Splines adaptativos certificados en Rust sin <code>libm</code> expanden el margen a +21.11 y comprimen el escape a <strong>T = 5 períodos</strong>.', '<strong>CEGIS-LP Synthesis (log-PWL):</strong> Adaptive splines certified in libm-free Rust widen the margin to +21.11 and compress escape to <strong>T = 5 periods</strong>.'),
    bi('<strong>Cadena No Estacionaria {J_k}:</strong> Cierra la brecha restante alcanzando <strong>T = 4 períodos</strong>, igualando el óptimo exacto de malla (τ_VFI = 4).', '<strong>Non-Stationary Chain {J_k}:</strong> Closes the remaining gap to reach <strong>T = 4 periods</strong>, matching the exact grid optimum (τ_VFI = 4).'),
  ];

  function draw() {
    const st = PAPER1_STAGES[stageIdx];
    callout.innerHTML = descriptions[stageIdx];
    badge.textContent = `τ_H ≤ ${st.tauH}`;
    m1.textContent = `${st.tauH}`;
    m2.textContent = `+${st.margin.toFixed(2)}`;
    m3.textContent = `${(46 / st.tauH).toFixed(1)}×`;

    container.querySelectorAll('#p1-c1-presets .preset-btn').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === stageIdx));
    });

    // Coordinate map: K in [0.10, 0.28] -> x in [70, 510]; Value in [-60, -25] -> y in [270, 35]
    const mapX = (k) => 70 + ((k - 0.10) / 0.18) * 440;
    const mapY = (v) => 35 + ((-25 - v) / 35) * 235;

    const psiPts = [];
    const vPts = [];
    const wPts = [];
    const bPts = [];

    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const k = 0.10 + u * 0.18;
      const psi = -35.16 + 7.33 * Math.pow(u, 0.72);
      const val = -35.38 + 7.10 * Math.pow(u, 0.75);
      const w = -35.58 + 6.95 * Math.pow(u, 0.78);
      let b;
      if (stageIdx === 0) b = -38.14;
      else if (stageIdx === 1) b = -43.36 + 0.31 * u;
      else b = -56.69 + 11.5 * Math.pow(u, 0.85);

      psiPts.push(`${mapX(k).toFixed(1)},${mapY(psi).toFixed(1)}`);
      vPts.push(`${mapX(k).toFixed(1)},${mapY(val).toFixed(1)}`);
      wPts.push(`${mapX(k).toFixed(1)},${mapY(w).toFixed(1)}`);
      bPts.push(`${mapX(k).toFixed(1)},${mapY(b).toFixed(1)}`);
    }

    const w0y = mapY(-35.58);
    const b0y = mapY(st.bMin);

    svg.innerHTML = `
      <rect x="70" y="35" width="440" height="235" fill="#f8fafc" stroke="#dfe5ee"/>
      ${[-30, -40, -50, -58].map((v) => `
        <line x1="70" y1="${mapY(v)}" x2="510" y2="${mapY(v)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <text x="62" y="${mapY(v) + 4}" text-anchor="end" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${v}</text>
      `).join('')}

      <!-- Sandwich Band between Psi and W -->
      <polygon points="${psiPts.join(' ')} ${wPts.slice().reverse().join(' ')}" fill="#059669" fill-opacity="0.14"/>

      <!-- Margin Arrow at K = 0.10 -->
      <line x1="88" y1="${w0y + 3}" x2="88" y2="${b0y - 3}" stroke="#d97706" stroke-width="2.4" stroke-dasharray="4 3"/>
      <rect x="96" y="${(w0y + b0y) / 2 - 11}" width="128" height="22" rx="6" fill="#fffbeb" stroke="#fde68a"/>
      <text x="160" y="${(w0y + b0y) / 2 + 4}" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">W − B = +${st.margin.toFixed(2)}</text>

      <!-- Curves -->
      <polyline points="${psiPts.join(' ')}" fill="none" stroke="#0f294a" stroke-width="2.4"/>
      <polyline points="${vPts.join(' ')}" fill="none" stroke="#4f46e5" stroke-width="2" stroke-dasharray="5 3"/>
      <polyline points="${wPts.join(' ')}" fill="none" stroke="#059669" stroke-width="2.4"/>
      <polyline points="${bPts.join(' ')}" fill="none" stroke="#e11d48" stroke-width="2.8"/>

      <!-- Labels -->
      <text x="505" y="${mapY(-27.8) - 6}" text-anchor="end" fill="#0f294a" font-size="11" font-weight="700">Ψ(K) ${bi('Techo', 'Ceiling')}</text>
      <text x="505" y="${mapY(-28.6) + 15}" text-anchor="end" fill="#059669" font-size="11" font-weight="700">W(K) ${bi('Testigo', 'Witness')}</text>
      <text x="505" y="${mapY(stageIdx >= 2 ? -45.2 : st.bMin) - 8}" text-anchor="end" fill="#e11d48" font-size="11" font-weight="700">B(K) ${bi('Barrera', 'Barrier')}</text>

      <!-- Axis labels -->
      <text x="70" y="290" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">b = 0.10</text>
      <text x="290" y="294" text-anchor="middle" fill="#64748b" font-size="11">${bi('Capital K en la región de tránsito M', 'Capital K in transit region M')}</text>
      <text x="510" y="290" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">h = 0.28 (${bi('Seguro', 'Safe')})</text>
    `;
  }

  container.querySelectorAll('#p1-c1-presets .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      stageIdx = Number.parseInt(btn.dataset.idx, 10);
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 1.2: Cascade to the Abyss (b_ext = 0.0030) & Asymptotic Law A → ∞
   -------------------------------------------------------------------------- */
function renderCh2Asymptotic(container) {
  let logA = 2; // A = 10^2

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 1 · ${bi('Capítulo 2 de 4', 'Chapter 2 of 4')}</p>
          <h1 class="chapter-title">${bi('Cascada hasta el Abismo y Ley Asintótica (A → ∞)', 'Cascade to the Abyss & Asymptotic Law (A → ∞)')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Dos preguntas clave: (1) ¿hasta dónde cerca del umbral de Skiba podemos certificar el escape? Una <strong>cascada de 5 etapas</strong> llega hasta <code>b_ext = 0.0030</code>, cerrando el <strong>99.5% de la brecha</strong> (T_total ≤ 52). (2) Cuando la productividad <strong>A → ∞</strong>, ¿el trabajo elástico converge al modelo de trabajo fijo?',
            'Two key questions: (1) How close to Skiba can we certify escape? A <strong>5-stage cascade</strong> reaches <code>b_ext = 0.0030</code>, closing <strong>99.5% of the gap</strong> (T_total ≤ 52). (2) As TFP <strong>A → ∞</strong>, does elastic labor converge to fixed labor?'
          )}
        </p>
        <div class="callout callout-amber">
          ${bi(
            '<strong>Ley Ultraslow de Segundo Orden:</strong> Aunque A²·S_A converge exactamente a <code>0.000800</code>, la brecha decae tan lento como <code>log log A / (log A)^(1−κ)</code>: incluso en <strong>A = 10⁸</strong> persiste un desvío de <strong>+3.9%</strong>.',
            '<strong>Ultra-Slow Second-Order Law:</strong> Although A²·S_A converges to <code>0.000800</code>, the gap decays as slowly as <code>log log A / (log A)^(1−κ)</code>: even at <strong>A = 10⁸</strong>, a <strong>+3.9%</strong> deviation persists.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p1-c2-slider">${bi('Productividad Total de Factores (A, escala log₁₀)', 'Total Factor Productivity (A, log₁₀ scale)')}</label>
              <span class="control-val tabular-nums" id="p1-c2-val">10²</span>
            </div>
            <input id="p1-c2-slider" type="range" min="0" max="8" step="0.25" value="${logA}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">lim (A→∞) A² S_A = (δ / c_K)² = 0.000800,   S_A^fix(1) &lt; S_A,   T_esc(A) = O(log log A)</div>
            ${bi('Formalizado en <code>MVS/Theorem2.lean</code> y <code>Theorem2SecondOrder.lean</code>.', 'Mechanized in <code>MVS/Theorem2.lean</code> and <code>Theorem2SecondOrder.lean</code>.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Convergencia Ultraslow de A²·S_A hacia 0.000800', 'Ultra-Slow Convergence of A²·S_A toward 0.000800')}</h2>
          <span class="status-badge badge-navy" id="p1-c2-badge">A = 100</span>
        </div>
        <div class="svg-frame">
          <svg id="p1-c2-svg" viewBox="0 0 560 320" role="img" aria-label="${bi('Convergencia asintótica de Skiba', 'Asymptotic Skiba convergence')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">A² · S_A (${bi('Elástico', 'Elastic')})</div>
            <div class="metric-value tabular-nums" id="p1-c2-m1">0.00105</div>
            <div class="metric-sub">${bi('límite físico: 0.000800', 'physical limit: 0.000800')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Desvío Residual', 'Residual Gap')}</div>
            <div class="metric-value tabular-nums" id="p1-c2-m2">+31.2%</div>
            <div class="metric-sub">${bi('sobre el límite', 'above limit')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Cascada Certificada', 'Certified Cascade')}</div>
            <div class="metric-value tabular-nums">99.5%</div>
            <div class="metric-sub">b_ext = 0.0030 (T ≤ 52)</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p1-c2-svg');
  const slider = container.querySelector('#p1-c2-slider');
  const valEl = container.querySelector('#p1-c2-val');
  const badge = container.querySelector('#p1-c2-badge');
  const m1 = container.querySelector('#p1-c2-m1');
  const m2 = container.querySelector('#p1-c2-m2');

  // Calibrated smooth interpolation matching Paper 1 (A=1 -> ~0.00159, A=10^8 -> 0.0008312 (+3.9%))
  function elasticScaled(lg) {
    return 0.000800 * (1 + 0.98 / Math.pow(1 + lg * 1.45, 1.28));
  }
  function fixedScaled(lg) {
    return 0.000800 * (1 + 0.42 / Math.pow(1 + lg * 1.9, 1.45));
  }

  function draw() {
    const labelA = logA === 0 ? '1' : `10^${logA.toFixed(logA % 1 === 0 ? 0 : 1)}`;
    valEl.textContent = labelA;
    badge.textContent = `A = ${labelA}`;
    const eVal = elasticScaled(logA);
    const devPct = ((eVal / 0.000800) - 1) * 100;
    m1.textContent = eVal.toFixed(6);
    m2.textContent = `+${devPct.toFixed(1)}%`;

    const mapX = (lg) => 70 + (lg / 8) * 440;
    const mapY = (v) => 35 + ((0.0017 - v) / 0.0010) * 230;

    const ePts = [];
    const fPts = [];
    for (let i = 0; i <= 40; i++) {
      const lg = (i / 40) * 8;
      ePts.push(`${mapX(lg).toFixed(1)},${mapY(elasticScaled(lg)).toFixed(1)}`);
      fPts.push(`${mapX(lg).toFixed(1)},${mapY(fixedScaled(lg)).toFixed(1)}`);
    }

    const limY = mapY(0.000800);
    const cx = mapX(logA);
    const cyE = mapY(eVal);
    const cyF = mapY(fixedScaled(logA));

    svg.innerHTML = `
      <rect x="70" y="35" width="440" height="230" fill="#f8fafc" stroke="#dfe5ee"/>
      ${[0.0008, 0.0011, 0.0014, 0.0016].map((v) => `
        <line x1="70" y1="${mapY(v)}" x2="510" y2="${mapY(v)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <text x="64" y="${mapY(v) + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono">${v.toFixed(4)}</text>
      `).join('')}

      <line x1="70" y1="${limY}" x2="510" y2="${limY}" stroke="#059669" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="504" y="${limY - 7}" text-anchor="end" fill="#047857" font-size="10.5" font-weight="700">${bi('Límite físico (δ/c_K)² = 0.000800', 'Physical limit (δ/c_K)² = 0.000800')}</text>

      <polyline points="${ePts.join(' ')}" fill="none" stroke="#0f294a" stroke-width="2.8"/>
      <polyline points="${fPts.join(' ')}" fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="5 3"/>

      <line x1="${cx}" y1="35" x2="${cx}" y2="265" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="${cx}" cy="${cyE}" r="6.5" fill="#0f294a" stroke="#fff" stroke-width="2"/>
      <circle cx="${cx}" cy="${cyF}" r="5.5" fill="#4f46e5" stroke="#fff" stroke-width="2"/>

      <text x="150" y="58" fill="#0f294a" font-size="11" font-weight="700">● A²·S_A (${bi('Trabajo elástico', 'Elastic labor')})</text>
      <text x="150" y="76" fill="#4f46e5" font-size="11" font-weight="600">--- A²·S_A^fix(1) (${bi('Trabajo fijo', 'Fixed labor')})</text>

      ${[0, 2, 4, 6, 8].map((lg) => `
        <text x="${mapX(lg)}" y="286" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">10^${lg}</text>
      `).join('')}
      <text x="290" y="306" text-anchor="middle" fill="#334155" font-size="11">${bi('Productividad A (escala logarítmica)', 'Productivity A (log scale)')}</text>
    `;
  }

  slider.addEventListener('input', () => {
    logA = Number.parseFloat(slider.value);
    draw();
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 1.3: Stochastic Dichotomy (Exogenous Ruin vs Flight to Safety)
   -------------------------------------------------------------------------- */
function renderCh3Dichotomy(container) {
  let rowIdx = 4; // p = 2.0%

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 1 · ${bi('Capítulo 3 de 4', 'Chapter 3 of 4')}</p>
          <h1 class="chapter-title">${bi('Dicotomía Estocástica: Colapso vs. Huida hacia la Seguridad', 'Stochastic Dichotomy: Collapse vs. Flight to Safety')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'El riesgo no siempre desincentiva la inversión. La VFI estocástica revela una bifurcación drástica según la naturaleza del choque:',
            'Risk does not always depress investment. Stochastic VFI reveals a sharp dichotomy depending on the nature of the shock:'
          )}
        </p>
        <div class="callout callout-rose">
          ${bi(
            '<strong>Ruina exógena irreversible:</strong> Al subir <em>p</em> hasta 8%, el ahorro colapsa y el umbral de Skiba casi se triplica (<strong>2.89×</strong>).',
            '<strong>Irreversible exogenous ruin:</strong> As <em>p</em> rises to 8%, investment collapses and the Skiba threshold nearly triples (<strong>2.89×</strong>).'
          )}
        </div>
        <div class="callout callout-emerald">
          ${bi(
            '<strong>Recesión recuperable / Ruina endógena:</strong> El planificador acelera inversión y trabajo (<em>huida precautoria</em>). En ruina endógena <em>p(K)</em>, ¡el escape se acorta de <strong>4 a 3 períodos</strong>!',
            '<strong>Recoverable recession / Endogenous ruin:</strong> The planner accelerates investment and labor (<em>precautionary flight</em>). Under endogenous ruin <em>p(K)</em>, escape speeds up from <strong>4 to 3 periods</strong>!'
          )}
        </div>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p1-c3-slider">${bi('Probabilidad anual de choque (p)', 'Annual shock probability (p)')}</label>
              <span class="control-val tabular-nums" id="p1-c3-val">2.0%</span>
            </div>
            <input id="p1-c3-slider" type="range" min="0" max="${PAPER1_STOCHASTIC_TABLE.length - 1}" step="1" value="${rowIdx}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">V(K) = max { u(c,L) + β[(1 − p(K))V(K') + p(K)V_ruin] },  p(K) = p·1_{K &lt; 0.28}</div>
            ${bi('Tablas 6 y 8 del Paper 1. El Teorema 3 demuestra el converso estocástico de Doob acoplado a selección óptima.', 'Tables 6 & 8 of Paper 1. Theorem 3 proves the stochastic Doob converse coupled to optimal policy selection.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Respuesta de la Inversión K\'(0.10) frente al Riesgo p', 'Investment Response K\'(0.10) vs. Shock Risk p')}</h2>
          <span class="status-badge badge-navy" id="p1-c3-badge">p = 2.0%</span>
        </div>
        <div class="svg-frame">
          <svg id="p1-c3-svg" viewBox="0 0 560 310" role="img" aria-label="${bi('Dicotomía de inversión bajo choques', 'Investment dichotomy under shocks')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Skiba Ruina Exóg.', 'Exog. Ruin Skiba')}</div>
            <div class="metric-value tabular-nums" id="p1-c3-m1" style="color:var(--rose)">0.00201</div>
            <div class="metric-sub" id="p1-c3-m1s">K' = 0.1322</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Markov Recuperable', 'Recoverable Markov')}</div>
            <div class="metric-value tabular-nums" id="p1-c3-m2" style="color:var(--navy)">0.00164</div>
            <div class="metric-sub" id="p1-c3-m2s">K'_G = 0.1339</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Ruina Endógena', 'Endogenous Ruin')}</div>
            <div class="metric-value tabular-nums" id="p1-c3-m3" style="color:var(--emerald)">τ = 3</div>
            <div class="metric-sub" id="p1-c3-m3s">K' = 0.1371</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p1-c3-svg');
  const slider = container.querySelector('#p1-c3-slider');
  const valEl = container.querySelector('#p1-c3-val');
  const badge = container.querySelector('#p1-c3-badge');

  function draw() {
    const row = PAPER1_STOCHASTIC_TABLE[rowIdx];
    valEl.textContent = `${row.p.toFixed(1)}%`;
    badge.textContent = `p = ${row.p.toFixed(1)}%`;
    container.querySelector('#p1-c3-m1').textContent = row.sRuin.toFixed(5);
    container.querySelector('#p1-c3-m1s').textContent = `K' = ${row.kRuin.toFixed(4)}`;
    container.querySelector('#p1-c3-m2').textContent = row.sMarkov.toFixed(5);
    container.querySelector('#p1-c3-m2s').textContent = `K'_G = ${row.kMarkov.toFixed(4)}`;
    container.querySelector('#p1-c3-m3').textContent = `τ_VFI = ${row.tauEndo}`;
    container.querySelector('#p1-c3-m3s').textContent = `K' = ${row.kEndo.toFixed(4)}`;

    const mapX = (p) => 75 + (p / 8.0) * 435;
    const mapY = (k) => 35 + ((0.1385 - k) / 0.0120) * 225;

    const pRuin = PAPER1_STOCHASTIC_TABLE.map((r) => `${mapX(r.p).toFixed(1)},${mapY(r.kRuin).toFixed(1)}`).join(' ');
    const pMark = PAPER1_STOCHASTIC_TABLE.map((r) => `${mapX(r.p).toFixed(1)},${mapY(r.kMarkov).toFixed(1)}`).join(' ');
    const pEndo = PAPER1_STOCHASTIC_TABLE.map((r) => `${mapX(r.p).toFixed(1)},${mapY(r.kEndo).toFixed(1)}`).join(' ');
    const baseLineY = mapY(0.13364);
    const cx = mapX(row.p);

    svg.innerHTML = `
      <rect x="75" y="35" width="435" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      ${[0.128, 0.131, 0.134, 0.137].map((v) => `
        <line x1="75" y1="${mapY(v)}" x2="510" y2="${mapY(v)}" stroke="#e2e8f0" stroke-dasharray="3 3"/>
        <text x="68" y="${mapY(v) + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono">${v.toFixed(3)}</text>
      `).join('')}

      <line x1="75" y1="${baseLineY}" x2="510" y2="${baseLineY}" stroke="#94a3b8" stroke-dasharray="5 4"/>
      <text x="506" y="${baseLineY - 6}" text-anchor="end" fill="#64748b" font-size="9.5">${bi('Base sin riesgo (0.1336)', 'Risk-free baseline (0.1336)')}</text>

      <polyline points="${pEndo}" fill="none" stroke="#059669" stroke-width="2.8"/>
      <polyline points="${pMark}" fill="none" stroke="#0f294a" stroke-width="2.5"/>
      <polyline points="${pRuin}" fill="none" stroke="#e11d48" stroke-width="2.8"/>

      <line x1="${cx}" y1="35" x2="${cx}" y2="260" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="${cx}" cy="${mapY(row.kEndo)}" r="6" fill="#059669" stroke="#fff" stroke-width="2"/>
      <circle cx="${cx}" cy="${mapY(row.kMarkov)}" r="6" fill="#0f294a" stroke="#fff" stroke-width="2"/>
      <circle cx="${cx}" cy="${mapY(row.kRuin)}" r="6" fill="#e11d48" stroke="#fff" stroke-width="2"/>

      <text x="360" y="${mapY(0.1369) - 9}" fill="#047857" font-size="10.5" font-weight="700">${bi('Ruina endógena (huida rápida)', 'Endogenous ruin (fast flight)')}</text>
      <text x="360" y="${mapY(0.1345) - 9}" fill="#0f294a" font-size="10.5" font-weight="700">${bi('Markov recuperable (huida)', 'Recoverable Markov (flight)')}</text>
      <text x="360" y="${mapY(0.1292) + 16}" fill="#be123c" font-size="10.5" font-weight="700">${bi('Ruina exógena (colapso)', 'Exogenous ruin (collapse)')}</text>

      ${[0, 2, 5, 8].map((p) => `
        <text x="${mapX(p)}" y="280" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${p}%</text>
      `).join('')}
      <text x="292" y="298" text-anchor="middle" fill="#334155" font-size="11">${bi('Probabilidad de choque p', 'Shock probability p')}</text>
    `;
  }

  slider.addEventListener('input', () => {
    rowIdx = Number.parseInt(slider.value, 10);
    draw();
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 1.4: Doob Survival & 343x Markov Compression
   -------------------------------------------------------------------------- */
function renderCh4Doob(container) {
  let idx = 5; // p = 12%

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 1 · ${bi('Capítulo 4 de 4', 'Chapter 4 of 4')}</p>
          <h1 class="chapter-title">${bi('Supervivencia de Doob y Compresión Markov de 343×', 'Doob Survival & 343× Markov Compression')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Con la barrera afín analítica, la cota de Doob para el tiempo esperado de escape bajo recesiones Markovianas llegaba a <strong>13,322.8 períodos</strong> en <em>p = 12%</em>. Al sintetizar parejas acopladas <strong>(B_G, B_B)</strong> con CEGIS-LP, la cota colapsa a <strong>38.8 períodos</strong> (compresión de 343×).',
            'With the affine analytical barrier, Doob’s expected escape bound under Markov recessions reached <strong>13,322.8 periods</strong> at <em>p = 12%</em>. Synthesizing coupled <strong>(B_G, B_B)</strong> pairs with CEGIS-LP collapses the bound to <strong>38.8 periods</strong> (343× compression).'
          )}
        </p>
        <div class="callout callout-emerald">
          ${bi(
            '<strong>60 bandas continuas de ruina (Caso 2):</strong> En <em>p = 2.0%</em>, CEGIS-LP certifica <strong>T* = 5</strong> y eleva la supervivencia garantizada de <code>15.27%</code> (afín) a <strong>≥ 90.39%</strong>.',
            '<strong>60 continuous ruin bands (Case 2):</strong> At <em>p = 2.0%</em>, CEGIS-LP certifies <strong>T* = 5</strong>, lifting guaranteed survival from <code>15.27%</code> (affine) to <strong>≥ 90.39%</strong>.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-head">
            <span>${bi('Riesgo de caída a recesión (p) — Caso 3 Markov', 'Recession transition risk (p) — Case 3 Markov')}</span>
          </div>
          <div class="preset-group" id="p1-c4-presets">
            ${PAPER1_MARKOV_COMPRESSION.map((r, i) => `
              <button type="button" class="preset-btn" data-idx="${i}">p = ${r.p}%</button>
            `).join('')}
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">E[τ] ≤ T₀ / ε₀,   ε₀ = (m_inf − β^T₀ d_stay) / (β d_exit − β^T₀ d_stay)</div>
            ${bi('1,054 hojas continuas auditadas en H_(1,B) con 32 subcajas 4D. También certificado en cajas anchas 10× (Caso 6: 128 subcajas, T = 6).', '1,054 continuous leaves audited in H_(1,B) across 32 4D sub-boxes. Also certified on 10× wide boxes (Case 6: 128 sub-boxes, T = 6).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Compresión de E[τ] en Escala Logarítmica (Afín vs. CEGIS-LP vs. VFI)', 'E[τ] Compression on Log Scale (Affine vs. CEGIS-LP vs. VFI)')}</h2>
          <span class="status-badge badge-emerald" id="p1-c4-badge">343×</span>
        </div>
        <div class="svg-frame">
          <svg id="p1-c4-svg" viewBox="0 0 560 310" role="img" aria-label="${bi('Compresión de tiempo esperado de escape', 'Expected escape time compression')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Cota Afín', 'Affine Bound')}</div>
            <div class="metric-value tabular-nums" id="p1-c4-m1" style="color:var(--rose)">13,322.8</div>
            <div class="metric-sub">${bi('períodos', 'periods')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('CEGIS Acoplado', 'Coupled CEGIS')}</div>
            <div class="metric-value tabular-nums" id="p1-c4-m2" style="color:var(--emerald)">38.8</div>
            <div class="metric-sub">${bi('certificado 0-trust', 'zero-trust certified')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Óptimo VFI', 'VFI Optimum')}</div>
            <div class="metric-value tabular-nums" id="p1-c4-m3">5.87</div>
            <div class="metric-sub">${bi('referencia malla', 'grid reference')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p1-c4-svg');

  function draw() {
    const r = PAPER1_MARKOV_COMPRESSION[idx];
    const ratio = (r.eAff / r.eComp).toFixed(0);
    container.querySelector('#p1-c4-badge').textContent = `${ratio}× ${bi('compresión', 'compression')}`;
    container.querySelector('#p1-c4-m1').textContent = r.eAff.toLocaleString('en-US', { maximumFractionDigits: 1 });
    container.querySelector('#p1-c4-m2').textContent = r.eComp.toFixed(1);
    container.querySelector('#p1-c4-m3').textContent = r.eVfi.toFixed(2);

    container.querySelectorAll('#p1-c4-presets .preset-btn').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === idx));
    });

    // Log10 bar chart for selected p
    const maxLog = 4.3; // ~20,000
    const barW = (val) => (Math.log10(Math.max(1, val)) / maxLog) * 360;
    const bars = [
      { label: bi('Barrera Afín Analítica', 'Analytical Affine Barrier'), val: r.eAff, color: '#e11d48', y: 65 },
      { label: bi('CEGIS-LP Acoplado (Certificado)', 'Coupled CEGIS-LP (Certified)'), val: r.eComp, color: '#059669', y: 145 },
      { label: bi('Óptimo Exacto VFI', 'Exact VFI Optimum'), val: r.eVfi, color: '#0f294a', y: 225 },
    ];

    svg.innerHTML = `
      <rect x="65" y="30" width="450" height="245" fill="#f8fafc" stroke="#dfe5ee"/>
      ${[1, 10, 100, 1000, 10000].map((tick) => {
        const x = 85 + (Math.log10(tick) / maxLog) * 360;
        return `
          <line x1="${x}" y1="30" x2="${x}" y2="275" stroke="#e2e8f0" stroke-dasharray="3 3"/>
          <text x="${x}" y="293" text-anchor="middle" fill="#64748b" font-size="10" font-family="JetBrains Mono">${tick.toLocaleString('en-US')}</text>
        `;
      }).join('')}
      ${bars.map((b) => {
        const w = Math.max(10, barW(b.val));
        return `
          <text x="85" y="${b.y - 8}" fill="#0f172a" font-size="11.5" font-weight="700">${b.label}</text>
          <rect x="85" y="${b.y}" width="${w.toFixed(1)}" height="32" rx="7" fill="${b.color}"/>
          <text x="${85 + w + 8}" y="${b.y + 21}" fill="${b.color}" font-size="12" font-weight="700" font-family="JetBrains Mono">${b.val.toFixed(1)}</text>
        `;
      }).join('')}
    `;
  }

  container.querySelectorAll('#p1-c4-presets .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      idx = Number.parseInt(btn.dataset.idx, 10);
      draw();
    });
  });

  draw();
  return null;
}
