export const CRISIS_REGIONS = Object.freeze([
  { id: 'all', label: 'All Regions' },
  { id: 'kenya', label: 'Kenya' },
  { id: 'africa', label: 'Africa' },
  { id: 'global', label: 'International' },
]);

export const CRISIS_RESOURCES = Object.freeze([
  // Kenya
  {
    regionGroup: 'kenya',
    region: 'Kenya',
    name: 'Kenya Red Cross Psychosocial Support',
    contact: 'Call 1199 (Toll-free)',
    href: 'tel:1199',
    availability: '24/7 toll-free tele-counseling',
  },
  {
    regionGroup: 'kenya',
    region: 'Kenya',
    name: 'Befrienders Kenya',
    contact: 'Call +254 722 178 177',
    href: 'tel:+254722178177',
    availability: 'Mon–Fri 9:00 AM–5:00 PM · Suicide prevention',
  },
  {
    regionGroup: 'kenya',
    region: 'Kenya',
    name: 'Chiromo Hospital Group Crisis Line',
    contact: 'Call 0800 220 000',
    href: 'tel:0800220000',
    availability: '24/7 toll-free psychiatric support',
  },
  {
    regionGroup: 'kenya',
    region: 'Kenya',
    name: 'Kenya National Emergency',
    contact: 'Call 999 or 112',
    href: 'tel:999',
    availability: '24/7 immediate emergency response',
  },

  // Africa
  {
    regionGroup: 'africa',
    region: 'South Africa',
    name: 'SADAG Suicide Crisis Helpline',
    contact: 'Call 0800 567 567',
    href: 'tel:0800567567',
    availability: '24/7 toll-free crisis counseling',
  },
  {
    regionGroup: 'africa',
    region: 'Nigeria',
    name: 'Safe Place Nigeria / MANI',
    contact: 'Call 0800 800 2000',
    href: 'tel:08008002000',
    availability: '24/7 toll-free crisis counseling',
  },
  {
    regionGroup: 'africa',
    region: 'Uganda',
    name: 'Mental Health Uganda',
    contact: 'Call 0800 212 121',
    href: 'tel:0800212121',
    availability: 'Toll-free mental health support',
  },
  {
    regionGroup: 'africa',
    region: 'Ghana',
    name: 'Mental Health Authority Ghana',
    contact: 'Call 0800 678 678',
    href: 'tel:0800678678',
    availability: '24/7 toll-free mental health line',
  },

  // International
  {
    regionGroup: 'global',
    region: 'International',
    name: 'Find A Helpline',
    contact: 'findahelpline.com',
    href: 'https://findahelpline.com/',
    availability: 'Free verified helplines in 170+ countries',
  },
  {
    regionGroup: 'global',
    region: 'International',
    name: 'Befrienders Worldwide',
    contact: 'befrienders.org',
    href: 'https://www.befrienders.org/',
    availability: 'Global emotional support directory',
  },
  {
    regionGroup: 'global',
    region: 'United Kingdom',
    name: 'Samaritans',
    contact: 'Call 116 123',
    href: 'tel:116123',
    availability: '24/7 confidential listening line',
  },
  {
    regionGroup: 'global',
    region: 'US & Canada',
    name: '988 Suicide & Crisis Lifeline',
    contact: 'Call or text 988',
    href: 'tel:988',
    availability: '24/7 free & confidential',
  },
]);

export const FEATURED_GLOBAL_RESOURCES = Object.freeze([
  CRISIS_RESOURCES[0], // Kenya Red Cross 1199
  CRISIS_RESOURCES[1], // Befrienders Kenya +254 722 178 177
  CRISIS_RESOURCES[4], // South Africa SADAG 0800 567 567
  CRISIS_RESOURCES[5], // Nigeria 0800 800 2000
  CRISIS_RESOURCES[8], // Find A Helpline
  CRISIS_RESOURCES[11], // 988 Lifeline
]);

export const CRISIS_RESPONSE_TEMPLATE = [
  'I am really glad you said this out loud, and I want you to know you do not have to carry this alone right now.',
  'Because your immediate safety matters most, please connect with a live counselor who can stay with you right now: in Kenya call 1199 (Kenya Red Cross, 24/7 toll-free), +254 722 178 177 (Befrienders Kenya), or 0800 220 000 (Chiromo); across Africa call 0800 567 567 (South Africa), 0800 800 2000 (Nigeria), 0800 212 121 (Uganda), or 0800 678 678 (Ghana); internationally call or text 988 (US/Canada), 116 123 (UK), or find your local free line at findahelpline.com. If you are in immediate physical danger, call your local emergency number (999 / 112) or go to the nearest hospital.',
  'I am an AI companion and cannot provide emergency care, so reaching out to a real person is the safest step right now. Are you in a physically safe place, and is there someone nearby you could call or sit with while you reach out?',
].join('\n\n');
