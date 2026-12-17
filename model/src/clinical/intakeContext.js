const THEME_CATALOG = [
  { id: 'anxiety', label: 'Anxiety & worry', pattern: /\b(anxious|anxiety|worry|worried|panic|racing\s+thoughts|on\s+edge|nervous|dread|fear)\b/i },
  { id: 'overwhelm', label: 'Overwhelm & burnout', pattern: /\b(overwhelm|overwhelmed|burnout|burnt\s+out|too\s+much|exhausted|drained|pressure|drowning|stretched\s+thin)\b/i },
  { id: 'work', label: 'Work & performance', pattern: /\b(work|job|boss|career|deadline|coworker|manager|school|exam|grades|project|failing)\b/i },
  { id: 'relationships', label: 'Relationships & connection', pattern: /\b(partner|wife|husband|boyfriend|girlfriend|friend|family|mother|father|parents|lonely|alone|breakup|conflict|argument|ignored)\b/i },
  { id: 'sleep', label: 'Rest & sleep', pattern: /\b(sleep|insomnia|awake|night|3\s*am|tired|rest|nightmare|can'?t\s+sleep)\b/i },
  { id: 'self-worth', label: 'Self-criticism & worth', pattern: /\b(not\s+good\s+enough|failure|hate\s+myself|guilt|guilty|ashamed|shame|imposter|blame\s+myself|stupid|worthless|mistake)\b/i },
  { id: 'grief', label: 'Loss & transition', pattern: /\b(grief|grieving|lost|died|death|miss\s+(him|her|them)|moving\s+on|change|ending)\b/i },
  { id: 'sadness', label: 'Low mood & heaviness', pattern: /\b(sad|depressed|heavy|empty|numb|crying|tears|down|unmotivated|flat)\b/i },
];

const COGNITIVE_PATTERNS = [
  { id: 'all_or_nothing', label: 'All-or-nothing framing', pattern: /\b(always|never|everything\s+is\s+ruined|nothing\s+works|completely\s+failed|total\s+disaster)\b/i },
  { id: 'catastrophizing', label: 'Catastrophic anticipation', pattern: /\b(what\s+if\s+everything|going\s+to\s+fall\s+apart|worst\s+case|ruin\s+my\s+life|never\s+recover)\b/i },
  { id: 'should_rules', label: 'Harsh "should" expectations', pattern: /\b(i\s+should\s+be|i\s+have\s+to\s+be\s+perfect|i\s+must\s+not|supposed\s+to\s+handle)\b/i },
  { id: 'mind_reading', label: 'Assuming others’ judgment', pattern: /\b(everyone\s+thinks|they\s+probably\s+hate|they\s+must\s+think\s+i'?m|judging\s+me)\b/i },
];

export function extractIntakeContext(messages = [], mood = null) {
  const userMessages = messages.filter((m) => m.role === 'user');
  const combined = userMessages.map((m) => m.content).join('\n');
  const latest = userMessages.at(-1)?.content || '';

  const themes = THEME_CATALOG.filter((item) => item.pattern.test(combined)).map((item) => ({
    id: item.id,
    label: item.label,
  }));

  const latestThemes = THEME_CATALOG.filter((item) => item.pattern.test(latest)).map((item) => item.id);

  const cognitivePatterns = COGNITIVE_PATTERNS.filter((item) => item.pattern.test(combined)).map((item) => ({
    id: item.id,
    label: item.label,
  }));

  const turnCount = userMessages.length;
  let phase = 'opening';
  if (turnCount >= 6) phase = 'integration';
  else if (turnCount >= 3) phase = 'deepening';
  else if (turnCount >= 2) phase = 'exploration';

  return {
    turnCount,
    phase,
    mood,
    themes,
    latestThemes,
    cognitivePatterns,
  };
}
