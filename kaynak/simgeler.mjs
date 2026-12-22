// Tek simge seti: 24 px, 1,5 px çizgi
const yollar = {
  alan: 'M4 9V4h5M20 15v5h-5M4 4l7 7M20 20l-7-7',
  konut: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3',
  plan: 'M4 4h16v16H4zM4 11h7M11 4v4M11 11v9M11 15h3M17 15h3',
  otopark: 'M4 4h16v16H4zM9.5 17V8H13a2.7 2.7 0 0 1 0 5.4H9.5',
  agac: 'M12 21v-5M12 3l5 7h-2.5l3.5 6H6l3.5-6H7z',
  oyun: 'M4 20L8 5h8l4 15M10 5v9M14 5v9M9 14h6',
  yuruyus: 'M9 21c0-5 7-5 7-9s-8-3-8-9M15 21c0-3 5-5 5-9',
  spor: 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',
  manzara: 'M2 19l6-9 4 5 3-4 7 8zM17 7.5a1.5 1.5 0 1 0 .1 0',
  durak: 'M6 4h12v13H6zM6 11h12M8 17v3M16 17v3M9 14h.1M15 14h.1',
  okul: 'M2 9l10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.500M22 9v6',
  carsi: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6',
  metro: 'M5 20V6l7 8 7-8v14',
  hastane: 'M4 4h16v16H4zM12 8v8M8 12h8',
  yol: 'M7 4L3 20M17 4l4 16M12 4v3M12 10.500v3M12 17v3',
  geri: 'M15 5l-7 7 7 7', ileri: 'M9 5l7 7-7 7', kapat: 'M5 5l14 14M19 5L5 19',
};
export const simge = (ad) => `<svg class="simge" viewBox="0 0 24 24" aria-hidden="true"><path d="${yollar[ad]}"/></svg>`;
