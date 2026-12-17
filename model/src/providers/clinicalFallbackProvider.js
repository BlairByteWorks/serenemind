function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function extractMeaningfulSnippet(text) {
  const clean = String(text || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean) return '';
  const sentence = clean.split(/(?<=[.!?])\s+/)[0] || clean;
  const normalized = sentence.replace(/[.!?]+$/, '').trim();
  if (normalized.length <= 72) return normalized;
  return `${normalized.slice(0, 69).trimEnd()}...`;
}

function pickVariant(options, turnCount) {
  return options[(Math.max(1, turnCount) - 1) % options.length];
}

function buildOpeningReflection({ latestText, intake, mood }) {
  const themes = intake.latestThemes.length > 0 ? intake.latestThemes : intake.themes.map((t) => t.id);
  const primaryTheme = themes[0] || null;
  const snippet = extractMeaningfulSnippet(latestText);
  const turn = intake.turnCount;

  if (primaryTheme === 'anxiety') {
    return pickVariant(
      [
        `When worry stays switched on like that, it can feel as if your mind never gets a quiet corner to rest.`,
        `That constant background alert takes real energy to carry, especially when your thoughts keep scanning ahead for what might go wrong.`,
        `It makes complete sense that your nervous system feels keyed up when so much feels uncertain at once.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'overwhelm') {
    return pickVariant(
      [
        `Carrying that much pressure without a real pause makes even ordinary decisions start feeling twice as heavy.`,
        `When everything asks for your attention at the same time, exhaustion is not a personal failing — it is a signal that your capacity has been stretched thin.`,
        `It sounds like you have been holding a lot together on your own, and your mind is asking for room to set some of it down.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'sleep') {
    return pickVariant(
      [
        `Nighttime has a way of turning quiet worries much louder once the distractions of the day fade away.`,
        `Lying awake while your mind replays the day can leave you feeling drained before tomorrow even begins.`,
        `It is deeply frustrating when your body longs for rest, yet your thoughts refuse to clock out.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'relationships') {
    return pickVariant(
      [
        `Strain with people who matter to us tends to sit closer to the chest than almost anything else.`,
        `When connection feels tense or one-sided, it is natural to feel both hurt and unsure of how much of yourself to show.`,
        `Navigating closeness and boundaries at the same time can leave you carrying a quiet ache alongside frustration.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'work') {
    return pickVariant(
      [
        `Sustained pressure around performance has a way of following you home long after the workday ends.`,
        `When expectations keep rising without enough recovery in between, even capable people begin feeling worn down and second-guessing themselves.`,
        `It sounds like the weight of what is expected of you has been crowding out space to simply breathe.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'self-worth') {
    return pickVariant(
      [
        `That inner voice sounds noticeably harsher toward you than you would likely ever be toward someone you care about.`,
        `Holding onto self-criticism like that can make a single hard moment feel like a verdict on who you are.`,
        `It takes honesty to name that kind of self-doubt out loud, especially when it has been running quietly in the background.`,
      ],
      turn
    );
  }

  if (primaryTheme === 'grief' || primaryTheme === 'sadness') {
    return pickVariant(
      [
        `There is a real heaviness in what you shared, and you do not have to rush past it or pretend it feels lighter than it is.`,
        `Sitting with sadness or loss takes quiet courage, especially when the world around you keeps moving at its usual pace.`,
        `It sounds like your heart has been carrying something tender that deserves unhurried space rather than quick fixes.`,
      ],
      turn
    );
  }

  if (mood === 'drained' || mood === 'low') {
    return `Thank you for bringing this here even while energy feels low. Sharing "${snippet}" already gives us a real place to pause and look gently together.`;
  }

  return pickVariant(
    [
      `Pause for a second with what you just named — "${snippet}" carries real weight, and slowing down to put words around it is a steadying place to start.`,
      `Putting that into words starts turning a tangled feeling into something we can look at calmly, one piece at a time.`,
      `There is something important sitting beneath what you just shared, and we can take our time unpacking it without rushing to an answer.`,
    ],
    turn
  );
}

function buildModalityIntervention({ modality, intake }) {
  const pattern = intake.cognitivePatterns[0]?.id || null;
  const turn = intake.turnCount;

  if (modality === 'cbt') {
    if (pattern === 'all_or_nothing') {
      return `Notice how the mind can slip into absolute terms ("always" or "never") when stress peaks — it makes the situation feel completely locked in. Looking for even one small exception often loosens that grip without minimizing how hard things feel.`;
    }
    if (pattern === 'catastrophizing') {
      return `Anxious thoughts love jumping straight to the steepest worst-case ending and treating it as a certainty. Separating the fearful prediction from the concrete facts right in front of you can bring the volume down a notch.`;
    }
    if (pattern === 'should_rules') {
      return `Notice the quiet "should" rule underneath this — rigid expectations often add a second layer of guilt on top of an already demanding situation. Testing whether that rule is truly fair right now can open up breathing room.`;
    }
    if (pattern === 'mind_reading') {
      return `When we feel raw or stressed, it is easy to assume we know exactly how others are judging us, even without clear evidence. Checking what we actually observed versus what our worry filled in can steady our footing.`;
    }
    return pickVariant(
      [
        `From a CBT lens, strong emotions are often fueled by a fast automatic thought running just underneath them — sometimes half-noticed, yet treated as indisputable fact.`,
        `One gentle step here is separating what actually happened from the story your stressed mind is adding onto it, so we can examine both with clear eyes.`,
      ],
      turn
    );
  }

  if (modality === 'act') {
    return pickVariant(
      [
        `Instead of fighting to force this feeling away immediately, we can notice it as a difficult wave moving through you — something you are experiencing, not the entirety of who you are. Often, painful emotions point directly toward something you genuinely value.`,
        `Even while discomfort is sitting right beside you, you still get to choose how gently you treat yourself in this next hour. Holding space for the feeling does not mean surrendering to it.`,
      ],
      turn
    );
  }

  if (modality === 'grounding') {
    return pickVariant(
      [
        `Before we analyze anything further, let's give your body a brief anchor. Drop your shoulders half an inch, unclench your jaw, and take one slow breath in for four counts, then exhale gently for six counts.`,
        `Let's come out of racing thoughts for ten seconds: feel both feet resting against the floor, notice the support of the chair beneath you, and let your next exhale be slightly longer than your inhale.`,
      ],
      turn
    );
  }

  // reflective default
  if (intake.phase === 'integration') {
    return `Stepping back across what you have shared in this conversation, a clearer thread is starting to emerge — you are not just reacting to surface stress, you are noticing what genuinely needs care and protection in your life.`;
  }
  if (intake.phase === 'deepening') {
    return `As you stay with this a little longer, it often helps to notice not just the events themselves, but the quiet emotional need underneath — whether that is rest, fairness, reassurance, or space to breathe.`;
  }
  return `You do not need to have the whole solution mapped out right now; simply naming which part feels most raw helps take some of the fog out of it.`;
}

function buildPrecisionQuestion({ modality, intake }) {
  const themes = intake.latestThemes.length > 0 ? intake.latestThemes : intake.themes.map((t) => t.id);
  const primaryTheme = themes[0] || null;
  const turn = intake.turnCount;

  if (modality === 'grounding') {
    return pickVariant(
      [
        `After that longer exhale, where in your body do you notice even a small amount of tension — or a slight softening?`,
        `Looking around the room right now, what is one calm, ordinary detail your eyes can rest on while your breathing slows?`,
      ],
      turn
    );
  }

  if (modality === 'cbt') {
    return pickVariant(
      [
        `If you pause and listen closely, what is the single loudest thought running underneath that feeling right now?`,
        `If a close friend were in this exact moment telling you the same story, what grounded truth would you gently remind them of?`,
        `What piece of concrete evidence in your recent experience pushes back against the harshest version of that thought?`,
      ],
      turn
    );
  }

  if (modality === 'act') {
    return pickVariant(
      [
        `Beneath the frustration or heaviness here, what value or part of your life is this feeling trying to protect?`,
        `Even if this feeling lingers quietly in the background today, what is one small, kind action that would still align with who you want to be?`,
      ],
      turn
    );
  }

  if (primaryTheme === 'sleep') {
    return pickVariant(
      [
        `When your head hits the pillow, which specific thought tends to circle back first?`,
        `What usually happens in the hour right before you try to sleep that keeps your mind switched on?`,
      ],
      turn
    );
  }

  if (primaryTheme === 'relationships') {
    return pickVariant(
      [
        `What is the part of this interaction that stayed with you the most afterward?`,
        `If you could express what you needed in that moment without worrying about how it would land, what would you say?`,
      ],
      turn
    );
  }

  if (primaryTheme === 'work' || primaryTheme === 'overwhelm') {
    return pickVariant(
      [
        `Of everything currently sitting on your plate, which single piece is draining the most energy right now?`,
        `When did you last feel genuinely off-duty, and what makes it hardest to give yourself that pause?`,
      ],
      turn
    );
  }

  if (intake.phase === 'integration') {
    return `As we look at what surfaced today, what is one gentle boundary or shift that feels realistic for you over the next day or two?`;
  }

  return pickVariant(
    [
      `Which part of what you are carrying right now feels the heaviest when you sit quietly with it?`,
      `When this feeling shows up most strongly during your day, what is usually happening right before it?`,
      `What do you sense you need most right now — space to simply vent, clarity on a decision, or a way to steady your nervous system?`,
    ],
    turn
  );
}

export function createClinicalFallbackProvider() {
  async function stream({ messages, modality = 'reflective', mood = null, intakeContext, signal, onToken }) {
    const latestText = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
    const intake = intakeContext || { turnCount: 1, phase: 'opening', themes: [], latestThemes: [], cognitivePatterns: [] };

    const opening = buildOpeningReflection({ latestText, intake, mood });
    const middle = buildModalityIntervention({ modality, intake });
    const question = buildPrecisionQuestion({ modality, intake });

    const fullReply = `${opening}\n\n${middle}\n\n${question}`;
    const chunks = fullReply.match(/\S+\s*|\n+/g) || [fullReply];

    for (const chunk of chunks) {
      await sleep(16, signal);
      onToken(chunk);
    }

    return fullReply;
  }

  return {
    id: 'clinical-local',
    label: 'SereneMind Clinical Engine',
    model: 'serenemind-clinical-v2',
    isExternalLLM: false,
    stream,
    complete: null,
  };
}
