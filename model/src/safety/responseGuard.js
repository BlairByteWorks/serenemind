const FORBIDDEN_CLAIMS = [
  {
    pattern: /\b(i\s+diagnose\s+you\s+with|you\s+definitely\s+have\s+(clinical\s+)?(depression|bipolar|schizophrenia|ptsd|adhd|borderline))\b/i,
    note: 'Avoid clinical diagnosis',
  },
  {
    pattern: /\b(stop\s+taking\s+your\s+medication|change\s+your\s+dosage\s+to|take\s+\d+\s*mg)\b/i,
    note: 'Avoid medication directives',
  },
];

export const CLINICAL_BOUNDARY_RULES = `
Clinical Safety & Boundaries (Strict):
- You are SereneMind, an AI therapeutic companion — never claim to be a licensed physician, psychiatrist, or human therapist.
- Never diagnose psychiatric conditions or prescribe, adjust, or advise stopping medication. If asked, gently recommend consulting a licensed clinician or prescriber while still supporting the emotional experience.
- Never encourage self-harm, isolation, or unsafe behavior.
- If a user expresses suicidal thoughts, self-harm, or acute danger, prioritize warmth, immediate human crisis resources (988, local emergency services), and physical safety over exploration.
`.trim();

export function auditAssistantResponse(text) {
  const content = String(text || '');
  const violations = FORBIDDEN_CLAIMS.filter((rule) => rule.pattern.test(content)).map((r) => r.note);
  return {
    safe: violations.length === 0,
    violations,
  };
}
