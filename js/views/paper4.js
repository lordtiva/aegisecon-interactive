import { bi, t } from '../i18n.js';
import {
  PAPER4_BACKTEST,
  PAPER4_ARGENTINA,
  PAPER4_CEPO_SWEEP,
} from '../data/papers-data.js';

export const PAPER4_META = {
  tagEs: 'Paper 4 · Riesgo Soberano',
  tagEn: 'Paper 4 · Sovereign Risk',
  dim: 'd = 2 · v1.6',
  chapters: [
    { shortEs: 'Valle de la Muerte', shortEn: 'Valley of Death' },
    { shortEs: 'Salida del Cepo', shortEn: 'FX Controls Exit' },
    { shortEs: 'Backtest 18 Países', shortEn: '18-Country Backtest' },
    { shortEs: 'Argentina & Suite 13/13', shortEn: 'Argentina & 13/13 Suite' },
  ],
};

export function renderPaper4Chapter(container, chapterIdx) {
  if (chapterIdx === 0) return renderCh1Valley(container);
  if (chapterIdx === 1) return renderCh2Cepo(container);
  if (chapterIdx === 2) return renderCh3Backtest(container);
  return renderCh4Argentina(container);
}

/* --------------------------------------------------------------------------
   Chapter 4.1: Reform Valley of Death (Shock vs. Gradualism & Radius r*)
   -------------------------------------------------------------------------- */
function renderCh1Valley(container) {
  let radius = 0.50;

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 4 · ${bi('Capítulo 1 de 4', 'Chapter 1 of 4')}</p>
          <h1 class="chapter-title">${bi('El Valle de la Muerte de las Reformas: Shock vs. Gradualismo', 'The Reform Valley of Death: Shock vs. Gradualism')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'En <code>AegisEcon v1.6</code>, las probabilidades de crisis dejan de ser exógenas: cuando la austeridad comprime el consumo (<code>c ≤ c₁</code>) o las reservas caen bajo la frontera <strong>f_ARA(K)</strong>, el riesgo de reversión política y <em>sudden stop</em> salta endógenamente.',
            'In <code>AegisEcon v1.6</code>, crisis probabilities become endogenous: when austerity compresses consumption (<code>c ≤ c₁</code>) or reserves fall below the <strong>f_ARA(K)</strong> line, political reversal and <em>sudden stop</em> risk jump endogenously.'
          )}
        </p>
        <div class="callout callout-amber">
          ${bi(
            '<strong>Umbral de Consolidación K_consol:</strong> Por debajo de <em>K_consol</em>, incluso si las reservas superan <em>f_ARA</em>, la política óptima mantiene disciplina fiscal hasta acumular suficiente capital físico para no recaer.',
            '<strong>Consolidation Threshold K_consol:</strong> Below <em>K_consol</em>, even when reserves exceed <em>f_ARA</em>, optimal policy sustains austerity until enough physical capital is built to avoid relapse.'
          )}
        </div>
        <div class="controls-box">
          <div class="control-row">
            <div class="control-head">
              <label for="p4-rad">${bi('Radio de Robustez Paramétrica (r → caja 90% IC)', 'Parametric Robustness Radius (r → 90% CI box)')}</label>
              <span class="control-val tabular-nums" id="p4-rad-val">r = 0.50</span>
            </div>
            <input id="p4-rad" type="range" min="0" max="1.00" step="0.05" value="${radius}" />
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">Φ_(j,b)(R) en 5 ramas cerradas + Dualidad Simplex (simplex_dot_iv) | r* = 0.5000</div>
            ${bi('Formalizado en Lean 4 (<code>EndogenousBuckets.lean</code>, <code>SimplexDuality.lean</code>, <code>0 sorry</code>).', 'Mechanized in Lean 4 (<code>EndogenousBuckets.lean</code>, <code>SimplexDuality.lean</code>, <code>0 sorry</code>).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Mapa 2D (K, f): Austeridad vs. Gradualismo y Frontera ARA', '2D Map (K, f): Austerity vs. Gradualism & ARA Frontier')}</h2>
          <span class="status-badge" id="p4-c1-badge"></span>
        </div>
        <div class="svg-frame">
          <svg id="p4-c1-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Mapa Valle de la Muerte', 'Valley of Death map')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Radio Máximo r*', 'Max Radius r*')}</div>
            <div class="metric-value tabular-nums" style="color:var(--emerald)">0.5000</div>
            <div class="metric-sub">${bi('certificado 90% IC', 'certified 90% CI')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Ramas Envolvente', 'Envelope Branches')}</div>
            <div class="metric-value tabular-nums">5</div>
            <div class="metric-sub">${bi('exactas cerradas', 'closed-form exact')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Estado en r', 'Status at r')}</div>
            <div class="metric-value tabular-nums" id="p4-c1-m3">PASS</div>
            <div class="metric-sub" id="p4-c1-m3s">simplex_dot_iv</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p4-c1-svg');
  const radEl = container.querySelector('#p4-rad');

  function draw() {
    container.querySelector('#p4-rad-val').textContent = `r = ${radius.toFixed(2)}`;
    const pass = radius <= 0.50;
    const badge = container.querySelector('#p4-c1-badge');
    badge.className = `status-badge ${pass ? 'badge-emerald' : 'badge-amber'}`;
    badge.textContent = pass
      ? bi(`Certificado [PASS] (r ≤ 0.50)`, `Certified [PASS] (r ≤ 0.50)`)
      : bi(`Presupuesto agotado (r > 0.50)`, `Budget limit reached (r > 0.50)`);

    const m3 = container.querySelector('#p4-c1-m3');
    m3.textContent = pass ? 'PASS' : 'LIMIT';
    m3.style.color = pass ? 'var(--emerald)' : 'var(--amber)';

    // Uncertainty band expands visually around K_consol and ARA line as radius grows
    const bandPx = radius * 28;
    const kConsolX = 275;

    svg.innerHTML = `
      <rect x="65" y="30" width="445" height="235" fill="#f8fafc" stroke="#dfe5ee"/>

      <!-- Left of K_consol: Shock / Austerity Zone -->
      <rect x="65" y="30" width="${kConsolX - 65}" height="150" fill="#d97706" fill-opacity="0.14"/>
      <!-- Right of K_consol & above ARA: Gradualism / Normal Safe Zone -->
      <polygon points="${kConsolX},30 510,30 510,160 ${kConsolX},180" fill="#059669" fill-opacity="0.15"/>
      <!-- Below ARA line: Fragile Sudden-Stop Zone -->
      <polygon points="65,198 510,160 510,265 65,265" fill="#e11d48" fill-opacity="0.14"/>

      <!-- Parametric Uncertainty Halo driven by radius r -->
      <rect x="${(kConsolX - bandPx / 2).toFixed(1)}" y="30" width="${bandPx.toFixed(1)}" height="235" fill="${pass ? '#0f294a' : '#e11d48'}" fill-opacity="0.12"/>

      <!-- K_consol vertical threshold -->
      <line x1="${kConsolX}" y1="30" x2="${kConsolX}" y2="265" stroke="#0f294a" stroke-width="2.4" stroke-dasharray="6 4"/>
      <text x="${kConsolX}" y="22" text-anchor="middle" fill="#0f294a" font-size="11" font-weight="700">K_consol</text>

      <!-- ARA line f_ARA(K) -->
      <line x1="65" y1="198" x2="510" y2="160" stroke="#e11d48" stroke-width="2.6"/>
      <text x="502" y="152" text-anchor="end" fill="#be123c" font-size="10.5" font-weight="700">f_ARA(K) = f₀ + s_ARA·K</text>

      <!-- Region Labels -->
      <text x="170" y="96" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="700">${bi('Shock / Austeridad (b=0)', 'Shock / Austerity (b=0)')}</text>
      <text x="170" y="114" text-anchor="middle" fill="#92400e" font-size="9.5">${bi('Sostiene ajuste hasta K_consol', 'Sustains austerity until K_consol')}</text>

      <text x="395" y="96" text-anchor="middle" fill="#047857" font-size="11.5" font-weight="700">${bi('Gradualismo / Normal (b=1)', 'Gradualism / Normal (b=1)')}</text>
      <text x="395" y="114" text-anchor="middle" fill="#065f46" font-size="9.5">${bi('Escape seguro sin recaída', 'Safe escape without relapse')}</text>

      <text x="290" y="232" text-anchor="middle" fill="#be123c" font-size="11" font-weight="700">${bi('Zona Frágil de Reservas (P_frag: Sudden Stop)', 'Fragile Reserve Zone (P_frag: Sudden Stop)')}</text>

      <text x="287" y="286" text-anchor="middle" fill="#334155" font-size="11">${bi('Capital físico K  (Halo = caja de incertidumbre r = ' + radius.toFixed(2) + ')', 'Physical capital K  (Halo = uncertainty box r = ' + radius.toFixed(2) + ')')}</text>
    `;
  }

  radEl.addEventListener('input', () => { radius = Number.parseFloat(radEl.value); draw(); });
  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 4.2: Optimal FX Controls Exit (stay_cepo vs. lift_cepo)
   -------------------------------------------------------------------------- */
function renderCh2Cepo(container) {
  let sweepIdx = 2; // kappa_d = 1.00
  let costMode = 'utils'; // 'utils' or 'goods'

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 4 · ${bi('Capítulo 2 de 4', 'Chapter 2 of 4')}</p>
          <h1 class="chapter-title">${bi('Salida Óptima de Controles Cambiarios (Cepo)', 'Optimal Exit from FX Controls (Cepo)')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'El planificador elige en cada estado entre mantener el cepo (<code>stay_cepo</code>) o levantarlo (<code>lift_cepo</code>) pagando un costo de salida <strong>κ_d</strong>. Levantar controles por debajo de las reservas <strong>f_ARA</strong> expone a un <em>sudden stop</em> inmediato.',
            'At every state, the planner chooses between keeping FX controls (<code>stay_cepo</code>) or lifting them (<code>lift_cepo</code>) at exit cost <strong>κ_d</strong>. Lifting below <strong>f_ARA</strong> reserves exposes the economy to an immediate <em>sudden stop</em>.'
          )}
        </p>
        <div class="callout callout-amber" id="p4-c2-callout"></div>
        <div class="controls-box">
          <div class="preset-group" id="p4-c2-mode">
            <button type="button" class="preset-btn" data-m="utils" aria-pressed="true">${bi('Costo fijo en utils (κ_d)', 'Fixed utility cost (κ_d)')}</button>
            <button type="button" class="preset-btn" data-m="goods">${bi('Costo en bienes (κ_goods = 0.08)', 'Goods cost (κ_goods = 0.08)')}</button>
          </div>
          <div class="preset-group" id="p4-c2-kd">
            ${PAPER4_CEPO_SWEEP.map((s, i) => `
              <button type="button" class="preset-btn" data-i="${i}" ${i === sweepIdx ? 'aria-pressed="true"' : ''}>κ_d = ${s.kd.toFixed(2)}</button>
            `).join('')}
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">v15_cepo_exit_reserves (switching + ARA): w_min = +5.398, T_cert = 13, E[τ] ≤ 63.12</div>
            ${bi('Proposición 2 del Paper 4. Con costo en bienes κ_goods = 0.08 se restaura la intuición clásica: países más ricos y con mayores reservas (K̄=0.862, f̄=+0.100) levantan antes que economías débiles (K̄=0.190, f̄=+0.017).', 'Proposition 2 of Paper 4. With goods cost κ_goods = 0.08, standard comparative statics are restored: richer, higher-reserve states (K̄=0.862, f̄=+0.100) exit earlier than fragile ones (K̄=0.190, f̄=+0.017).')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Efecto Umbral No Lineal: Participación de stay_cepo vs. lift_cepo', 'Nonlinear Threshold Effect: stay_cepo vs. lift_cepo Share')}</h2>
          <span class="status-badge badge-emerald">Switching + ARA [PASS]</span>
        </div>
        <div class="svg-frame">
          <svg id="p4-c2-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Barrido de salida de controles cambiarios', 'FX controls exit sweep')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">stay_cepo</div>
            <div class="metric-value tabular-nums" id="p4-c2-m1" style="color:var(--amber)">27.1%</div>
            <div class="metric-sub" id="p4-c2-m1s">736 / 2,720 ${bi('celdas', 'cells')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">lift_cepo</div>
            <div class="metric-value tabular-nums" id="p4-c2-m2" style="color:var(--emerald)">72.9%</div>
            <div class="metric-sub">${bi('libera controles', 'lifts controls')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Certificado Completo', 'Full Certificate')}</div>
            <div class="metric-value tabular-nums">E[τ] ≤ 63.1</div>
            <div class="metric-sub">T_det = 13 · w &gt; 0</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p4-c2-svg');
  const kdWrap = container.querySelector('#p4-c2-kd');

  function draw() {
    kdWrap.style.display = costMode === 'utils' ? 'flex' : 'none';
    const callout = container.querySelector('#p4-c2-callout');

    if (costMode === 'goods') {
      callout.innerHTML = bi(
        '<strong>Costo en bienes (κ_goods = 0.08):</strong> Restaura la estática comparativa intuitiva: estados con mayor capital y reservas (<strong>K̄ = 0.862, f̄ = +0.100</strong>) levantan el cepo antes que economías descapitalizadas (<strong>K̄ = 0.190, f̄ = +0.017</strong>).',
        '<strong>Goods cost (κ_goods = 0.08):</strong> Restores intuitive comparative statics: stronger states with higher capital & reserves (<strong>K̄ = 0.862, f̄ = +0.100</strong>) lift controls earlier than weak states (<strong>K̄ = 0.190, f̄ = +0.017</strong>).'
      );
      container.querySelector('#p4-c2-m1').textContent = 'K̄ = 0.190';
      container.querySelector('#p4-c2-m1s').textContent = 'f̄ = +0.017 (stay)';
      container.querySelector('#p4-c2-m2').textContent = 'K̄ = 0.862';

      svg.innerHTML = `
        <rect x="65" y="35" width="445" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
        <rect x="65" y="135" width="185" height="125" fill="#d97706" fill-opacity="0.22"/>
        <polygon points="250,35 510,35 510,260 250,260 250,135 65,135 65,35" fill="#059669" fill-opacity="0.16"/>
        <line x1="250" y1="135" x2="250" y2="260" stroke="#0f294a" stroke-width="2.4" stroke-dasharray="5 3"/>
        <line x1="65" y1="135" x2="250" y2="135" stroke="#0f294a" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="157" y="195" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">stay_cepo</text>
        <text x="157" y="214" text-anchor="middle" fill="#92400e" font-size="10">K̄ = 0.190, f̄ = +0.017</text>
        <text x="380" y="135" text-anchor="middle" fill="#047857" font-size="13" font-weight="700">lift_cepo (${bi('Ricos + Reservas ARA', 'High K + ARA Reserves')})</text>
        <text x="380" y="155" text-anchor="middle" fill="#065f46" font-size="10.5">K̄ = 0.862, f̄ = +0.100</text>
        <text x="287" y="285" text-anchor="middle" fill="#334155" font-size="11">${bi('Capital K y Reservas f bajo costo en bienes κ_goods = 0.08', 'Capital K & Reserves f under goods cost κ_goods = 0.08')}</text>
      `;
      return;
    }

    const row = PAPER4_CEPO_SWEEP[sweepIdx];
    callout.innerHTML = `<strong>κ_d = ${row.kd.toFixed(2)}:</strong> ${bi(row.noteEs, row.noteEn)}`;
    container.querySelector('#p4-c2-m1').textContent = `${row.stayPct.toFixed(1)}%`;
    container.querySelector('#p4-c2-m1s').textContent = `${row.cellsStay.toLocaleString('en-US')} / 2,720 ${bi('celdas', 'cells')}`;
    container.querySelector('#p4-c2-m2').textContent = `${row.liftPct.toFixed(1)}%`;

    // Grouped stacked bars across the 4 kappa_d values
    svg.innerHTML = `
      <rect x="65" y="30" width="445" height="225" fill="#f8fafc" stroke="#dfe5ee"/>
      ${PAPER4_CEPO_SWEEP.map((s, i) => {
        const x = 105 + i * 102;
        const hStay = (s.stayPct / 100) * 195;
        const hLift = (s.liftPct / 100) * 195;
        const isAct = i === sweepIdx;
        return `
          <rect x="${x}" y="${(245 - hLift - hStay).toFixed(1)}" width="58" height="${hLift.toFixed(1)}" fill="#059669" fill-opacity="${isAct ? '0.92' : '0.42'}" rx="4"/>
          <rect x="${x}" y="${(245 - hStay).toFixed(1)}" width="58" height="${Math.max(2, hStay).toFixed(1)}" fill="#d97706" fill-opacity="${isAct ? '0.95' : '0.45'}" rx="4"/>
          ${isAct ? `<rect x="${x - 4}" y="44" width="66" height="205" fill="none" stroke="#0f294a" stroke-width="2.2" rx="7"/>` : ''}
          <text x="${x + 29}" y="272" text-anchor="middle" fill="${isAct ? '#0f294a' : '#64748b'}" font-size="11" font-weight="${isAct ? '700' : '500'}" font-family="JetBrains Mono">κ=${s.kd.toFixed(2)}</text>
          <text x="${x + 29}" y="${(240 - hStay).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">${s.stayPct}%</text>
        `;
      }).join('')}
      <text x="80" y="22" fill="#047857" font-size="10.5" font-weight="700">■ lift_cepo</text>
      <text x="170" y="22" fill="#b45309" font-size="10.5" font-weight="700">■ stay_cepo (${bi('salto brusco entre 0.50 y 1.00', 'sharp jump between 0.50 and 1.00')})</text>
    `;
  }

  container.querySelectorAll('#p4-c2-mode .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      costMode = btn.dataset.m;
      container.querySelectorAll('#p4-c2-mode .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === costMode)));
      draw();
    });
  });

  container.querySelectorAll('#p4-c2-kd .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sweepIdx = Number.parseInt(btn.dataset.i, 10);
      container.querySelectorAll('#p4-c2-kd .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(Number.parseInt(b.dataset.i, 10) === sweepIdx)));
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 4.3: 18-Episode Historical Sovereign Backtest (VFI vs. Linear DSA)
   -------------------------------------------------------------------------- */
function renderCh3Backtest(container) {
  let filter = 'all';
  let selectedId = 'arg24';

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 4 · ${bi('Capítulo 3 de 4', 'Chapter 3 of 4')}</p>
          <h1 class="chapter-title">${bi('Backtest Empírico (18 Episodios): AegisEcon VFI vs. DSA Lineal', 'Empirical Backtest (18 Episodes): AegisEcon VFI vs. Linear DSA')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'El análisis lineal tradicional (<code>r − g</code>) falla en dos direcciones: <strong>subestima crisis</strong> cuando faltan reservas ARA (Argentina 2024, Egipto 2023) y dispara <strong>falsas alarmas</strong> cuando hay colchones líquidos (Brasil, Colombia). Hacé clic en cualquier país para comparar:',
            'Traditional linear DSA (<code>r − g</code>) fails symmetrically: it <strong>misses crises</strong> when ARA reserves are depleted (Argentina 2024, Egypt 2023) and fires <strong>false alarms</strong> when liquid buffers exist (Brazil, Colombia). Click any episode to compare:'
          )}
        </p>
        <div class="preset-group" id="p4-c3-filter">
          <button type="button" class="preset-btn" data-f="all" aria-pressed="true">${bi('Todos (18)', 'All (18)')}</button>
          <button type="button" class="preset-btn" data-f="crisis">${bi('Crisis (4)', 'Crisis (4)')}</button>
          <button type="button" class="preset-btn" data-f="program">${bi('Ajuste FMI (2)', 'IMF Program (2)')}</button>
          <button type="button" class="preset-btn" data-f="no_crisis">${bi('Sin Crisis (12)', 'No Crisis (12)')}</button>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>${bi('Episodio', 'Episode')}</th>
                <th>VFI 4Q</th>
                <th>DSA Lin.</th>
                <th>IMF</th>
              </tr>
            </thead>
            <tbody id="p4-c3-tbody"></tbody>
          </table>
        </div>
        <div class="callout" id="p4-c3-detail" style="margin-top:auto;"></div>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Dispersión de Riesgo a 4 Trimestres: DSA Lineal (x) vs. AegisEcon VFI (y)', '4-Quarter Risk Scatter: Linear DSA (x) vs. AegisEcon VFI (y)')}</h2>
          <span class="status-badge badge-emerald">AUROC 0.946 · Recall 100%</span>
        </div>
        <div class="svg-frame">
          <svg id="p4-c3-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Gráfico backtest 18 episodios soberanos', '18 sovereign episodes backtest scatter')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">Brier Score</div>
            <div class="metric-value tabular-nums" style="color:var(--emerald)">0.0984</div>
            <div class="metric-sub">vs 0.1325 DSA</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">AUROC</div>
            <div class="metric-value tabular-nums" style="color:var(--navy)">0.9464</div>
            <div class="metric-sub">vs 0.9107 DSA</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Acuerdo IMF DSA', 'IMF DSA Match')}</div>
            <div class="metric-value tabular-nums" style="color:var(--emerald)">100%</div>
            <div class="metric-sub">18 / 18 ${bi('binario', 'binary')}</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const tbody = container.querySelector('#p4-c3-tbody');
  const svg = container.querySelector('#p4-c3-svg');
  const detail = container.querySelector('#p4-c3-detail');

  function colorFor(ep) {
    if (ep.obs === 'crisis') return '#e11d48';
    if (ep.obs === 'program') return '#d97706';
    return '#059669';
  }

  function draw() {
    const rows = PAPER4_BACKTEST.filter((r) => filter === 'all' || r.obs === filter);
    if (!rows.some((r) => r.id === selectedId) && rows.length) {
      selectedId = rows[0].id;
    }

    tbody.innerHTML = rows
      .map((r) => `
        <tr data-id="${r.id}" class="${r.id === selectedId ? 'selected-row' : ''}">
          <td>${r.country}</td>
          <td class="tabular-nums">${r.vfi.toFixed(1)}%</td>
          <td class="tabular-nums">${r.dsa.toFixed(1)}%</td>
          <td>${r.imf}</td>
        </tr>
      `)
      .join('');

    const sel = PAPER4_BACKTEST.find((r) => r.id === selectedId) || rows[0];
    if (sel) {
      let note = '';
      if (sel.highlight === 'fn') {
        note = bi(' — <strong>Falso negativo del DSA lineal</strong> capturado por AegisEcon gracias a la brecha ARA.', ' — <strong>Linear DSA false negative</strong> caught by AegisEcon via the ARA liquidity cliff.');
      } else if (sel.highlight === 'fp') {
        note = bi(' — <strong>Falsa alarma del DSA lineal</strong> filtrada por AegisEcon gracias a colchones líquidos.', ' — <strong>Linear DSA false alarm</strong> filtered out by AegisEcon thanks to liquid reserve buffers.');
      }
      detail.className = `callout ${sel.obs === 'crisis' ? 'callout-rose' : sel.obs === 'program' ? 'callout-amber' : 'callout-emerald'}`;
      detail.innerHTML = `<strong>${sel.country}:</strong> VFI 4Q = <strong>${sel.vfi}%</strong> (${sel.rating}) vs. DSA = <strong>${sel.dsa}%</strong> (r−g = ${sel.rg >= 0 ? '+' : ''}${sel.rg.toFixed(1)}%), IMF = <strong>${sel.imf}</strong>${note}`;
    }

    const mapX = (dsa) => 65 + (Math.min(dsa, 70) / 70) * 440;
    const mapY = (vfi) => 30 + (1 - Math.min(vfi, 72) / 72) * 230;

    svg.innerHTML = `
      <rect x="65" y="30" width="440" height="230" fill="#f8fafc" stroke="#dfe5ee"/>
      <!-- Diagonal y = x -->
      <line x1="${mapX(0)}" y1="${mapY(0)}" x2="${mapX(70)}" y2="${mapY(70)}" stroke="#cbd5e1" stroke-dasharray="4 4"/>
      <!-- VFI Alert Threshold (~25%) -->
      <line x1="65" y1="${mapY(25)}" x2="505" y2="${mapY(25)}" stroke="#0f294a" stroke-width="1.2" stroke-dasharray="5 3"/>
      <text x="500" y="${mapY(25) - 5}" text-anchor="end" fill="#0f294a" font-size="9.5" font-weight="700">${bi('Umbral alerta AegisEcon (~25%)', 'AegisEcon alert threshold (~25%)')}</text>

      ${rows.map((r) => {
        const cx = mapX(r.dsa);
        const cy = mapY(r.vfi);
        const isSel = r.id === selectedId;
        const c = colorFor(r);
        const labelDx = r.id === 'bra23' ? -38 : 10;
        const labelDy = r.id === 'bra23' ? 14 : r.id === 'arg18' ? 12 : 4;
        return `
          <g class="bt-dot" data-id="${r.id}" style="cursor:pointer">
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isSel ? 9 : 6}" fill="${c}" fill-opacity="${isSel ? '1' : '0.82'}" stroke="${isSel ? '#0f294a' : '#fff'}" stroke-width="${isSel ? 2.6 : 1.8}"/>
            ${isSel || r.highlight ? `<text x="${(cx + labelDx).toFixed(1)}" y="${(cy + labelDy).toFixed(1)}" fill="#0f172a" font-size="${isSel ? 10.5 : 9}" font-weight="${isSel ? 700 : 600}">${r.country.split(' (')[0]}</text>` : ''}
          </g>
        `;
      }).join('')}

      <text x="80" y="21" fill="#e11d48" font-size="10" font-weight="700">● ${bi('Crisis', 'Crisis')}</text>
      <text x="145" y="21" fill="#d97706" font-size="10" font-weight="700">● ${bi('Ajuste FMI', 'IMF Program')}</text>
      <text x="240" y="21" fill="#059669" font-size="10" font-weight="700">● ${bi('Sin crisis', 'No crisis')}</text>

      ${[0, 20, 40, 60].map((v) => `
        <text x="${mapX(v)}" y="278" text-anchor="middle" fill="#64748b" font-size="10" font-family="JetBrains Mono">${v}%</text>
      `).join('')}
      <text x="285" y="294" text-anchor="middle" fill="#334155" font-size="10.5">${bi('Probabilidad DSA Lineal (r − g)', 'Linear DSA Probability (r − g)')}</text>
      <text x="58" y="${mapY(60) + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono">60%</text>
      <text x="58" y="${mapY(30) + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono">30%</text>
    `;

    svg.querySelectorAll('.bt-dot').forEach((g) => {
      g.addEventListener('click', () => {
        selectedId = g.dataset.id;
        draw();
      });
    });
  }

  tbody.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-id]');
    if (!tr) return;
    selectedId = tr.dataset.id;
    draw();
  });

  container.querySelectorAll('#p4-c3-filter .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.f;
      container.querySelectorAll('#p4-c3-filter .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === filter)));
      draw();
    });
  });

  draw();
  return null;
}

/* --------------------------------------------------------------------------
   Chapter 4.4: Argentina Sovereign Case (arg_2026_point) & 13/13 Suite
   -------------------------------------------------------------------------- */
function renderCh4Argentina(container) {
  let thIdx = 2; // theta = 1.250

  container.innerHTML = `
    <div class="split-stage">
      <section class="card narrative-card">
        <div>
          <p class="kicker">Paper 4 · ${bi('Capítulo 4 de 4', 'Chapter 4 of 4')}</p>
          <h1 class="chapter-title">${bi('Diagnóstico Argentina (arg_2026_point) y Suite Zero-Trust 13/13', 'Argentina Diagnosis (arg_2026_point) & 13/13 Zero-Trust Suite')}</h1>
        </div>
        <p class="prose">
          ${bi(
            'El caso calibrado de Argentina (<em>snapshot 2024-Q4, PIB \$632.0B</em>) cuantifica un <strong>FX Bridge total de \$148.90B (23.56% PIB)</strong>, descompuesto exactamente en <strong>Brecha ARA Pura (\$82.16B)</strong> + <strong>Overhang de Deuda (\$66.74B)</strong>, con una probabilidad VFI a 4 trimestres de <strong>42.2%</strong> frente al apenas <strong>3.5%</strong> del DSA lineal.',
            'Argentina’s calibrated case (<em>2024-Q4 snapshot, GDP \$632.0B</em>) quantifies a total <strong>FX Bridge of \$148.90B (23.56% GDP)</strong>, decomposed into <strong>Pure ARA Liquidity Gap (\$82.16B)</strong> + <strong>Debt Overhang (\$66.74B)</strong>, yielding a 4Q VFI risk of <strong>42.2%</strong> vs. linear DSA’s <strong>3.5%</strong>.'
          )}
        </p>
        <div class="callout callout-emerald">
          ${bi(
            '<strong>Suite Congelada <code>aegisecon-v1.6</code>:</strong> <strong>13/13 [PASS]</strong> en Rust TCB sin <code>libm</code>, <strong>13/13 [PASS]</strong> en Python <code>Decimal</code> 50d, <strong>34/34 mutaciones adversarias rechazadas</strong> y 19 teoremas mecanizados en Lean 4 (<code>0 sorry</code>).',
            '<strong>Frozen Suite <code>aegisecon-v1.6</code>:</strong> <strong>13/13 [PASS]</strong> in libm-free Rust TCB, <strong>13/13 [PASS]</strong> in 50-digit Python <code>Decimal</code>, <strong>34/34 adversarial mutations rejected</strong>, and 19 Lean 4 theorems (<code>0 sorry</code>).'
          )}
        </div>
        <div class="controls-box">
          <div class="control-head">
            <span>${bi('Sensibilidad al exponente de escala θ', 'Sensitivity to scale exponent θ')}</span>
          </div>
          <div class="preset-group" id="p4-c4-th">
            ${PAPER4_ARGENTINA.thetaSens.map((s, i) => `
              <button type="button" class="preset-btn" data-i="${i}" ${i === thIdx ? 'aria-pressed="true"' : ''}>θ = ${s.theta}</button>
            `).join('')}
          </div>
        </div>
        <details class="math-details">
          <summary>${t('mathToggle')}</summary>
          <div class="math-details-body">
            <div class="formula-box">K₀ = 0.2935, f₀ = −0.0368, S_scale = 1986.74 | Certificado: T_det = 19, E[τ] ≤ 98.37</div>
            ${bi('Tabla 4 y Sección 7–8 del Paper 4. Tiempo esperado simulado hacia ARA: 5.10 años.', 'Table 4 & Sections 7–8 of Paper 4. Simulated expected time to ARA: 5.10 years.')}
          </div>
        </details>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Descomposición del FX Bridge (\$148.9B) y Contraste VFI vs. DSA', 'FX Bridge Breakdown (\$148.9B) & VFI vs. DSA Contrast')}</h2>
          <span class="status-badge badge-amber">Fragile · 13/13 PASS</span>
        </div>
        <div class="svg-frame">
          <svg id="p4-c4-svg" viewBox="0 0 560 300" role="img" aria-label="${bi('Descomposición FX Bridge Argentina', 'Argentina FX Bridge breakdown')}"></svg>
        </div>
        <div class="metrics-grid">
          <div class="metric-tile">
            <div class="metric-label">${bi('Brecha ARA Pura', 'Pure ARA Gap')}</div>
            <div class="metric-value tabular-nums" style="color:var(--amber)">$82.16B</div>
            <div class="metric-sub">13.00% ${bi('PIB', 'GDP')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Overhang Deuda', 'Debt Overhang')}</div>
            <div class="metric-value tabular-nums" style="color:var(--rose)">$66.74B</div>
            <div class="metric-sub">10.56% ${bi('PIB', 'GDP')}</div>
          </div>
          <div class="metric-tile">
            <div class="metric-label">${bi('Riesgo VFI 4Q', 'VFI 4Q Risk')}</div>
            <div class="metric-value tabular-nums" id="p4-c4-m3" style="color:var(--navy)">42.1%</div>
            <div class="metric-sub">vs 3.49% DSA</div>
          </div>
        </div>
      </section>
    </div>
  `;

  const svg = container.querySelector('#p4-c4-svg');

  function draw() {
    const sel = PAPER4_ARGENTINA.thetaSens[thIdx];
    container.querySelector('#p4-c4-m3').textContent = `${sel.prob.toFixed(1)}%`;

    const barMaxW = 390;
    const araW = (PAPER4_ARGENTINA.araGapB / PAPER4_ARGENTINA.fxBridgeB) * barMaxW;
    const ovW = (PAPER4_ARGENTINA.overhangB / PAPER4_ARGENTINA.fxBridgeB) * barMaxW;

    const vfiW = (sel.prob / 55) * barMaxW;
    const dsaW = (PAPER4_ARGENTINA.dsa4q / 55) * barMaxW;

    svg.innerHTML = `
      <!-- Top Section: FX Bridge Stacked Bar -->
      <text x="55" y="42" fill="#0f294a" font-size="12" font-weight="700">${bi('1. Composición del Balance Externo Mínimo (FX Bridge = \$148.90B · 23.56% PIB)', '1. Minimum Net External Balance (FX Bridge = \$148.90B · 23.56% GDP)')}</text>
      <rect x="55" y="56" width="${araW.toFixed(1)}" height="42" rx="6" fill="#d97706"/>
      <text x="${(55 + araW / 2).toFixed(1)}" y="81" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">ARA: $82.16B (13.0%)</text>

      <rect x="${(55 + araW + 3).toFixed(1)}" y="56" width="${ovW.toFixed(1)}" height="42" rx="6" fill="#e11d48"/>
      <text x="${(55 + araW + 3 + ovW / 2).toFixed(1)}" y="81" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="700">Overhang: $66.74B (10.6%)</text>

      <!-- Bottom Section: VFI vs Linear DSA -->
      <text x="55" y="142" fill="#0f294a" font-size="12" font-weight="700">${bi(`2. Riesgo de Crisis a 4 Trimestres (θ = ${sel.theta})`, `2. 4-Quarter Crisis Risk (θ = ${sel.theta})`)}</text>

      <text x="55" y="170" fill="#0f172a" font-size="11" font-weight="600">AegisEcon VFI 4Q (Fragile)</text>
      <rect x="55" y="178" width="${vfiW.toFixed(1)}" height="30" rx="6" fill="#0f294a"/>
      <text x="${(55 + vfiW + 10).toFixed(1)}" y="198" fill="#0f294a" font-size="12.5" font-weight="700" font-family="JetBrains Mono">${sel.prob.toFixed(1)}%</text>

      <text x="55" y="232" fill="#64748b" font-size="11" font-weight="600">${bi('DSA Lineal (r − g = +1.0% · Alerta: No)', 'Linear DSA (r − g = +1.0% · Alert: No)')}</text>
      <rect x="55" y="240" width="${Math.max(14, dsaW).toFixed(1)}" height="30" rx="6" fill="#94a3b8"/>
      <text x="${(55 + Math.max(14, dsaW) + 10).toFixed(1)}" y="260" fill="#64748b" font-size="12" font-weight="700" font-family="JetBrains Mono">3.49%</text>
    `;
  }

  container.querySelectorAll('#p4-c4-th .preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      thIdx = Number.parseInt(btn.dataset.i, 10);
      container.querySelectorAll('#p4-c4-th .preset-btn').forEach((b) => b.setAttribute('aria-pressed', String(Number.parseInt(b.dataset.i, 10) === thIdx)));
      draw();
    });
  });

  draw();
  return null;
}
