import { bi, t } from '../i18n.js';
import { PAPER_LINKS } from '../data/papers-data.js';

export function renderOverview(container, navigateTo) {
  let k0 = 0.14;
  const skiba = 0.10;

  container.innerHTML = `
    <div class="overview-layout">
      <section class="card overview-hero">
        <div>
          <p class="kicker">${bi('Serie de Investigación AegisEcon · Segura (2026)', 'AegisEcon Research Series · Segura (2026)')}</p>
          <h1 class="hero-title">${bi(
            'Escala Mínima Viable, Trampas de Desarrollo y Riesgo Soberano Certificado',
            'Minimum Viable Scale, Development Traps & Certified Sovereign Risk'
          )}</h1>
          <p class="prose">
            ${bi(
              'Cuatro artículos que construyen una teoría unificada —desde economías cerradas 1D hasta economías abiertas 2D con deuda soberana, cepo cambiario y backtest de 18 países— reemplazando conjeturas en mallas heurísticas por <strong>certificados matemáticos auditables</strong>.',
              'Four papers building a unified theory—from 1D closed economies to 2D open economies with sovereign debt, FX controls, and an 18-country backtest—replacing unverified grid heuristics with <strong>auditable mathematical certificates</strong>.'
            )}
          </p>
        </div>
        <div class="trust-strip">
          <span class="trust-chip">Lean 4.36.0 · 0 sorry</span>
          <span class="trust-chip">Rust TCB · ${bi('sin libm', 'zero libm')}</span>
          <span class="trust-chip">Python Decimal 50d</span>
          <span class="trust-chip">${bi('18 episodios soberanos', '18 sovereign episodes')}</span>
        </div>
      </section>

      <section class="card visual-card">
        <div class="visual-head">
          <h2 class="visual-title">${bi('Intuición Central: La Colina de Skiba', 'Core Intuition: The Skiba Hill')}</h2>
          <span class="status-badge" id="ov-badge"></span>
        </div>
        <div class="svg-frame" style="min-height: 190px;">
          <svg id="ov-skiba-svg" viewBox="0 0 460 190" role="img" aria-label="${bi('Colina de potencial del umbral de Skiba', 'Skiba threshold potential hill')}"></svg>
        </div>
        <div class="controls-box" style="padding: 0.65rem 0.85rem;">
          <div class="control-row">
            <div class="control-head">
              <label for="ov-k0-slider">${bi('Capital Inicial (K₀) — Arrastrá para ver el destino', 'Initial Capital (K₀) — Drag to see the trajectory')}</label>
              <span class="control-val tabular-nums" id="ov-k0-val">0.140</span>
            </div>
            <input id="ov-k0-slider" type="range" min="0.02" max="0.24" step="0.005" value="${k0}" />
          </div>
        </div>
      </section>
    </div>

    <section class="papers-grid" aria-label="${bi('Los 4 Papers de la Serie', 'The 4 Papers in the Series')}">
      ${[
        {
          route: 'p1',
          num: 'Paper 1 / 4',
          dim: 'd = 1',
          titleEs: 'Barreras de Bellman Afiladas y Supervivencia Estocástica',
          titleEn: 'Sharp Bellman Barriers & Stochastic Survival',
          descEs: 'Comprime el horizonte certificado de 46 a 4 períodos, prueba la ley asintótica A→∞ y demuestra el converso estocástico de Doob.',
          descEn: 'Compresses certified escape from 46 to 4 periods, proves the A→∞ asymptotic law, and establishes the stochastic Doob converse.',
        },
        {
          route: 'p2',
          num: 'Paper 2 / 4',
          dim: 'd = 1',
          titleEs: 'Curva en U Institucional, Escala de Firma y «Red Queen»',
          titleEn: 'Institutional U-Curve, Firm Scale & Red Queen',
          descEs: 'Unifica infraestructura (τ_p), burocracia (τ_u), fragmentación (N_f) y olas tecnológicas globales. Expande 53.9× el atlas certificado.',
          descEn: 'Unifies infrastructure (τ_p), bureaucracy (τ_u), fragmentation (N_f) and global tech waves. Expands certified atlas by 53.9×.',
        },
        {
          route: 'p3',
          num: 'Paper 3 / 4',
          dim: 'd = 2',
          titleEs: 'Deuda Soberana, Fuga de Capitales y Economía Abierta 2D',
          titleEn: 'Sovereign Debt, Capital Flight & 2D Open Economy',
          descEs: 'Rompe la maldición 5D→2D+3D. Explica la paradoja de apertura asimétrica, el trade-off Quita vs. Reforma y los Sudden Stops.',
          descEn: 'Breaks the 5D→2D+3D curse. Explains the asymmetric opening paradox, Haircut vs. Reform trade-off, and Sudden Stops.',
        },
        {
          route: 'p4',
          num: 'Paper 4 / 4',
          dim: 'd = 2',
          titleEs: 'Valle de la Muerte, Salida del Cepo y Riesgo Soberano',
          titleEn: 'Reform Valley of Death, FX Exit & Sovereign Risk',
          descEs: 'Transiciones endógenas, reservas ARA, salida de controles y backtest en 18 episodios soberanos superando al DSA lineal (AUROC 0.946).',
          descEn: 'Endogenous transitions, ARA reserves, FX control exit, and 18-episode historical backtest beating linear DSA (AUROC 0.946).',
        },
      ]
        .map(
          (p) => {
            const links = PAPER_LINKS[p.route];
            return `
        <article class="paper-card" data-go="${p.route}">
          <div class="paper-card-top">
            <span class="paper-card-num">${p.num}</span>
            <span class="paper-card-dim">${p.dim}</span>
          </div>
          <div class="paper-card-title">${bi(p.titleEs, p.titleEn)}</div>
          <div class="paper-card-desc">${bi(p.descEs, p.descEn)}</div>
          <div class="paper-card-footer">
            <button type="button" class="paper-card-cta" data-go="${p.route}">${t('explorePaper')} →</button>
            <div class="paper-card-links">
              <a class="ext-link-pill" href="${links.doiUrl}" target="_blank" rel="noopener noreferrer">DOI</a>
              <a class="ext-link-pill" href="${links.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </article>
      `;
          }
        )
        .join('')}
    </section>
  `;

  const svg = container.querySelector('#ov-skiba-svg');
  const slider = container.querySelector('#ov-k0-slider');
  const valEl = container.querySelector('#ov-k0-val');
  const badgeEl = container.querySelector('#ov-badge');

  function hillY(k) {
    // Smooth double-well potential with crest at k = 0.10
    const x = (k - 0.10) / 0.10;
    const pot = 135 - 88 * Math.exp(-2.1 * x * x) + 12 * x;
    return pot;
  }

  function drawHill() {
    valEl.textContent = k0.toFixed(3);
    const escapes = k0 >= skiba;
    badgeEl.className = `status-badge ${escapes ? 'badge-emerald' : 'badge-rose'}`;
    badgeEl.textContent = escapes
      ? bi('Despegue hacia prosperidad', 'Takeoff to prosperity')
      : bi('Trampa de estancamiento', 'Stagnation trap');

    const mapX = (k) => 35 + ((k - 0.02) / 0.22) * 390;
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const kk = 0.02 + (i / 60) * 0.22;
      pts.push(`${mapX(kk).toFixed(1)},${hillY(kk).toFixed(1)}`);
    }
    const sx = mapX(skiba);
    const bx = mapX(k0);
    const by = hillY(k0) - 8;
    const arrowEndX = escapes ? Math.min(415, bx + 55) : Math.max(45, bx - 55);
    const ballColor = escapes ? '#059669' : '#e11d48';

    svg.innerHTML = `
      <defs>
        <linearGradient id="ovGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#e11d48" stop-opacity="0.16"/>
          <stop offset="36%" stop-color="#d97706" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#059669" stop-opacity="0.18"/>
        </linearGradient>
      </defs>
      <polygon points="35,168 ${pts.join(' ')} 425,168" fill="url(#ovGrad)"/>
      <polyline points="${pts.join(' ')}" fill="none" stroke="#0f294a" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="${sx}" y1="24" x2="${sx}" y2="168" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/>
      <text x="${sx}" y="17" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">${bi('Umbral de Skiba (S)', 'Skiba Threshold (S)')}</text>
      <line x1="${bx}" y1="${by}" x2="${arrowEndX}" y2="${by}" stroke="${ballColor}" stroke-width="2.2" stroke-dasharray="3 2"/>
      <circle cx="${bx}" cy="${by}" r="8" fill="${ballColor}" stroke="#fff" stroke-width="2.5"/>
      <text x="80" y="182" text-anchor="middle" fill="#be123c" font-size="10.5" font-weight="600">${bi('Cuenca de pobreza', 'Poverty basin')}</text>
      <text x="355" y="182" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="600">${bi('Estado estacionario alto', 'Prosperous steady state')}</text>
    `;
  }

  slider.addEventListener('input', () => {
    k0 = Number.parseFloat(slider.value);
    drawHill();
  });

  container.querySelectorAll('.paper-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      navigateTo(card.dataset.go, 0);
    });
  });

  drawHill();
  return null;
}
