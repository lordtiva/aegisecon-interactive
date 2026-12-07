/**
 * Verified empirical & certified numerical data extracted from
 * AegisEcon Research Series Papers 1–4 (main_es.typ / tables).
 */

export const PAPER_LINKS = {
  p1: {
    doi: '10.5281/zenodo.24946047',
    doiUrl: 'https://doi.org/10.5281/zenodo.24946047',
    repoUrl: 'https://github.com/lordtiva/aegisecon-paper1-mvs',
  },
  p2: {
    doi: '10.5281/zenodo.24946594',
    doiUrl: 'https://doi.org/10.5281/zenodo.24946594',
    repoUrl: 'https://github.com/lordtiva/aegisecon-paper2-institutional',
  },
  p3: {
    doi: '10.5281/zenodo.24946049',
    doiUrl: 'https://doi.org/10.5281/zenodo.24946049',
    repoUrl: 'https://github.com/lordtiva/aegisecon-paper3-open2d',
  },
  p4: {
    doi: '10.5281/zenodo.24946055',
    doiUrl: 'https://doi.org/10.5281/zenodo.24946055',
    repoUrl: 'https://github.com/lordtiva/aegisecon-paper4-sovereign',
  },
};

export const PAPER1_STAGES = [
  { id: 'mr',    tauH: 46, margin: 2.564, bMin: -38.14, method: 'MR (2026) 2-step block' },
  { id: 'thm1',  tauH: 23, margin: 7.776, bMin: -43.36, method: 'Theorem 1 Affine B₁(K)' },
  { id: 'cegis', tauH: 5,  margin: 21.11, bMin: -56.69, method: 'CEGIS-LP log-PWL' },
  { id: 'ns',    tauH: 4,  margin: 21.11, bMin: -56.69, method: 'Non-Stationary Chain = VFI' },
];

export const PAPER1_STOCHASTIC_TABLE = [
  { p: 0.0, sRuin: 0.001588, kRuin: 0.13364, lRuin: 0.6626, sMarkov: 0.001588, kMarkov: 0.13364, lMarkov: 0.6626, sEndo: 0.001588, kEndo: 0.13364, lEndo: 0.6626, tauEndo: 4, survEndo: 100.0 },
  { p: 0.5, sRuin: 0.001670, kRuin: 0.13324, lRuin: 0.6579, sMarkov: 0.001603, kMarkov: 0.13373, lMarkov: 0.6638, sEndo: 0.001668, kEndo: 0.13725, lEndo: 0.7085, tauEndo: 3, survEndo: 97.52 },
  { p: 1.0, sRuin: 0.001769, kRuin: 0.13294, lRuin: 0.6545, sMarkov: 0.001608, kMarkov: 0.13379, lMarkov: 0.6645, sEndo: 0.001766, kEndo: 0.13719, lEndo: 0.7079, tauEndo: 3, survEndo: 95.09 },
  { p: 1.5, sRuin: 0.001884, kRuin: 0.13254, lRuin: 0.6502, sMarkov: 0.001622, kMarkov: 0.13386, lMarkov: 0.6654, sEndo: 0.001880, kEndo: 0.13712, lEndo: 0.7070, tauEndo: 3, survEndo: 92.72 },
  { p: 2.0, sRuin: 0.002013, kRuin: 0.13219, lRuin: 0.6464, sMarkov: 0.001636, kMarkov: 0.13392, lMarkov: 0.6660, sEndo: 0.002003, kEndo: 0.13706, lEndo: 0.7061, tauEndo: 3, survEndo: 90.39 },
  { p: 5.0, sRuin: 0.003053, kRuin: 0.12990, lRuin: 0.6225, sMarkov: 0.001703, kMarkov: 0.13435, lMarkov: 0.6710, sEndo: 0.002996, kEndo: 0.13670, lEndo: 0.7011, tauEndo: 3, survEndo: 77.37 },
  { p: 8.0, sRuin: 0.004589, kRuin: 0.12757, lRuin: 0.6008, sMarkov: 0.001774, kMarkov: 0.13475, lMarkov: 0.6759, sEndo: 0.004434, kEndo: 0.13634, lEndo: 0.6965, tauEndo: 3, survEndo: 65.90 },
];

export const PAPER1_MARKOV_COMPRESSION = [
  { p: 0.0,  eAff: 1480.3,  eComp: 35.2, eVfi: 5.92 },
  { p: 1.0,  eAff: 1665.0,  eComp: 35.5, eVfi: 5.89 },
  { p: 2.0,  eAff: 1920.7,  eComp: 35.8, eVfi: 5.86 },
  { p: 5.0,  eAff: 2860.9,  eComp: 36.7, eVfi: 5.81 },
  { p: 8.0,  eAff: 4688.6,  eComp: 37.7, eVfi: 5.86 },
  { p: 12.0, eAff: 13322.8, eComp: 38.8, eVfi: 5.87 },
];

export const PAPER2_CONSTANTS = {
  A0: 1.45,
  gamma: 0.20,
  alpha: 0.25,
  sInf: 0.0008,
  aRep: 0.073485,
  aSN: 0.099524,
  aStar: 0.099611,
  aPeak: 0.775739,
  aCertMin: 0.385,
  aCertMax: 0.780,
  nfCertMax: 4.0598,
  nfStar: 56.69,
  nfSN: 56.79,
};

export const PAPER2_POLITICAL = [
  { pRev: 2,  doob: 22.94, vfi: 3.483, sG: 0.00151 },
  { pRev: 6,  doob: 23.22, vfi: 3.471, sG: 0.00154 },
  { pRev: 10, doob: 23.51, vfi: 3.461, sG: 0.00157 },
  { pRev: 14, doob: 23.78, vfi: 3.452, sG: 0.00161 },
  { pRev: 18, doob: 24.05, vfi: 3.444, sG: 0.00165 },
];

export const PAPER3_BENCHMARKS = {
  mvs: {
    name: 'MVS-Abierta (θ = 1.50)',
    theta: 1.50,
    sAut: 0.00158,
    sOpen: 0.00251,
    phiG: 0.45,
    phiB: 0.10,
    rs: 2.5,
    rStar: 3.0,
    bK: 0.10,
    hK: 0.28,
  },
  arg: {
    name: 'Argentina (θ = 1.25)',
    theta: 1.25,
    sAut: 0.0000316,
    sOpen: 0.0000891,
    phiG: 0.40,
    phiB: 0.05,
    rs: 3.0,
    rStar: 4.0,
    bK: 0.10,
    hK: 0.28,
  },
};

export const PAPER3_BIFURCATION = {
  1.50: { takeoffDK: +0.0049, takeoffDF: -0.0021, matureDK: +0.0335, matureDF: +0.0120 },
  1.25: { takeoffDK: +0.0092, takeoffDF: -0.0048, matureDK: -0.2102, matureDF: +0.4349 },
  1.125: { takeoffDK: +0.0114, takeoffDF: -0.0062, matureDK: -0.2640, matureDF: +0.5180 },
};

export const PAPER4_BACKTEST = [
  { id: 'arg18', country: 'Argentina (2018-Q1)', vfi: 38.3, rating: 'Fragile',  dsa: 8.1,  rg: +1.0, imf: 'Moderate', obs: 'crisis', highlight: 'fn' },
  { id: 'arg24', country: 'Argentina (2024-Q4)', vfi: 42.2, rating: 'Fragile',  dsa: 3.5,  rg: +1.0, imf: 'High',     obs: 'program', highlight: 'fn' },
  { id: 'bra23', country: 'Brazil (2023-Q4)',    vfi: 23.4, rating: 'Safe',     dsa: 10.0, rg: +3.3, imf: 'Low',      obs: 'no_crisis', highlight: 'fp' },
  { id: 'col23', country: 'Colombia (2023-Q4)',  vfi: 24.0, rating: 'Safe',     dsa: 12.4, rg: +4.6, imf: 'Low',      obs: 'no_crisis', highlight: 'fp' },
  { id: 'cze23', country: 'Czechia (2023-Q4)',   vfi: 3.4,  rating: 'Safe',     dsa: 4.2,  rg: +0.7, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'dom23', country: 'Dominican Rep. (2023-Q4)', vfi: 16.9, rating: 'Safe', dsa: 6.8, rg: +3.1, imf: 'Low',     obs: 'no_crisis', highlight: null },
  { id: 'ecu19', country: 'Ecuador (2019-Q4)',   vfi: 51.9, rating: 'Critical', dsa: 12.0, rg: +5.0, imf: 'High',     obs: 'crisis', highlight: null },
  { id: 'egy23', country: 'Egypt (2023-Q3)',     vfi: 49.2, rating: 'Critical', dsa: 3.8,  rg: +1.2, imf: 'High',     obs: 'program', highlight: 'fn' },
  { id: 'grc09', country: 'Greece (2009-Q4)',    vfi: 47.0, rating: 'Critical', dsa: 66.6, rg: +6.5, imf: 'Moderate', obs: 'crisis', highlight: null },
  { id: 'kor23', country: 'South Korea (2023-Q4)', vfi: 2.0, rating: 'Safe',    dsa: 3.7,  rg: +0.4, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'lka21', country: 'Sri Lanka (2021-Q4)', vfi: 65.4, rating: 'Critical', dsa: 23.4, rg: +3.5, imf: 'High',     obs: 'crisis', highlight: null },
  { id: 'mex23', country: 'Mexico (2023-Q4)',    vfi: 19.2, rating: 'Safe',     dsa: 7.1,  rg: +2.7, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'per23', country: 'Peru (2023-Q4)',      vfi: 9.1,  rating: 'Safe',     dsa: 4.0,  rg: +0.6, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'pol23', country: 'Poland (2023-Q4)',    vfi: 6.2,  rating: 'Safe',     dsa: 3.9,  rg: +0.2, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'tha23', country: 'Thailand (2023-Q4)',  vfi: 3.6,  rating: 'Safe',     dsa: 3.7,  rg: +0.2, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'tur23', country: 'Türkiye (2023-Q4)',   vfi: 27.4, rating: 'Fragile',  dsa: 7.0,  rg: +1.5, imf: 'Moderate', obs: 'no_crisis', highlight: null },
  { id: 'ury23', country: 'Uruguay (2023-Q4)',   vfi: 4.3,  rating: 'Safe',     dsa: 3.9,  rg: +0.5, imf: 'Low',      obs: 'no_crisis', highlight: null },
  { id: 'zaf23', country: 'South Africa (2023-Q4)', vfi: 26.3, rating: 'Fragile', dsa: 12.3, rg: +5.8, imf: 'Moderate', obs: 'no_crisis', highlight: null },
];

export const PAPER4_ARGENTINA = {
  gdpB: 632.0,
  araGapB: 82.16,
  araGapPct: 13.00,
  overhangB: 66.74,
  overhangPct: 10.56,
  fxBridgeB: 148.90,
  fxBridgePct: 23.56,
  vfi4q: 42.20,
  dsa4q: 3.49,
  yearsToAra: 5.10,
  k0: 0.2935,
  f0: -0.0368,
  thetaSens: [
    { theta: '1.000 (CRS)', prob: 42.2 },
    { theta: '1.125', prob: 41.1 },
    { theta: '1.250', prob: 42.1 },
    { theta: '1.500', prob: 42.2 },
  ],
};

export const PAPER4_CEPO_SWEEP = [
  { kd: 0.05, stayPct: 0.4,  liftPct: 99.6, cellsStay: 12,   noteEs: 'Régimen casi-invariante (κ_d ≤ 0.50): liberar domina casi todo el plano.', noteEn: 'Near-invariant regime (κ_d ≤ 0.50): lifting controls dominates almost the entire plane.' },
  { kd: 0.50, stayPct: 0.4,  liftPct: 99.6, cellsStay: 12,   noteEs: 'Exactamente idéntico celda a celda a κ_d = 0.05: efecto umbral aún no activado.', noteEn: 'Cell-for-cell identical to κ_d = 0.05: nonlinear threshold not yet triggered.' },
  { kd: 1.00, stayPct: 27.1, liftPct: 72.9, cellsStay: 736,  noteEs: 'Salto no lineal: la región stay_cepo salta a 27.1% (736/2720 celdas).', noteEn: 'Nonlinear jump: stay_cepo region leaps to 27.1% (736/2720 cells).' },
  { kd: 2.00, stayPct: 89.9, liftPct: 10.1, cellsStay: 2444, noteEs: 'Saturación: 89.9% elige mantener controles; solo estados con K ≤ 0.22 liberan.', noteEn: 'Saturation: 89.9% keep controls; only low-capital states (K ≤ 0.22) lift.' },
];
