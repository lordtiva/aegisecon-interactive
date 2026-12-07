import { bi, t } from '../i18n.js';
import { PAPER3_BENCHMARKS, PAPER3_BIFURCATION } from '../data/papers-data.js';

export const PAPER3_META = {
  tagEs: 'Paper 3 · Economía Abierta 2D',
  tagEn: 'Paper 3 · 2D Open Economy',
  dim: 'd = 2',
  chapters: [
    { shortEs: 'Paradoja Apertura 2D', shortEn: 'Opening Paradox 2D' },
    { shortEs: 'Quita vs. Reforma', shortEn: 'Haircut vs. Reform' },
    { shortEs: 'Bifurcación de Signo', shortEn: 'Sign Bifurcation' },
    { shortEs: 'Sudden Stops & 5D→2D+3D', shortEn: 'Sudden Stops & 5D→2D+3D' },
  ],
};

export function renderPaper3Chapter(container, chapterIdx) {
  if (chapterIdx === 0) return renderCh1Paradox(container);
  if (chapterIdx === 1) return renderCh2Overhang(container);
  if (chapterIdx === 2) return renderCh3Bifurcation(container);
  return renderCh4SuddenStop(container);
}

/* --------------------------------------------------------------------------
   Chapter 3.1: Asymmetric Financial Opening Paradox (2D Phase Plane)
   -------------------------------------------------------------------------- */
function renderCh1Paradox(container) {
  let benchKey = 'mvs';
  let k0 = 0.14;
  let f0 = -0.02;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 3 · ${bi('Capítulo 1 de 4', 'Chapter 1 of 4')}</p>
          <h1 class="chapter-title">${bi('La Paradoja de la Apertura Financiera Asimétrica', 'The Asymmetric Financial Opening Paradox')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Al abrir la cuenta de capital en 2D <strong>(K, f)</strong>, el punto de Skiba se vuelve una <strong>separatriz bidimensional</strong>. Paradójicamente, para países descapitalizados sin activos externos (<em>f₀ = 0</em>), abrirse <strong>expande la trampa</strong> (<code>S_open(0) &gt; S_aut</code>): liquidar capital hacia activos externos seguros (<em>r_s</em>) rinde más que esperar el despegue.',
            'Opening the capital account in 2D <strong>(K, f)</strong> turns Skiba into a <strong>2D separatrix</strong>. Paradoxically, for under-capitalized economies with zero foreign assets (<em>f₀ = 0</em>), opening <strong>widens the trap</strong> (<code>S_open(0) &gt; S_aut</code>): liquidating capital into safe foreign bonds (<em>r_s</em>) beats waiting for takeoff.'
          )}
        </p>
        <div class="callout" id="p3-c1-callout"></div>
        <div class="controls-box">
          <div class="preset-group" id="p3-c1-bench">
            <button type="button" class="preset-btn" data-b="mvs" aria-pressed="true">MVS-Abierta (θ=1.50)</button>
            <button type="button" class="preset-btn" data-b="arg">Argentina (θ=1.25)</button>
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p3-k0">${bi('Capital físico inicial (K₀)', 'Initial physical capital (K₀)')}</label>
              <span class="control-val tabular-nums" id="p3-k0-val">0.140</span>
            </div>
            <input id="p3-k0" type="range" min="0.01" max="0.30" step="0.005" value="${k0}" />
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p3-f0">${bi('Posición externa neta (f₀: deuda < 0 < activos)', 'Net foreign position (f₀: debt < 0 < assets)')}</label>
              <span class="control-val tabular-nums" id="p3-f0-val">-0.020</span>
            </div>
            <input id="p3-f0" type="range" min="-0.16" max="0.14" step="0.005" value="${f0}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">MVS: S_aut = 0.00158 &lt; S_open(0) = 0.00251 | Arg: S_aut = 3.16e-5 &lt; S_open(0) = 8.91e-5</div>
            ${bi('Dentro del corredor M = [0.10, 0.28), el apalancamiento sí acelera un Big Push certificado en T_ns = 4 períodos.', 'Inside corridor M = [0.10, 0.28), external credit enables a leveraged Big Push certified in T_ns = 4 periods.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Plano de Fase 2D (K, f) — Hacé clic o mové los controles', '2D Phase Plane (K, f) — Click or drag controls')}</h2>
          <span class="status-badge" id="p3-c1-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p3-c1-svg" viewBox="0 0 560 320" style="cursor:crosshair" role="img" aria-label="${bi('Plano de fase 2D economía abierta', '2D open economy phase plane')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Límite Colateral', 'Collateral Limit')}</div>
            <div class="metric-value tabular-nums" id="p3-c1-m1">-0.063</div>
            <div class="metric-sub">f ≥ −φ_G · K₀</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">S_open(0) / S_aut</div>
            <div class="metric-value tabular-nums" id="p3-c1-m2">1.59×</div>
            <div class="metric-sub">${bi('expansión de trampa', 'trap expansion')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Escape Certificado', 'Certified Escape')}</div>
            <div class="metric-value tabular-nums">T_ns = 4</div>
            <div class="metric-sub">${bi('cero default en M', 'zero default in M')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p3-c1-svg');
  const kSlider = container.querySelector('#p3-k0');
  const fSlider = container.querySelector('#p3-f0');

  const mapX = (k) => 65 + (k / 0.30) * 445;
  const mapY = (f) => 35 + ((0.15 - f) / 0.32) * 235;

  function draw() {
    const bm = PAPER3_BENCHMARKS[benchKey];
    container.querySelector('#p3-k0-val').textContent = k0.toFixed(3);
    container.querySelector('#p3-f0-val').textContent = (f0 >= 0 ? '+' : '') + f0.toFixed(3);

    const collat = -bm.phiG * k0;
    container.querySelector('#p3-c1-m1').textContent = collat.toFixed(3);
    container.querySelector('#p3-c1-m2').textContent = `${(bm.sOpen / bm.sAut).toFixed(2)}×`;

    // Classify (k0, f0)
    let zone = 'bigpush';
    if (f0 < collat - 0.015) zone = 'default';
    else if (k0 < 0.075 && f0 <= 0.025 - k0 * 0.35) zone = 'flight';
    else if (k0 < 0.075 && f0 > 0.025 - k0 * 0.35) zone = 'rescue';

    const badge = container.querySelector('#p3-c1-badge');
    const callout = container.querySelector('#p3-c1-callout');
    if (zone === 'default') {
      badge.className = 'status-badge badge-rose';
      badge.textContent = bi('DEFAULT Soberano (Arellano)', 'Sovereign DEFAULT (Arellano)');
      callout.className = 'callout callout-rose';
      callout.innerHTML = bi('<strong>Zona de Default:</strong> La deuda excede la capacidad colateral (f₀ &lt; −φ_G K₀). El país repudia y cae en autarquía con castigo χ_def = 15%.', '<strong>Default Zone:</strong> Debt breaches collateral capacity (f₀ &lt; −φ_G K₀). The country defaults into autarky with χ_def = 15% TFP penalty.');
    } else if (zone === 'flight') {
      badge.className = 'status-badge badge-amber';
      badge.textContent = bi('Fuga Rentista (Paradoja)', 'Rentier Flight (Paradox)');
      callout.className = 'callout callout-amber';
      callout.innerHTML = bi('<strong>Fuga Rentista sin Default:</strong> Con poco capital y sin reservas externas, liquidar K hacia activos externos rinde más que acumular.', '<strong>Rentier Capital Flight:</strong> With low capital and no foreign buffer, liquidating K into safe external assets beats domestic takeoff.');
    } else if (zone === 'rescue') {
      badge.className = 'status-badge badge-navy';
      badge.textContent = bi('Rescate por Repatriación', 'Repatriation Rescue');
      callout.className = 'callout';
      callout.innerHTML = bi('<strong>Rescate por Repatriación (f₀ &gt; 0):</strong> Los activos externos líquidos financian la capitalización y rescatan al país por debajo de S_aut.', '<strong>Repatriation Rescue (f₀ &gt; 0):</strong> Liquid foreign assets finance capital accumulation and rescue the economy below S_aut.');
    } else {
      badge.className = 'status-badge badge-emerald';
      badge.textContent = bi('Corredor Big Push Apalancado', 'Leveraged Big Push Corridor');
      callout.className = 'callout callout-emerald';
      callout.innerHTML = bi('<strong>Despegue Certificado:</strong> En el corredor productivo M, el acceso al crédito externo acelera la llegada a la prosperidad sin default (T_ns = 4).', '<strong>Certified Takeoff:</strong> Inside corridor M, external credit accelerates convergence to prosperity with zero default (T_ns = 4).');
    }

    const yZero = mapY(0);
    const colEnd = mapY(-bm.phiG * 0.30);
    const px = mapX(k0);
    const py = mapY(f0);
    const dotColor = zone === 'default' ? '#e11d48' : zone === 'flight' ? '#d97706' : zone === 'rescue' ? '#4f46e5' : '#059669';

    svg.innerHTML = `
      <rect x="65" y="35" width="445" height="235" fill="#f8fafc" stroke="#dfe5ee"/>

      <!-- Default polygon below collateral line -->
      <polygon points="65,${mapY(0)} 510,${colEnd.toFixed(1)} 510,270 65,270" fill="#e11d48" fill-opacity="0.14"/>
      <!-- Rentier flight zone (low K, low f) -->
      <polygon points="65,${mapY(0.025)} ${mapX(0.075)},${mapY(-0.002)} ${mapX(0.075)},${mapY(-bm.phiG * 0.075)} 65,${mapY(0)}" fill="#d97706" fill-opacity="0.22"/>
      <!-- Certified Corridor M -->
      <polygon points="${mapX(0.10)},${mapY(0.10)} ${mapX(0.28)},${mapY(0.10)} ${mapX(0.28)},${mapY(-bm.phiG * 0.28)} ${mapX(0.10)},${mapY(-bm.phiG * 0.10)}" fill="#059669" fill-opacity="0.13" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 3"/>

      <!-- Zero debt axis f = 0 -->
      <line x1="65" y1="${yZero}" x2="510" y2="${yZero}" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="505" y="${yZero - 5}" text-anchor="end" fill="#64748b" font-size="9.5">f = 0 (${bi('sin deuda', 'zero debt')})</text>

      <!-- Collateral boundary -->
      <line x1="65" y1="${mapY(0)}" x2="510" y2="${colEnd.toFixed(1)}" stroke="#e11d48" stroke-width="2.2"/>
      <text x="415" y="${mapY(-bm.phiG * 0.24) + 18}" fill="#be123c" font-size="10.5" font-weight="700">DEFAULT (f &lt; −φ_G K)</text>

      <!-- Labels -->
      <text x="${mapX(0.19)}" y="${mapY(0.055)}" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">${bi('Corredor M (Big Push)', 'Corridor M (Big Push)')}</text>
      <text x="${mapX(0.04)}" y="${mapY(0.095)}" text-anchor="middle" fill="#4f46e5" font-size="9.5" font-weight="700">${bi('Rescate f₀>0', 'Rescue f₀>0')}</text>

      <!-- Interactive state point -->
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="${dotColor}" stroke="#fff" stroke-width="2.5"/>

      ${[0, 0.10, 0.20, 0.28].map((k) => `
        <text x="${mapX(k)}" y="288" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${k.toFixed(2)}</text>
      `).join('')}
      <text x="287" y="306" text-anchor="middle" fill="#334155" font-size="11">${bi('Capital físico K', 'Physical capital K')}</text>
      <text x="58" y="${mapY(0.12)}" text-anchor="end" fill="#64748b" font-size="9.5" font-family="JetBrains Mono">+0.12</text>
      <text x="58" y="${mapY(-0.12)}" text-anchor="end" fill="#64748b" font-size="9.5" font-family="JetBrains Mono">-0.12</text>
    `;
  }

  svg.addEventListener('click', (e) => {
    const rect = svg.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 560;
    const sy = ((e.clientY - rect.top) / rect.height) * 320;
    if (sx < 65 || sx > 510 || sy < 35 || sy > 270) return;
    k0 = Math.max(0.01, Math.min(0.30, ((sx - 65) / 445) * 0.30));
    f0 = Math.max(-0.16, Math.min(0.14, 0.15 - ((sy - 35) / 235) * 0.32));
    kSlider.value = k0.toFixed(3);
    fSlider.value = f0.toFixed(3);
    draw();
  });

  kSlider.addEventListener('input', () => { k0 = Number.parseFloat(kSlider.value); draw(); });
  fSlider.addEventListener('input', () => { f0 = Number.parseFloat(fSlider.value); draw(); });
  container.querySelectorAll('#p3-c1-bench .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      benchKey = btn.dataset.b;
      container.querySelectorAll('#p3-c1-bench .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.b === benchKey)));
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 3.2: Debt Overhang — Haircut vs. Reform Trade-off
   -------------------------------------------------------------------------- */
function renderCh2Overhang(container) {
  let caseKey = 'moderate'; // 'moderate' (0.10, -0.123) or 'insolvent' (0.06, -0.220)
  let haircut = 0.01;
  let reformPct = 10;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 3 · ${bi('Capítulo 2 de 4', 'Chapter 2 of 4')}</p>
          <h1 class="chapter-title">${bi('Debt Overhang: ¿Cuándo Alcanza la Reforma y Cuándo Urge Quita?', 'Debt Overhang: When Reform Suffices vs. When a Haircut Is Unavoidable')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Contrastamos dos estados iniciales en <strong>Argentina (θ = 1.25)</strong>: en <em>overhang moderado</em> <code>(0.10, −0.123)</code>, el país puede salir de default con una quita mínima (<strong>Δf = +0.0167</strong>) O una reforma pura de productividad (<strong>+15% a +20%</strong>). En <em>insolvencia aritmética</em> <code>(0.06, −0.220)</code>, ninguna reforma alcanza sin quita.',
            'We contrast two initial states in <strong>Argentina (θ = 1.25)</strong>: in <em>moderate overhang</em> <code>(0.10, −0.123)</code>, the country escapes default via either a small haircut (<strong>Δf = +0.0167</strong>) OR a pure productivity reform (<strong>+15%–20%</strong>). In <em>arithmetic insolvency</em> <code>(0.06, −0.220)</code>, no reform alone can avoid a haircut.'
          )}
        </p>
        <div class="controls-box">
          <div class="preset-group" id="p3-c2-case">
            <button type="button" class="preset-btn" data-c="moderate" aria-pressed="true">${bi('Overhang Moderado (0.10, −0.123)', 'Moderate Overhang (0.10, −0.123)')}</button>
            <button type="button" class="preset-btn" data-c="insolvent">${bi('Insolvencia Aritmética (0.06, −0.220)', 'Arithmetic Insolvency (0.06, −0.220)')}</button>
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p3-haircut">${bi('Quita de deuda (Δf)', 'Debt haircut (Δf)')}</label>
              <span class="control-val tabular-nums" id="p3-hc-val">+0.010</span>
            </div>
            <input id="p3-haircut" type="range" min="0" max="0.20" step="0.002" value="${haircut}" />
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p3-reform">${bi('Reforma de productividad (ΔA_G)', 'Productivity reform (ΔA_G)')}</label>
              <span class="control-val tabular-nums" id="p3-rf-val">+10%</span>
            </div>
            <input id="p3-reform" type="range" min="0" max="30" step="1" value="${reformPct}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">Overhang (0.10, −0.123): Δf_min = +0.0167 o ΔA_G = +15% | Insolvencia: Δf_min = +0.162</div>
            ${bi('Sección 5.2 y Figura 2 del Paper 3. Certificado además Caso 2 con overhang heredado +9.6% sobre colateral.', 'Section 5.2 & Figure 2 of Paper 3. Also certified Case 2 with +9.6% inherited overhang above collateral.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Frontera de Escape: Quita (Δf) vs. Reforma Productiva (ΔA_G)', 'Escape Frontier: Haircut (Δf) vs. Productivity Reform (ΔA_G)')}</h2>
          <span class="status-badge" id="p3-c2-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p3-c2-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Frontera Quita vs Reforma', 'Haircut vs Reform frontier')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Deuda Efectiva f\'₀', 'Effective Debt f\'₀')}</div>
            <div class="metric-value tabular-nums" id="p3-c2-m1">-0.113</div>
            <div class="metric-sub" id="p3-c2-m1s">f_escape = -0.106</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Quita Requerida (sin ref.)', 'Required Haircut (0% ref.)')}</div>
            <div class="metric-value tabular-nums" id="p3-c2-m2">+0.0167</div>
            <div class="metric-sub">${bi('mínimo sin reforma', 'minimum without reform')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Reforma Pura (sin quita)', 'Pure Reform (0 haircut)')}</div>
            <div class="metric-value tabular-nums" id="p3-c2-m3">+15%</div>
            <div class="metric-sub" id="p3-c2-m3s">${bi('viable en moderado', 'viable in moderate')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p3-c2-svg');
  const hcEl = container.querySelector('#p3-haircut');
  const rfEl = container.querySelector('#p3-reform');

  function draw() {
    container.querySelector('#p3-hc-val').textContent = `+${haircut.toFixed(3)}`;
    container.querySelector('#p3-rf-val').textContent = `+${reformPct}%`;

    const isMod = caseKey === 'moderate';
    const fInit = isMod ? -0.123 : -0.220;
    const fNew = fInit + haircut;
    const reqHcAtReform = isMod
      ? Math.max(0, 0.0167 * (1 - reformPct / 15))
      : Math.max(0.145, 0.162 - reformPct * 0.0004);
    const escaped = haircut >= reqHcAtReform;

    const badge = container.querySelector('#p3-c2-badge');
    badge.className = `status-badge ${escaped ? 'badge-emerald' : 'badge-rose'}`;
    badge.textContent = escaped
      ? bi('ESCAPA DE DEFAULT', 'ESCAPES DEFAULT')
      : bi('PERMANECE EN DEFAULT', 'REMAINS IN DEFAULT');

    container.querySelector('#p3-c2-m1').textContent = fNew.toFixed(3);
    container.querySelector('#p3-c2-m1s').textContent = isMod ? 'f_escape = -0.106' : 'f_escape = -0.058';
    container.querySelector('#p3-c2-m2').textContent = isMod ? '+0.0167' : '+0.1620';
    container.querySelector('#p3-c2-m3').textContent = isMod ? '+15%–20%' : bi('Inviable', 'Infeasible');
    container.querySelector('#p3-c2-m3s').textContent = isMod ? bi('sustituible por reforma', 'reform can substitute') : bi('insolvencia aritmética', 'arithmetic insolvency');

    const mapX = (r) => 75 + (r / 30) * 430;
    const maxH = isMod ? 0.04 : 0.20;
    const mapY = (h) => 35 + (1 - Math.min(h, maxH) / maxH) * 225;

    const frontPts = [];
    for (let r = 0; r <= 30; r += 1) {
      const hReq = isMod ? Math.max(0, 0.0167 * (1 - r / 15)) : Math.max(0.145, 0.162 - r * 0.0004);
      frontPts.push(`${mapX(r).toFixed(1)},${mapY(hReq).toFixed(1)}`);
    }

    const px = mapX(reformPct);
    const py = mapY(haircut);

    svg.innerHTML = `
      <rect x="75" y="35" width="430" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      <!-- Safe zone above frontier -->
      <polygon points="75,35 505,35 505,${mapY(isMod ? 0 : 0.15)} ${frontPts.slice().reverse().join(' ')}" fill="#059669" fill-opacity="0.14"/>
      <!-- Default zone below frontier -->
      <polygon points="75,260 ${frontPts.join(' ')} 505,260" fill="#e11d48" fill-opacity="0.14"/>

      <polyline points="${frontPts.join(' ')}" fill="none" stroke="#0f294a" stroke-width="2.8"/>

      <text x="495" y="60" text-anchor="end" fill="#047857" font-size="11.5" font-weight="700">${bi('ZONA DE ESCAPE (REPAGO)', 'ESCAPE ZONE (REPAYMENT)')}</text>
      <text x="90" y="246" fill="#be123c" font-size="11.5" font-weight="700">${bi('ZONA DE DEFAULT', 'DEFAULT ZONE')}</text>

      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="${escaped ? '#059669' : '#e11d48'}" stroke="#fff" stroke-width="2.5"/>

      ${[0, 5, 10, 15, 20, 25, 30].map((r) => `
        <text x="${mapX(r)}" y="278" text-anchor="middle" fill="#64748b" font-size="10" font-family="JetBrains Mono">+${r}%</text>
      `).join('')}
      <text x="290" y="295" text-anchor="middle" fill="#334155" font-size="11">${bi('Reforma de productividad ΔA_G', 'Productivity reform ΔA_G')}</text>
      <text x="68" y="42" text-anchor="end" fill="#64748b" font-size="9.5" font-family="JetBrains Mono">+${maxH.toFixed(2)}</text>
      <text x="68" y="260" text-anchor="end" fill="#64748b" font-size="9.5" font-family="JetBrains Mono">0.00</text>
    `;
  }

  hcEl.addEventListener('input', () => { haircut = Number.parseFloat(hcEl.value); draw(); });
  rfEl.addEventListener('input', () => { reformPct = Number.parseInt(rfEl.value, 10); draw(); });
  container.querySelectorAll('#p3-c2-case .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      caseKey = btn.dataset.c;
      haircut = caseKey === 'moderate' ? 0.01 : 0.12;
      hcEl.value = haircut;
      container.querySelectorAll('#p3-c2-case .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === caseKey)));
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 3.3: Political Sign Bifurcation (p_rev: 0 -> 0.20)
   -------------------------------------------------------------------------- */
function renderCh3Bifurcation(container) {
  let theta = 1.25;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 3 · ${bi('Capítulo 3 de 4', 'Chapter 3 of 4')}</p>
          <h1 class="chapter-title">${bi('Bifurcación Política de Signo: Huida a Capital vs. Fuga al Exterior', 'Political Sign Bifurcation: Domestic Flight vs. Capital Outflow')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'A diferencia de la economía cerrada (Paper 2), en economía abierta subir el riesgo de reversión política (<code>p_rev: 0 → 0.20</code>) produce <strong>respuestas de signo opuesto</strong> según el nivel de desarrollo y los rendimientos crecientes <strong>θ</strong>:',
            'Unlike a closed economy (Paper 2), raising political reversal risk (<code>p_rev: 0 → 0.20</code>) in an open economy triggers <strong>opposite-sign responses</strong> depending on development stage and scale returns <strong>θ</strong>:'
          )}
        </p>
        <div class="callout callout-emerald">
          ${bi('<strong>Zona de Despegue (K ≈ 0.10, f = 0):</strong> Domina la <em>huida precautoria hacia capital físico</em> (ΔK\'_G &gt; 0) para cruzar rápido el umbral vulnerable.', '<strong>Takeoff Zone (K ≈ 0.10, f = 0):</strong> <em>Precautionary flight into physical capital</em> dominates (ΔK\'_G &gt; 0) to cross the vulnerable threshold quickly.')}
        </div>
        <div class="callout callout-rose" id="p3-c3-mature-note"></div>
        <div class="controls-box">
          <div class="control-head">
            <span>${bi('Grado de rendimientos crecientes (θ diádico)', 'Increasing returns exponent (dyadic θ)')}</span>
          </div>
          <div class="preset-group" id="p3-c3-theta">
            <button type="button" class="preset-btn" data-th="1.50">θ = 1.50</button>
            <button type="button" class="preset-btn" data-th="1.25" aria-pressed="true">θ = 1.25 (Arg)</button>
            <button type="button" class="preset-btn" data-th="1.125">θ = 1.125</button>
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">Arg θ=1.25 (Madura): ΔK'_G = −0.2102,  Δf'_G = +0.4349  (735 puntos de fuga neta)</div>
            ${bi('Sección 5.3 y Figura 3 del Paper 3.', 'Section 5.3 & Figure 3 of Paper 3.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Cambio en Cartera ante Riesgo Político (p_rev: 0 → 20%)', 'Portfolio Shift under Political Risk (p_rev: 0 → 20%)')}</h2>
          <span class="status-badge" id="p3-c3-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p3-c3-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Bifurcación política de signo', 'Political sign bifurcation')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Despegue ΔK\'_G', 'Takeoff ΔK\'_G')}</div>
            <div class="metric-value tabular-nums" id="p3-c3-m1" style="color:var(--emerald)">+0.0092</div>
            <div class="metric-sub">${bi('acumula K', 'accumulates K')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Madura ΔK\'_G', 'Mature ΔK\'_G')}</div>
            <div class="metric-value tabular-nums" id="p3-c3-m2">-0.2102</div>
            <div class="metric-sub" id="p3-c3-m2s">${bi('desinvierte K', 'disinvests K')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Madura Δf\'_G', 'Mature Δf\'_G')}</div>
            <div class="metric-value tabular-nums" id="p3-c3-m3" style="color:var(--amber)">+0.4349</div>
            <div class="metric-sub">${bi('activos externos', 'foreign assets')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p3-c3-svg');

  function draw() {
    const d = PAPER3_BIFURCATION[theta];
    const isFlight = d.matureDK < 0;

    const badge = container.querySelector('#p3-c3-badge');
    badge.className = `status-badge ${isFlight ? 'badge-rose' : 'badge-emerald'}`;
    badge.textContent = isFlight
      ? bi('Bifurcación Activa: Fuga en Zona Madura', 'Active Bifurcation: Mature Capital Flight')
      : bi('Sin Reversión (θ = 1.50 alto)', 'No Reversal (High θ = 1.50)');

    container.querySelector('#p3-c3-mature-note').innerHTML = isFlight
      ? bi(`<strong>Zona Madura (K ≈ 2.20, f = +0.40):</strong> Con θ = ${theta}, el riesgo político detona <strong>fuga masiva de capitales</strong> (ΔK'_G = ${d.matureDK.toFixed(4)}, Δf'_G = +${d.matureDF.toFixed(4)}).`, `<strong>Mature Zone (K ≈ 2.20, f = +0.40):</strong> At θ = ${theta}, political risk triggers <strong>massive capital flight</strong> (ΔK'_G = ${d.matureDK.toFixed(4)}, Δf'_G = +${d.matureDF.toFixed(4)}).`)
      : bi('<strong>Zona Madura (θ = 1.50):</strong> Los fuertes rendimientos crecientes aún sostienen la inversión física positiva (+0.0335).', '<strong>Mature Zone (θ = 1.50):</strong> Strong increasing returns still keep physical investment positive (+0.0335).');

    container.querySelector('#p3-c3-m1').textContent = `+${d.takeoffDK.toFixed(4)}`;
    const m2 = container.querySelector('#p3-c3-m2');
    m2.textContent = (d.matureDK >= 0 ? '+' : '') + d.matureDK.toFixed(4);
    m2.style.color = isFlight ? 'var(--rose)' : 'var(--emerald)';
    container.querySelector('#p3-c3-m2s').textContent = isFlight ? bi('fuga de capital', 'capital flight') : bi('aún invierte', 'still invests');
    container.querySelector('#p3-c3-m3').textContent = `+${d.matureDF.toFixed(4)}`;

    // Visual two-panel vector arrows
    const mScale = 230;
    const dxMature = Math.max(-95, Math.min(85, d.matureDK * mScale));
    const dyMature = Math.max(-95, Math.min(95, -d.matureDF * 170));

    svg.innerHTML = `
      <!-- Left Panel: Takeoff Zone -->
      <rect x="25" y="30" width="245" height="240" rx="12" fill="#f8fafc" stroke="#dfe5ee"/>
      <text x="147" y="54" text-anchor="middle" fill="#0f294a" font-size="12" font-weight="700">${bi('Zona de Despegue (K=0.10)', 'Takeoff Zone (K=0.10)')}</text>
      <line x1="65" y1="165" x2="235" y2="165" stroke="#cbd5e1"/>
      <line x1="147" y1="80" x2="147" y2="245" stroke="#cbd5e1"/>
      <line x1="147" y1="165" x2="215" y2="178" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
      <circle cx="147" cy="165" r="5" fill="#0f294a"/>
      <circle cx="215" cy="178" r="6.5" fill="#059669"/>
      <text x="147" y="256" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">ΔK' &gt; 0 (${bi('Huida a K físico', 'Flight to K')})</text>

      <!-- Right Panel: Mature Zone -->
      <rect x="290" y="30" width="245" height="240" rx="12" fill="#f8fafc" stroke="#dfe5ee"/>
      <text x="412" y="54" text-anchor="middle" fill="#0f294a" font-size="12" font-weight="700">${bi('Zona Madura (K=2.20, f=+0.4)', 'Mature Zone (K=2.20, f=+0.4)')}</text>
      <line x1="320" y1="185" x2="505" y2="185" stroke="#cbd5e1"/>
      <line x1="412" y1="75" x2="412" y2="245" stroke="#cbd5e1"/>
      <line x1="412" y1="185" x2="${(412 + dxMature).toFixed(1)}" y2="${(185 + dyMature).toFixed(1)}" stroke="${isFlight ? '#e11d48' : '#059669'}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="412" cy="185" r="5" fill="#0f294a"/>
      <circle cx="${(412 + dxMature).toFixed(1)}" cy="${(185 + dyMature).toFixed(1)}" r="6.5" fill="${isFlight ? '#e11d48' : '#059669'}"/>
      <text x="412" y="256" text-anchor="middle" fill="${isFlight ? '#be123c' : '#047857'}" font-size="11" font-weight="700">${isFlight ? bi('ΔK\' < 0, Δf\' > 0 (Fuga Masiva)', 'ΔK\' < 0, Δf\' > 0 (Capital Flight)') : bi('ΔK\' > 0 (Resiliente)', 'ΔK\' > 0 (Resilient)')}</text>
    `;
  }

  container.querySelectorAll('#p3-c3-theta .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      theta = Number.parseFloat(btn.dataset.th);
      container.querySelectorAll('#p3-c3-theta .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(Number.parseFloat(b.dataset.th) === theta)));
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 3.4: Sudden Stops & 5D -> 2D + 3D Decomposition
   -------------------------------------------------------------------------- */
function renderCh4SuddenStop(container) {
  let ssActive = false;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 3 · ${bi('Capítulo 4 de 4', 'Chapter 4 of 4')}</p>
          <h1 class="chapter-title">${bi('Sudden Stops y la Ruptura 5D → 2D + 3D', 'Sudden Stops & Breaking the 5D → 2D + 3D Curse')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Un <strong>Sudden Stop</strong> contrae abruptamente el límite de endeudamiento de <code>φ_G = 45%</code> a <code>φ_B = 10%</code> del capital. Ningún rectángulo ingenuo sobrevive ese cierre: se requiere el <strong>corredor diagonal prudencial D_SS(0.10, 0.15, 0.28)</strong>, certificado con <strong>E[τ] ≤ 26.40</strong> y cero default.',
            'A <strong>Sudden Stop</strong> abruptly slashes borrowing capacity from <code>φ_G = 45%</code> to <code>φ_B = 10%</code> of capital. No naive rectangular safe zone survives: only the <strong>prudential diagonal corridor D_SS(0.10, 0.15, 0.28)</strong> certifies escape with <strong>E[τ] ≤ 26.40</strong> and zero default.'
          )}
        </p>
        <div class="callout callout-emerald">
          ${bi(
            '<strong>Teorema 1 (Ruptura 5D → 2D + 3D):</strong> Al introducir la cartera escalar <code>a = K\' + Q·f\'</code>, la verificación Branch-and-Bound deja de explotar en ℝ⁵ y se factoriza exactamente en Etapa 1 (2D en triángulos diádicos) + Etapa 2 (3D con envolvente Φ_j).',
            '<strong>Theorem 1 (5D → 2D + 3D Split):</strong> Introducing post-decision portfolio <code>a = K\' + Q·f\'</code> eliminates ℝ⁵ combinatorial explosion, factoring verification into Stage 1 (2D dyadic triangles) + Stage 2 (3D concave envelope Φ_j).'
          )}
        </div>
        <div class="controls-box">
          <div class="preset-group" id="p3-c4-toggle">
            <button type="button" class="preset-btn" data-ss="0" aria-pressed="true">${bi('Régimen Normal (φ_G = 0.45)', 'Normal Regime (φ_G = 0.45)')}</button>
            <button type="button" class="preset-btn" data-ss="1">${bi('⚡ Activar Sudden Stop (φ_B = 0.10)', '⚡ Trigger Sudden Stop (φ_B = 0.10)')}</button>
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">7/7 [PASS] Rust TCB sin libm &amp; Decimal 50d | Lean 4: 1,825 líneas (6 módulos, 0 sorry)</div>
            ${bi('Caso 3 Markoviano (`global_unconditional`): W &gt; Ψ_def + 1.285 en todo D_SS.', 'Case 3 Markov (`global_unconditional`): W &gt; Ψ_def + 1.285 everywhere on D_SS.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Cierre de Colateral y Corredor Diagonal Seguro D_SS', 'Collateral Snap & Safe Diagonal Corridor D_SS')}</h2>
          <span class="status-badge" id="p3-c4-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p3-c4-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Diagrama de Sudden Stop y corredor seguro', 'Sudden Stop and safe corridor diagram')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Límite Colateral φ', 'Collateral Limit φ')}</div>
            <div class="metric-value tabular-nums" id="p3-c4-m1">45% K</div>
            <div class="metric-sub" id="p3-c4-m1s">${bi('acceso normal', 'normal access')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Cota Doob D_SS', 'D_SS Doob Bound')}</div>
            <div class="metric-value tabular-nums" style="color:var(--emerald)">26.40</div>
            <div class="metric-sub">${bi('incondicional', 'unconditional')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Margen vs. Default', 'Margin vs Default')}</div>
            <div class="metric-value tabular-nums">+1.285</div>
            <div class="metric-sub">W &gt; Ψ_def</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p3-c4-svg');

  function draw() {
    const phi = ssActive ? 0.10 : 0.45;
    const badge = container.querySelector('#p3-c4-badge');
    badge.className = `status-badge ${ssActive ? 'badge-rose' : 'badge-emerald'}`;
    badge.textContent = ssActive
      ? bi('SUDDEN STOP ACTIVO (φ_B = 0.10)', 'SUDDEN STOP ACTIVE (φ_B = 0.10)')
      : bi('Crédito Abierto (φ_G = 0.45)', 'Open Credit (φ_G = 0.45)');

    container.querySelector('#p3-c4-m1').textContent = `${Math.round(phi * 100)}% K`;
    container.querySelector('#p3-c4-m1s').textContent = ssActive ? bi('cierre abrupto', 'abrupt credit freeze') : bi('acceso normal', 'normal access');

    const mapX = (k) => 70 + ((k - 0.08) / 0.22) * 430;
    const mapY = (f) => 35 + ((0.10 - f) / 0.26) * 225;

    const colY1 = mapY(-phi * 0.08);
    const colY2 = mapY(-phi * 0.30);

    svg.innerHTML = `
      <rect x="70" y="35" width="430" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      <!-- Forbidden Collateral Region -->
      <polygon points="70,${colY1.toFixed(1)} 500,${colY2.toFixed(1)} 500,260 70,260" fill="#e11d48" fill-opacity="${ssActive ? '0.24' : '0.12'}"/>
      <line x1="70" y1="${colY1.toFixed(1)}" x2="500" y2="${colY2.toFixed(1)}" stroke="#e11d48" stroke-width="2.6"/>

      <!-- Naive Rectangle (fails under Sudden Stop!) -->
      <rect x="${mapX(0.10)}" y="${mapY(0.08)}" width="${mapX(0.28) - mapX(0.10)}" height="${mapY(-0.08) - mapY(0.08)}" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <text x="${mapX(0.10) + 8}" y="${mapY(-0.072)}" fill="${ssActive ? '#be123c' : '#64748b'}" font-size="9.5" font-weight="700">${ssActive ? bi('✖ Rectángulo ingenuo roto por Sudden Stop', '✖ Naive rectangle broken by Sudden Stop') : bi('Rectángulo ingenuo (vulnerable)', 'Naive rectangle (vulnerable)')}</text>

      <!-- Certified Diagonal Corridor D_SS -->
      <polygon points="${mapX(0.10)},${mapY(0.08)} ${mapX(0.28)},${mapY(0.08)} ${mapX(0.28)},${mapY(-0.028)} ${mapX(0.15)},${mapY(-0.015)} ${mapX(0.10)},${mapY(-0.010)}" fill="#059669" fill-opacity="0.20" stroke="#059669" stroke-width="2.4"/>
      <text x="${mapX(0.19)}" y="${mapY(0.032)}" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">${bi('Corredor Prudencial D_SS (Invulnerable)', 'Prudential Corridor D_SS (Safe)')}</text>

      <!-- f = 0 -->
      <line x1="70" y1="${mapY(0)}" x2="500" y2="${mapY(0)}" stroke="#64748b" stroke-dasharray="3 3"/>
      <text x="495" y="${mapY(0) - 5}" text-anchor="end" fill="#64748b" font-size="9.5">f = 0</text>

      ${[0.10, 0.15, 0.22, 0.28].map((k) => `
        <text x="${mapX(k)}" y="278" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${k.toFixed(2)}</text>
      `).join('')}
      <text x="285" y="295" text-anchor="middle" fill="#334155" font-size="11">${bi('Capital K (b_K = 0.10, K_buf = 0.15, h_K = 0.28)', 'Capital K (b_K = 0.10, K_buf = 0.15, h_K = 0.28)')}</text>
    `;
  }

  container.querySelectorAll('#p3-c4-toggle .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      ssActive = btn.dataset.ss === '1';
      container.querySelectorAll('#p3-c4-toggle .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.ss === '1') === ssActive)));
      draw();
    });
  });

  draw();
  return null;
}
