// All page wording lives here. Edit this file to update the site.
export const profile = {
  name: 'Venkat Bayanaboina',
  short: 'Venkat',
  role: 'Computer science student at NIT Calicut',
  intro: 'I build systems, security tools and AI agents, then measure whether they work.',
  location: 'Kadapa, Andhra Pradesh',
  email: 'nanibayanaboina2750@gmail.com',
  github: 'https://github.com/venkatbayanaboina',
  linkedin: 'https://www.linkedin.com/in/venkat-bayanaboina-a10824322/',
  leetcode: 'https://leetcode.com/u/nanibnayanaboina/',
};

export type Project = {
  slug: string;
  title: string;
  field: string;
  setting: string; // scene heading: where this story happens
  line: string; // the whole project in one sentence
  problem: string;
  beats: { h: string; t: string }[];
  pins: { at: string; text: string; lang?: string }[]; // labels pinned to the 3D set
  askMe: string;
  stack: string[];
  repo: string;
  live?: string;
};

export const featured: Project[] = [
  {
    slug: 'opspilot',
    title: 'OpsPilot',
    field: 'AI agents, reliability',
    setting: 'Server room',
    line: 'I broke a backend 11 ways, then measured who fixes it best: fixed rules or an AI agent.',
    problem: 'AI agents look great in incident demos. Few people measure whether they recover the system, or what they break on the way.',
    beats: [
      { h: 'It looks, but can’t touch', t: 'The AI only calls read-only diagnostic tools. A fixed policy decides which actions run.' },
      { h: 'It has to prove the fix', t: 'Recovery is confirmed from the live system, never from a “success” message.' },
      { h: 'It keeps the bad results', t: 'Failures stay in every denominator, and the losing scores are published.' },
    ],
    pins: [
      { at: 'known', text: '6 known faults' },
      { at: 'hard', text: '5 hard cases' },
    ],
    askMe: 'why the AI agent recovered nothing, and what I would change.',
    stack: ['Python', 'FastAPI', 'SQLite', 'LLM tool calling'],
    repo: 'https://github.com/venkatbayanaboina/opspilot',
  },
  {
    slug: 'javin-share',
    title: 'JAVIN Share',
    field: 'Systems, networking',
    setting: 'Same Wi-Fi',
    line: 'Send files of up to 50 GB between your devices without touching the cloud.',
    problem: 'Two devices on the same Wi-Fi should not need the internet to swap a file, and direct browser links often fail on strict routers.',
    beats: [
      { h: 'Scan to join', t: 'A PIN or QR code pairs devices. Wrong PINs are rate-limited.' },
      { h: 'Slow phones are safe', t: 'Sending pauses for slow receivers, and queued data is capped at 16 MB each.' },
      { h: 'Refresh is not goodbye', t: 'A grace period tells a page reload apart from someone leaving.' },
    ],
    pins: [
      { at: 'stream', text: 'Stream: live to everyone' },
      { at: 'disk', text: 'Disk: resumable' },
      { at: 'buffered', text: 'Memory first' },
    ],
    askMe: 'why I chose a relay server over WebRTC.',
    stack: ['Node.js', 'Socket.IO', 'Busboy', 'HTTPS'],
    repo: 'https://github.com/venkatbayanaboina/javin-share',
  },
  {
    slug: 'vanik',
    title: 'Vanik',
    field: 'Voice AI, product',
    setting: 'Vegetable stall',
    line: 'A shopkeeper says the order in Telugu, English or both. Vanik writes the bill.',
    problem: 'At a busy counter nobody has a free hand to type. Speaking is how the order already happens.',
    beats: [
      { h: 'It asks what it doesn’t know', t: 'Missing a price? Vanik asks for it, then remembers it for next time.' },
      { h: 'The AI never does the maths', t: 'Every rupee is computed on the phone with exact fractions.' },
      { h: 'It works offline', t: 'Built-in rules understand Telugu number words with no internet and no key.' },
    ],
    pins: [
      { at: 'say', text: '“టమాట రెండు కిలో 40”', lang: 'te' },
      { at: 'bill', text: 'Tomato, 2 kg: ₹80' },
    ],
    askMe: 'how I stop the AI from inventing a price or a customer.',
    stack: ['JavaScript', 'Sarvam AI', 'Capacitor', 'Docker'],
    repo: 'https://github.com/venkatbayanaboina/vanik',
    live: 'https://venkatbayanaboina.github.io/vanik/',
  },
  {
    slug: 'research-rag-assistant',
    title: 'Research RAG',
    field: 'Search, evaluation',
    setting: 'Library',
    line: 'Ask a stack of research papers a question. Get an answer with citations that are checked.',
    problem: 'Most paper chatbots never show how often they find the right page. This one was tested on 60 questions.',
    beats: [
      { h: 'Two searches, one ranking', t: 'Meaning search and keyword search are merged, then re-ranked.' },
      { h: 'It reads the figures too', t: 'Charts and tables get their own index beside the text.' },
      { h: 'It checks its own claims', t: 'Each claim is verified against the page it cites.' },
    ],
    pins: [
      { at: 'found', text: '55 of 60 found' },
      { at: 'missed', text: '5 missed' },
    ],
    askMe: 'which improvement was real and which was within noise.',
    stack: ['Python', 'FAISS', 'BM25', 'LangGraph', 'Gemini'],
    repo: 'https://github.com/venkatbayanaboina/research-rag-assistant',
  },
  {
    slug: 'autoauth',
    title: 'AutoAuth',
    field: 'macOS and Android',
    setting: 'College hostel',
    line: 'Hostel Wi-Fi asks you to sign in again and again. AutoAuth does it for you.',
    problem: 'Campus networks sit behind a login page. Someone has to keep filling it in.',
    beats: [
      { h: 'No hidden browser', t: 'Direct requests replaced a headless browser, saving about 150 MB of disk.' },
      { h: 'One look, not many', t: 'All network interfaces are read in a single pass.' },
      { h: 'Passwords stay locked', t: 'Kept in the macOS Keychain and in encrypted storage on Android.' },
    ],
    pins: [
      { at: 'gate', text: 'Login in under 100 ms' },
      { at: 'online', text: 'Online' },
    ],
    askMe: 'how I got rid of the headless browser.',
    stack: ['Python', 'PyObjC', 'Kotlin', 'Jetpack Compose'],
    repo: 'https://github.com/venkatbayanaboina/AutoAuth',
  },
];

export const more = [
  {
    id: 'can',
    title: 'CAN bus attack detector',
    line: 'Spots denial-of-service attacks inside a car’s network. B.Tech project guided by Dr. Arun Raj Kumar P.',
    repo: 'https://github.com/venkatbayanaboina/mitigation-of-dos-attack-in-can-bus',
  },
  {
    id: 'dns',
    title: 'DNS tunnel',
    line: 'A lab demo that hides a file inside ordinary DNS lookups. Security course project.',
    repo: 'https://github.com/venkatbayanaboina/DNS-Tunneling-',
  },
  {
    id: 'campus',
    title: 'Campus Space Scheduler',
    line: 'Android app for booking classrooms, labs and halls without clashes. Team project.',
    repo: 'https://github.com/venkatbayanaboina/Campus-Space-Scheduler',
  },
  {
    id: 'market',
    title: 'NITC Marketplace',
    line: 'Buy, sell, and lost and found for campus. Hackathon team project.',
    repo: 'https://github.com/venkatbayanaboina/synapse_hackathon',
    live: 'https://nitc-marketplace.netlify.app',
  },
];

// Film credits: the job on the left, the crew on the right.
export const credits = [
  { job: 'Languages', crew: ['Python', 'C++', 'Java', 'JavaScript', 'Kotlin', 'SQL'] },
  { job: 'Backend', crew: ['FastAPI', 'Node.js', 'Express', 'Socket.IO', 'Docker'] },
  { job: 'AI', crew: ['LLM tool calling', 'RAG', 'LangGraph', 'FAISS', 'scikit-learn'] },
  { job: 'Data', crew: ['PostgreSQL', 'SQLite', 'MySQL'] },
  { job: 'Operations', crew: ['Prometheus', 'Grafana', 'GitHub Actions'] },
  { job: 'Now learning', crew: ['Networking internals', 'Algorithms', 'Agent evaluation'] },
];
