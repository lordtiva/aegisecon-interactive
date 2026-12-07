import { bi, t } from '../i18n.js';
import { PAPER2_CONSTANTS, PAPER2_POLITICAL } from '../data/papers-data.js';

export const PAPER2_META = {
  tagEs: 'Paper 2 · Instituciones & Red Queen',
  tagEn: 'Paper 2 · Institutions & Red Queen',
  dim: 'd = 1',
  chapters: [
    { shortEs: 'Curva en U Institucional', shortEn: 'Institutional U-Curve' },
    { shortEs: 'Fragmentación N_f', shortEn: 'Fragmentation N_f' },
    { shortEs: 'Volatilidad Política', shortEn: 'Political Volatility' },
    { shortEs: 'Dinámica Red Queen', shortEn: 'Red Queen Dynamics' },
  ],
};

export function renderPaper2Chapter(container, chapterIdx) {
  if (chapterIdx === 0) return renderCh1UCurve(container);
  if (chapterIdx === 1) return renderCh2Fragmentation(container);
  if (chapterIdx === 2) return renderCh3Political(container);
  return renderCh4RedQueen(container);
}

function calcAe(tauP, tauU, nf = 1) {
  const net = 1 - tauP - tauU;
  if (tauP <= 0 || net <= 0) return 0;
  return PAPER2_CONSTANTS.A0 * Math.pow(tauP, PAPER2_CONSTANTS.alpha) * net * Math.pow(nf, -0.5);
}

/* --------------------------------------------------------------------------
   Chapter 2.1: Institutional U-Curve (tau_p, tau_u) & 53.9x Atlas
   -------------------------------------------------------------------------- */
function renderCh1UCurve(container) {
  let tauP = 0.20;
  let tauU = 0.00;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 2 · ${bi('Capítulo 1 de 4', 'Chapter 1 of 4')}</p>
          <h1 class="chapter-title">${bi('La Curva en U Institucional: Ni Ajuste Ciego ni Estado Confiscatorio', 'The Institutional U-Curve: Neither Blind Cuts nor Confiscatory State')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'El gasto productivo en infraestructura (<strong>τ_p</strong>) eleva la productividad, pero los impuestos excesivos y la burocracia improductiva (<strong>τ_u</strong>) confiscan el ahorro. El umbral de Skiba adopta una <strong>Curva en U</strong> con mínimo exacto en <strong>τ_p* = 0.20(1 − τ_u)</strong>.',
            'Productive public infrastructure (<strong>τ_p</strong>) lifts productivity, while excessive taxation and unproductive bureaucracy (<strong>τ_u</strong>) drain savings. The Skiba threshold traces a strict <strong>U-Curve</strong> minimized at <strong>τ_p* = 0.20(1 − τ_u)</strong>.'
          )}
        </p>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p2-tp">${bi('Infraestructura productiva (τ_p)', 'Productive infrastructure (τ_p)')}</label>
              <span class="control-val tabular-nums" id="p2-tp-val">20%</span>
            </div>
            <input id="p2-tp" type="range" min="0.01" max="0.80" step="0.01" value="${tauP}" />
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p2-tu">${bi('Burocracia improductiva (τ_u)', 'Unproductive bureaucracy (τ_u)')}</label>
              <span class="control-val tabular-nums" id="p2-tu-val">0%</span>
            </div>
            <input id="p2-tu" type="range" min="0.00" max="0.55" step="0.01" value="${tauU}" />
          </div>
          <div class="preset-group">
            <button type="button" class="preset-btn" data-tp="0.20" data-tu="0.00">${bi('Óptimo Barro', 'Barro Optimum')}</button>
            <button type="button" class="preset-btn" data-tp="0.02" data-tu="0.00">${bi('Déficit Infra.', 'Infra. Deficit')}</button>
            <button type="button" class="preset-btn" data-tp="0.20" data-tu="0.35">${bi('Alta Burocracia', 'High Bureaucracy')}</button>
            <button type="button" class="preset-btn" data-tp="0.72" data-tu="0.15">${bi('Colapso Silla-Nodo', 'Saddle-Node Collapse')}</button>
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">A_e(τ_p, τ_u) = 1.45 · τ_p^0.25 · (1 − τ_p − τ_u),   S_env = 0.0008 / A_e²</div>
            ${bi('Teorema 1 en Lean 4 (<code>InstitutionalBellman</code>). El atlas CEGIS-LP de 63 bandas expande <strong>53.93×</strong> el área certificada (A_e ∈ [0.385, 0.780]).', 'Theorem 1 in Lean 4 (<code>InstitutionalBellman</code>). The 63-band CEGIS-LP atlas expands certified policy area by <strong>53.93×</strong> (A_e ∈ [0.385, 0.780]).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Umbral de Skiba S(τ_p; τ_u) y Zona Certificada 53.9×', 'Skiba Threshold S(τ_p; τ_u) & 53.9× Certified Zone')}</h2>
          <span class="status-badge" id="p2-c1-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p2-c1-svg" viewBox="0 0 560 310" role="img" aria-label="${bi('Curva en U Institucional', 'Institutional U-Curve')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Productividad A_e', 'Effective TFP A_e')}</div>
            <div class="metric-value tabular-nums" id="p2-c1-m1">0.776</div>
            <div class="metric-sub">${bi('certificado ≥ 0.385', 'certified ≥ 0.385')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Umbral Skiba S', 'Skiba Threshold S')}</div>
            <div class="metric-value tabular-nums" id="p2-c1-m2">0.00150</div>
            <div class="metric-sub" id="p2-c1-m2s">1.0× ${bi('mínimo', 'minimum')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Óptimo τ_p*(τ_u)', 'Optimum τ_p*(τ_u)')}</div>
            <div class="metric-value tabular-nums" id="p2-c1-m3">20.0%</div>
            <div class="metric-sub">${bi('mínimo de la U', 'U-curve trough')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p2-c1-svg');
  const tpEl = container.querySelector('#p2-tp');
  const tuEl = container.querySelector('#p2-tu');

  function draw() {
    // Clamp so tauP + tauU < 0.98
    if (tauP + tauU > 0.97) {
      tauP = Math.max(0.01, 0.97 - tauU);
      tpEl.value = tauP.toFixed(2);
    }
    container.querySelector('#p2-tp-val').textContent = `${Math.round(tauP * 100)}%`;
    container.querySelector('#p2-tu-val').textContent = `${Math.round(tauU * 100)}%`;

    const ae = calcAe(tauP, tauU, 1);
    const sVal = ae > PAPER2_CONSTANTS.aSN ? (0.0008 / (ae * ae)) * 1.125 : Infinity;
    const tpOpt = 0.20 * (1 - tauU);

    const badge = container.querySelector('#p2-c1-badge');
    if (ae >= PAPER2_CONSTANTS.aCertMin) {
      badge.className = 'status-badge badge-emerald';
      badge.textContent = bi('Certificado CEGIS-LP (Atlas 53.9×)', 'CEGIS-LP Certified (53.9× Atlas)');
    } else if (ae > PAPER2_CONSTANTS.aSN) {
      badge.className = 'status-badge badge-amber';
      badge.textContent = bi('Zona Frágil (Trampa Alta)', 'Fragile Zone (High Trap)');
    } else {
      badge.className = 'status-badge badge-rose';
      badge.textContent = bi('Colapso Silla-Nodo (Sin Equilibrio)', 'Saddle-Node Collapse (No Eq.)');
    }

    container.querySelector('#p2-c1-m1').textContent = ae.toFixed(4);
    container.querySelector('#p2-c1-m2').textContent = Number.isFinite(sVal) ? sVal.toFixed(5) : '∞';
    container.querySelector('#p2-c1-m2s').textContent = Number.isFinite(sVal)
      ? `${(sVal / 0.001498).toFixed(1)}× ${bi('mínimo', 'minimum')}`
      : bi('extinción total', 'total extinction');
    container.querySelector('#p2-c1-m3').textContent = `${(tpOpt * 100).toFixed(1)}%`;

    const mapX = (tp) => 65 + (tp / 0.85) * 445;
    const maxS = 0.025;
    const mapY = (s) => 35 + (1 - Math.min(s, maxS) / maxS) * 225;

    const curvePts = [];
    const basePts = [];
    for (let i = 1; i <= 80; i++) {
      const p = 0.008 + (i / 80) * 0.82;
      const a0 = calcAe(p, 0, 1);
      if (a0 > PAPER2_CONSTANTS.aSN) {
        const s0 = (0.0008 / (a0 * a0)) * 1.125;
        if (s0 <= maxS) basePts.push(`${mapX(p).toFixed(1)},${mapY(s0).toFixed(1)}`);
      }
      if (p + tauU < 0.98) {
        const a1 = calcAe(p, tauU, 1);
        if (a1 > PAPER2_CONSTANTS.aSN) {
          const s1 = (0.0008 / (a1 * a1)) * 1.125;
          if (s1 <= maxS) curvePts.push(`${mapX(p).toFixed(1)},${mapY(s1).toFixed(1)}`);
        }
      }
    }

    const certY = mapY((0.0008 / (0.385 * 0.385)) * 1.125);
    const dotX = mapX(tauP);
    const dotY = Number.isFinite(sVal) ? mapY(sVal) : 38;
    const dotColor = ae >= 0.385 ? '#059669' : ae > PAPER2_CONSTANTS.aSN ? '#d97706' : '#e11d48';

    svg.innerHTML = `
      <rect x="65" y="35" width="445" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      <!-- Certified Atlas Band -->
      <rect x="65" y="${certY}" width="445" height="${260 - certY}" fill="#059669" fill-opacity="0.09"/>
      <line x1="65" y1="${certY}" x2="510" y2="${certY}" stroke="#059669" stroke-dasharray="5 4"/>
      <text x="504" y="${certY - 6}" text-anchor="end" fill="#047857" font-size="10" font-weight="700">${bi('Banda Certificada 63× (A_e ≥ 0.385)', '63-Band Certified Zone (A_e ≥ 0.385)')}</text>

      <!-- Reference U-curve tau_u = 0 -->
      <polyline points="${basePts.join(' ')}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 4"/>
      <!-- Active U-curve -->
      <polyline points="${curvePts.join(' ')}" fill="none" stroke="#0f294a" stroke-width="2.8"/>

      <!-- Optimum marker -->
      <line x1="${mapX(tpOpt)}" y1="35" x2="${mapX(tpOpt)}" y2="260" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3 3"/>
      <text x="${mapX(tpOpt)}" y="27" text-anchor="middle" fill="#4f46e5" font-size="10" font-weight="700">τ_p* = ${(tpOpt * 100).toFixed(0)}%</text>

      <!-- Active dot -->
      <circle cx="${dotX}" cy="${dotY}" r="7.5" fill="${dotColor}" stroke="#fff" stroke-width="2.5"/>

      ${[0.1, 0.2, 0.4, 0.6, 0.8].map((p) => `
        <text x="${mapX(p)}" y="280" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${Math.round(p * 100)}%</text>
      `).join('')}
      <text x="287" y="298" text-anchor="middle" fill="#334155" font-size="11">${bi('Alícuota de infraestructura productiva τ_p', 'Productive infrastructure tax rate τ_p')}</text>
    `;
  }

  tpEl.addEventListener('input', () => { tauP = Number.parseFloat(tpEl.value); draw(); });
  tuEl.addEventListener('input', () => { tauU = Number.parseFloat(tuEl.value); draw(); });
  container.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tauP = Number.parseFloat(btn.dataset.tp);
      tauU = Number.parseFloat(btn.dataset.tu);
      tpEl.value = tauP;
      tuEl.value = tauU;
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 2.2: Hidden Tax of Firm Fragmentation (N_f <-> tau_u^eq)
   -------------------------------------------------------------------------- */
function renderCh2Fragmentation(container) {
  let nf = 4;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 2 · ${bi('Capítulo 2 de 4', 'Chapter 2 of 4')}</p>
          <h1 class="chapter-title">${bi('El Impuesto Oculto de la Fragmentación Empresarial', 'The Hidden Tax of Firm Fragmentation')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Las regulaciones laborales o tributarias que penalizan el tamaño fuerzan a dividir una firma integrada en <strong>N_f</strong> establecimientos pequeños. Bajo rendimientos crecientes (θ = 3/2), eso actúa <strong>exactamente igual que un impuesto burocrático improductivo</strong>.',
            'Size-dependent labor or tax rules force an integrated firm to split into <strong>N_f</strong> small units. Under increasing returns (θ = 3/2), this acts <strong>identically to an unproductive bureaucratic tax</strong>.'
          )}
        </p>
        <div class="callout callout-amber">
          ${bi(
            '<strong>Isomorfismo Exacto (Proposición 1):</strong> Con τ_p = 20%, fragmentar en <strong>N_f = 4</strong> unidades equivale exactamente a una burocracia del <strong>40% del PIB</strong>. A partir de <strong>N_f = 56.69</strong> el equilibrio próspero se extingue.',
            '<strong>Exact Isomorphism (Proposition 1):</strong> At τ_p = 20%, splitting into <strong>N_f = 4</strong> units equals an unproductive bureaucracy of <strong>40% of GDP</strong>. Above <strong>N_f = 56.69</strong>, the prosperous equilibrium vanishes.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p2-nf">${bi('Número de fragmentos empresariales (N_f)', 'Number of firm fragments (N_f)')}</label>
              <span class="control-val tabular-nums" id="p2-nf-val">4</span>
            </div>
            <input id="p2-nf" type="range" min="1" max="60" step="1" value="${nf}" />
          </div>
          <div class="preset-group">
            <button type="button" class="preset-btn" data-nf="1">${bi('Integrada (1)', 'Integrated (1)')}</button>
            <button type="button" class="preset-btn" data-nf="4">N_f = 4 (40%)</button>
            <button type="button" class="preset-btn" data-nf="16">N_f = 16 (60%)</button>
            <button type="button" class="preset-btn" data-nf="57">${bi('Colapso (57)', 'Collapse (57)')}</button>
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">τ_u^eq(N_f; τ_p) = (1 − τ_p)(1 − N_f^−0.5),   N_f^max,cert = 4.06,   N_f,* = 56.69</div>
            ${bi('Formalizado en Lean 4 (<code>fragmentation_bureaucracy_isomorphism</code>, <code>tauUEquiv_four_harmonic</code>).', 'Mechanized in Lean 4 (<code>fragmentation_bureaucracy_isomorphism</code>, <code>tauUEquiv_four_harmonic</code>).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Pérdida de Escala Visual y Equivalente Burocrático', 'Visual Scale Loss & Bureaucratic Equivalent')}</h2>
          <span class="status-badge" id="p2-c2-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p2-c2-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Diagrama de fragmentación empresarial', 'Firm fragmentation diagram')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Burocracia Equiv. τ_u^eq', 'Equiv. Bureaucracy τ_u^eq')}</div>
            <div class="metric-value tabular-nums" id="p2-c2-m1">40.0%</div>
            <div class="metric-sub">${bi('con τ_p = 20%', 'at τ_p = 20%')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Escala Retenida', 'Retained Scale')}</div>
            <div class="metric-value tabular-nums" id="p2-c2-m2">50.0%</div>
            <div class="metric-sub">N_f^(−0.5)</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Productividad A_e', 'Effective TFP A_e')}</div>
            <div class="metric-value tabular-nums" id="p2-c2-m3">0.3879</div>
            <div class="metric-sub">${bi('límite cert: 0.385', 'cert. floor: 0.385')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p2-c2-svg');
  const slider = container.querySelector('#p2-nf');

  function draw() {
    container.querySelector('#p2-nf-val').textContent = `${nf}`;
    const scale = Math.pow(nf, -0.5);
    const tauUeq = 0.80 * (1 - scale);
    const ae = PAPER2_CONSTANTS.aPeak * scale;

    const badge = container.querySelector('#p2-c2-badge');
    if (nf <= 4) {
      badge.className = 'status-badge badge-emerald';
      badge.textContent = bi('Corredor Certificado (N_f ≤ 4.06)', 'Certified Corridor (N_f ≤ 4.06)');
    } else if (nf < 57) {
      badge.className = 'status-badge badge-amber';
      badge.textContent = bi('Alta Pérdida de Escala', 'Severe Scale Loss');
    } else {
      badge.className = 'status-badge badge-rose';
      badge.textContent = bi('Extinción Maxwell (N_f > 56.69)', 'Maxwell Extinction (N_f > 56.69)');
    }

    container.querySelector('#p2-c2-m1').textContent = `${(tauUeq * 100).toFixed(1)}%`;
    container.querySelector('#p2-c2-m2').textContent = `${(scale * 100).toFixed(1)}%`;
    container.querySelector('#p2-c2-m3').textContent = ae.toFixed(4);

    // Draw visual grid of N_f blocks on left, equivalent tax bar on right
    const cols = Math.ceil(Math.sqrt(nf));
    const rows = Math.ceil(nf / cols);
    const boxSize = 180;
    const gap = Math.max(2, 10 - cols);
    const cellW = (boxSize - gap * (cols - 1)) / cols;
    const cellH = (boxSize - gap * (rows - 1)) / rows;
    const blockColor = nf <= 4 ? '#059669' : nf < 57 ? '#d97706' : '#e11d48';

    let blocks = '';
    for (let i = 0; i < nf; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = 45 + c * (cellW + gap);
      const y = 62 + r * (cellH + gap);
      blocks += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(2, cellW).toFixed(1)}" height="${Math.max(2, cellH).toFixed(1)}" rx="${Math.min(6, cellW / 4).toFixed(1)}" fill="${blockColor}" fill-opacity="0.85"/>`;
    }

    // Right side bar: Total 100% = 20% infra + tauUeq lost to fragmentation + remaining net private
    const barX = 330;
    const barW = 175;
    const hTotal = 180;
    const hInfra = 0.20 * hTotal;
    const hLost = tauUeq * hTotal;
    const hNet = (0.80 - tauUeq) * hTotal;

    svg.innerHTML = `
      <text x="135" y="42" text-anchor="middle" fill="#0f294a" font-size="12" font-weight="700">${bi(`Estructura Productiva (${nf} unid.)`, `Firm Structure (${nf} units)`)}</text>
      <rect x="37" y="54" width="196" height="196" rx="12" fill="#f8fafc" stroke="#dfe5ee"/>
      ${blocks}
      <text x="135" y="274" text-anchor="middle" fill="#64748b" font-size="10.5">${bi('Mismo K y L divididos en fragmentos', 'Same K & L split across fragments')}</text>

      <!-- Equivalence Arrow -->
      <text x="278" y="158" text-anchor="middle" fill="#0f294a" font-size="22" font-weight="700">⇔</text>

      <!-- Equivalent Fiscal Bar -->
      <text x="${barX + barW / 2}" y="42" text-anchor="middle" fill="#0f294a" font-size="12" font-weight="700">${bi('Equivalente Fiscal Exacto', 'Exact Fiscal Equivalent')}</text>
      <rect x="${barX}" y="62" width="${barW}" height="${hInfra.toFixed(1)}" fill="#1e4273"/>
      <text x="${barX + barW / 2}" y="${62 + hInfra / 2 + 4}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">τ_p = 20%</text>

      <rect x="${barX}" y="${(62 + hInfra).toFixed(1)}" width="${barW}" height="${hLost.toFixed(1)}" fill="#e11d48" fill-opacity="0.85"/>
      ${hLost > 18 ? `<text x="${barX + barW / 2}" y="${(62 + hInfra + hLost / 2 + 4).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">${bi('Pérdida', 'Loss')} ${(tauUeq * 100).toFixed(1)}%</text>` : ''}

      <rect x="${barX}" y="${(62 + hInfra + hLost).toFixed(1)}" width="${barW}" height="${hNet.toFixed(1)}" fill="#059669" fill-opacity="0.85"/>
      ${hNet > 18 ? `<text x="${barX + barW / 2}" y="${(62 + hInfra + hLost + hNet / 2 + 4).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">${bi('Neto', 'Net')} ${((0.80 - tauUeq) * 100).toFixed(1)}%</text>` : ''}
      <text x="${barX + barW / 2}" y="274" text-anchor="middle" fill="#64748b" font-size="10.5">${bi('Idéntica función valor V(K)', 'Identical value function V(K)')}</text>
    `;
  }

  slider.addEventListener('input', () => { nf = Number.parseInt(slider.value, 10); draw(); });
  container.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      nf = Number.parseInt(btn.dataset.nf, 10);
      slider.value = nf;
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 2.3: Political Volatility & Precautionary Flight to Safety
   -------------------------------------------------------------------------- */
function renderCh3Political(container) {
  let idx = 2; // p_rev = 10%

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 2 · ${bi('Capítulo 3 de 4', 'Chapter 3 of 4')}</p>
          <h1 class="chapter-title">${bi('Volatilidad Política y Huida Precautoria hacia la Seguridad', 'Political Volatility & Precautionary Flight to Safety')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Cuando una economía reformista (<em>A_G = 0.776</em>) enfrenta riesgo <strong>p_rev</strong> de revertir hacia un régimen populista/adverso (<em>A_B = 0.45</em>), ocurre un fenómeno contraintuitivo en economía cerrada:',
            'When a reformist economy (<em>A_G = 0.776</em>) faces probability <strong>p_rev</strong> of reverting to an adverse regime (<em>A_B = 0.45</em>), a counter-intuitive effect emerges in a closed economy:'
          )}
        </p>
        <div class="callout callout-emerald">
          ${bi(
            '<strong>Aceleración Preventiva:</strong> Al subir el riesgo de reversión de 2% a 18%, el tiempo óptimo de escape VFI <strong>cae de 3.483 a 3.444 períodos</strong>. Acumular capital rápido en buenos tiempos actúa como un seguro real antes de que llegue el giro político.',
            '<strong>Preventive Acceleration:</strong> As reversal risk rises from 2% to 18%, optimal VFI escape time <strong>drops from 3.483 to 3.444 periods</strong>. Building capital fast in good times acts as real insurance before a political reversal hits.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p2-prev">${bi('Probabilidad de reversión política (p_rev)', 'Political reversal probability (p_rev)')}</label>
              <span class="control-val tabular-nums" id="p2-prev-val">10%</span>
            </div>
            <input id="p2-prev" type="range" min="0" max="${PAPER2_POLITICAL.length - 1}" step="1" value="${idx}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">M_pol = [0.10, 0.18),  7/7 parejas (B_G, B_B) certificadas,  sup E[τ] ∈ [20.82, 25.52]</div>
            ${bi('Proposición 4 del Paper 2 (Tabla 4).', 'Proposition 4 of Paper 2 (Table 4).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Divergencia: Tiempo Óptimo VFI (Baja) vs. Cota de Doob (Sube)', 'Divergence: VFI Escape Time (Falls) vs. Doob Bound (Rises)')}</h2>
          <span class="status-badge badge-emerald">7/7 PASS</span>
        </div>
        <div class="svg-frame">
          <svg id="p2-c3-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Gráfico de volatilidad política', 'Political volatility chart')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Escape Óptimo VFI', 'Optimal VFI Escape')}</div>
            <div class="metric-value tabular-nums" id="p2-c3-m1" style="color:var(--emerald)">3.461</div>
            <div class="metric-sub">${bi('períodos (baja con p_rev)', 'periods (falls w/ p_rev)')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Cota Certificada Doob', 'Certified Doob Bound')}</div>
            <div class="metric-value tabular-nums" id="p2-c3-m2">23.51</div>
            <div class="metric-sub">${bi('garantía uniforme', 'uniform guarantee')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Umbral Skiba S_G', 'Skiba Threshold S_G')}</div>
            <div class="metric-value tabular-nums" id="p2-c3-m3">0.00157</div>
            <div class="metric-sub">p_ref = 1/3</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p2-c3-svg');
  const slider = container.querySelector('#p2-prev');

  function draw() {
    const row = PAPER2_POLITICAL[idx];
    container.querySelector('#p2-prev-val').textContent = `${row.pRev}%`;
    container.querySelector('#p2-c3-m1').textContent = row.vfi.toFixed(3);
    container.querySelector('#p2-c3-m2').textContent = row.doob.toFixed(2);
    container.querySelector('#p2-c3-m3').textContent = row.sG.toFixed(5);

    const mapX = (p) => 80 + ((p - 2) / 16) * 410;
    const mapYvfi = (v) => 45 + ((3.49 - v) / 0.055) * 195;
    const mapYdoob = (d) => 45 + ((24.3 - d) / 1.6) * 195;

    const vfiPts = PAPER2_POLITICAL.map((r) => `${mapX(r.pRev).toFixed(1)},${mapYvfi(r.vfi).toFixed(1)}`).join(' ');
    const doobPts = PAPER2_POLITICAL.map((r) => `${mapX(r.pRev).toFixed(1)},${mapYdoob(r.doob).toFixed(1)}`).join(' ');
    const cx = mapX(row.pRev);

    svg.innerHTML = `
      <rect x="80" y="40" width="410" height="205" fill="#f8fafc" stroke="#dfe5ee"/>
      <polyline points="${vfiPts}" fill="none" stroke="#059669" stroke-width="3"/>
      <polyline points="${doobPts}" fill="none" stroke="#0f294a" stroke-width="2.6" stroke-dasharray="6 4"/>

      <line x1="${cx}" y1="40" x2="${cx}" y2="245" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 3"/>
      <circle cx="${cx}" cy="${mapYvfi(row.vfi)}" r="7" fill="#059669" stroke="#fff" stroke-width="2.2"/>
      <circle cx="${cx}" cy="${mapYdoob(row.doob)}" r="6.5" fill="#0f294a" stroke="#fff" stroke-width="2.2"/>

      <text x="95" y="65" fill="#047857" font-size="11" font-weight="700">● E_VFI[τ_H] (${bi('baja: 3.483 → 3.444', 'falls: 3.483 → 3.444')})</text>
      <text x="95" y="84" fill="#0f294a" font-size="11" font-weight="700">--- sup E[τ]_Doob (${bi('sube: 22.94 → 24.05', 'rises: 22.94 → 24.05')})</text>

      ${PAPER2_POLITICAL.map((r) => `
        <text x="${mapX(r.pRev)}" y="266" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">${r.pRev}%</text>
      `).join('')}
      <text x="285" y="286" text-anchor="middle" fill="#334155" font-size="11">${bi('Riesgo de reversión política p_rev', 'Political reversal risk p_rev')}</text>
    `;
  }

  slider.addEventListener('input', () => { idx = Number.parseInt(slider.value, 10); draw(); });
  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 2.4: Red Queen Dynamics (Animated Global Tech Wave)
   -------------------------------------------------------------------------- */
function renderCh4RedQueen(container) {
  let waveG = 5; // 3, 5, 7%
  let tStep = 12;
  let playing = false;
  let timer = null;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 2 · ${bi('Capítulo 4 de 4', 'Chapter 4 of 4')}</p>
          <h1 class="chapter-title">${bi('La Paradoja «Red Queen»: Correr para No Quedarse Atrás', 'The Red Queen Paradox: Running Just to Stay in Place')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'Cuando la frontera tecnológica mundial avanza a tasa <strong>g_ω</strong>, el capital normalizado <strong>K̂_t = K_t / E_t</strong> sufre obsolescencia relativa. Una economía con alta burocracia (τ_u = 55%) sobrevive en calma (g_L = 2%), pero <strong>cae en la trampa cuando estalla una ola tecnológica</strong>.',
            'When the global tech frontier advances at rate <strong>g_ω</strong>, normalized capital <strong>K̂_t = K_t / E_t</strong> suffers relative obsolescence. A high-bureaucracy economy (τ_u = 55%) survives in calm times (g_L = 2%), but <strong>falls into the trap when a tech wave hits</strong>.'
          )}
        </p>
        <div class="callout callout-rose" id="p2-c4-callout">
          ${bi(
            '<strong>Colapso Homotético Exacto (Teorema 2):</strong> El problema 2D (K, E) colapsa a 1D con parámetros efectivos <code>Ã = A_e/(1+g)</code> y <code>q̃ = q/(1+g)</code>. La economía reformada (τ_u ≤ 30%) certifica 9/9 regímenes.',
            '<strong>Exact Homothetic Collapse (Theorem 2):</strong> The 2D (K, E) problem collapses to 1D with effective parameters <code>Ã = A_e/(1+g)</code> and <code>q̃ = q/(1+g)</code>. Reformed economies (τ_u ≤ 30%) certify 9/9 regimes.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-head">
            <span>${bi('Intensidad de la ola tecnológica (g_H)', 'Tech wave intensity (g_H)')}</span>
          </div>
          <div class="preset-group" id="p2-c4-waves">
            <button type="button" class="preset-btn" data-g="3">g_H = 3%</button>
            <button type="button" class="preset-btn" data-g="5" aria-pressed="true">g_H = 5%</button>
            <button type="button" class="preset-btn" data-g="7">g_H = 7%</button>
            <button type="button" class="preset-btn" id="p2-c4-play">▶ ${bi('Animar', 'Play')}</button>
          </div>
          <div class="control-row">
            <div class="control-head">
              <label for="p2-c4-time">${bi('Horizonte temporal (t)', 'Time horizon (t)')}</label>
              <span class="control-val tabular-nums" id="p2-c4-tval">t = 12</span>
            </div>
            <input id="p2-c4-time" type="range" min="0" max="24" step="1" value="${tStep}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">Ã_ω = A_e / (1 + g_ω),   q̃_ω = q / (1 + g_ω),   9/9 regímenes certificados (80/80 total)</div>
            ${bi('Formalizado en Lean 4 (Teorema 2, error Bellman 5.68×10⁻¹⁴). Arranque K̂₀ = 0.034.', 'Mechanized in Lean 4 (Theorem 2, Bellman error 5.68×10⁻¹⁴). Starting point K̂₀ = 0.034.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Trayectoria de Capital Relativo K̂_t = K_t / E_t (desde K̂₀ = 0.034)', 'Relative Capital Path K̂_t = K_t / E_t (from K̂₀ = 0.034)')}</h2>
          <span class="status-badge badge-emerald">9/9 ${bi('Certificados', 'Certified')}</span>
        </div>
        <div class="svg-frame">
          <svg id="p2-c4-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Simulación dinámica Red Queen', 'Red Queen dynamics simulation')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Reformada (τ_u = 20%)', 'Reformed (τ_u = 20%)')}</div>
            <div class="metric-value tabular-nums" id="p2-c4-m1" style="color:var(--emerald)">0.195</div>
            <div class="metric-sub">${bi('escapa la ola', 'escapes wave')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Sin Reforma (τ_u = 55%)', 'Unreformed (τ_u = 55%)')}</div>
            <div class="metric-value tabular-nums" id="p2-c4-m2" style="color:var(--rose)">0.011</div>
            <div class="metric-sub">${bi('atrapada por la ola', 'trapped by wave')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Cota Doob (τ_u ≤ 30%)', 'Doob Bound (τ_u ≤ 30%)')}</div>
            <div class="metric-value tabular-nums" id="p2-c4-m3">15.3–31.8</div>
            <div class="metric-sub">${bi('períodos', 'periods')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p2-c4-svg');
  const timeSlider = container.querySelector('#p2-c4-time');
  const playBtn = container.querySelector('#p2-c4-play');

  function getSeries(g) {
    const reformed = [];
    const unreformed = [];
    let kRef = 0.034;
    let kUnr = 0.034;
    for (let t = 0; t <= 24; t++) {
      reformed.push(kRef);
      unreformed.push(kUnr);
      const isWave = t >= 5 && t <= 15;
      const drag = isWave ? g / 100 : 0.02;
      kRef = Math.min(0.24, kRef + (0.019 - drag * 0.14) * (1 - kRef / 0.28));
      if (isWave) {
        kUnr = Math.max(0.004, kUnr * (1 - 0.06 - (g - 2) * 0.025));
      } else {
        kUnr = kUnr > 0.025 ? kUnr + 0.0028 : Math.max(0.003, kUnr * 0.94);
      }
    }
    return { reformed, unreformed };
  }

  function draw() {
    container.querySelector('#p2-c4-tval').textContent = `t = ${tStep}`;
    const { reformed, unreformed } = getSeries(waveG);
    container.querySelector('#p2-c4-m1').textContent = reformed[tStep].toFixed(3);
    container.querySelector('#p2-c4-m2').textContent = unreformed[tStep].toFixed(3);

    const mapX = (t) => 65 + (t / 24) * 445;
    const mapY = (k) => 35 + (1 - k / 0.26) * 225;

    const refPts = reformed.slice(0, tStep + 1).map((k, i) => `${mapX(i).toFixed(1)},${mapY(k).toFixed(1)}`).join(' ');
    const unrPts = unreformed.slice(0, tStep + 1).map((k, i) => `${mapX(i).toFixed(1)},${mapY(k).toFixed(1)}`).join(' ');

    const wStart = mapX(5);
    const wEnd = mapX(15);

    svg.innerHTML = `
      <rect x="65" y="35" width="445" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      <!-- Tech Wave Band -->
      <rect x="${wStart}" y="35" width="${wEnd - wStart}" height="225" fill="#d97706" fill-opacity="0.10"/>
      <text x="${(wStart + wEnd) / 2}" y="52" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">${bi(`Ola Tecnológica g_H = ${waveG}%`, `Tech Wave g_H = ${waveG}%`)}</text>

      <!-- Safe line h_pol = 0.18 -->
      <line x1="65" y1="${mapY(0.18)}" x2="510" y2="${mapY(0.18)}" stroke="#059669" stroke-dasharray="5 4"/>
      <text x="504" y="${mapY(0.18) - 6}" text-anchor="end" fill="#047857" font-size="10" font-weight="700">h_pol = 0.18</text>

      <polyline points="${refPts}" fill="none" stroke="#059669" stroke-width="3"/>
      <polyline points="${unrPts}" fill="none" stroke="#e11d48" stroke-width="3"/>

      <circle cx="${mapX(tStep)}" cy="${mapY(reformed[tStep])}" r="6.5" fill="#059669" stroke="#fff" stroke-width="2"/>
      <circle cx="${mapX(tStep)}" cy="${mapY(unreformed[tStep])}" r="6.5" fill="#e11d48" stroke="#fff" stroke-width="2"/>

      <text x="80" y="75" fill="#047857" font-size="10.5" font-weight="700">● ${bi('Reformada (τ_u = 20%)', 'Reformed (τ_u = 20%)')}</text>
      <text x="80" y="93" fill="#be123c" font-size="10.5" font-weight="700">● ${bi('Burocrática (τ_u = 55%)', 'Bureaucratic (τ_u = 55%)')}</text>

      ${[0, 6, 12, 18, 24].map((t) => `
        <text x="${mapX(t)}" y="278" text-anchor="middle" fill="#64748b" font-size="10.5" font-family="JetBrains Mono">t=${t}</text>
      `).join('')}
    `;
  }

  function stopAnim() {
    playing = false;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (playBtn) playBtn.textContent = `▶ ${bi('Animar', 'Play')}`;
  }

  playBtn.addEventListener('click', () => {
    if (playing) {
      stopAnim();
      return;
    }
    playing = true;
    playBtn.textContent = `⏸ ${bi('Pausar', 'Pause')}`;
    if (tStep >= 24) tStep = 0;
    timer = setInterval(() => {
      tStep = (tStep + 1) % 25;
      timeSlider.value = tStep;
      draw();
      if (tStep === 24) stopAnim();
    }, 220);
  });

  timeSlider.addEventListener('input', () => {
    stopAnim();
    tStep = Number.parseInt(timeSlider.value, 10);
    draw();
  });

  container.querySelectorAll('#p2-c4-waves .preset-btn[data-g]').forEach((btn) => {
    btn.addEventListener('click', () => {
      waveG = Number.parseInt(btn.dataset.g, 10);
      container.querySelectorAll('#p2-c4-waves .preset-btn[data-g]').forEach((b) => {
        b.setAttribute('aria-pressed', String(Number.parseInt(b.dataset.g, 10) === waveG));
      });
      draw();
    });
  });

  draw();
  return stopAnim;
}
