// The colour grade: one day, shot in order. Used by both the 3D stage and the page styles.
export type Look = {
  time: string;
  sky: [string, string]; // top, bottom
  title: string; // giant lettering behind the set
  ink: string; // text placed directly on the sky
  sun: string; // key light and sun disc
  sunAt: [number, number]; // disc position, % of viewport
  key: number; // key light strength
};
export const looks: Record<string, Look> = {
  opening: { time: '5:40 AM', sky: ['#7f9bff', '#ffc2b3'], title: '#ffffff', ink: '#1d1a4b', sun: '#ffd9b0', sunAt: [14, 78], key: 2.5 },
  opspilot: { time: '7 AM', sky: ['#4fd0c0', '#d9fbe9'], title: '#ffffff', ink: '#07433f', sun: '#fff3c4', sunAt: [26, 44], key: 2.7 },
  'javin-share': { time: '10 AM', sky: ['#57abff', '#cfeeff'], title: '#ffffff', ink: '#0a2f6b', sun: '#fffbe0', sunAt: [50, 46], key: 2.9 },
  vanik: { time: 'Noon', sky: ['#ffb91f', '#ffe58f'], title: '#d4302b', ink: '#5a1410', sun: '#fffdf0', sunAt: [52, 12], key: 3 },
  'research-rag-assistant': { time: '5 PM', sky: ['#c58af0', '#ffb3c0'], title: '#ffe9f1', ink: '#3b0f52', sun: '#ffd0a1', sunAt: [70, 40], key: 2.5 },
  autoauth: { time: '9 PM', sky: ['#3540ad', '#6a5bd6'], title: '#ffd873', ink: '#ffffff', sun: '#eef0ff', sunAt: [82, 18], key: 1.7 },
  finale: { time: 'Next morning', sky: ['#ff8fa0', '#ffdf9e'], title: '#ffffff', ink: '#5b1530', sun: '#fff0bf', sunAt: [50, 70], key: 2.7 },
};
export const order = Object.keys(looks);
