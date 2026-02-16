/**
 * Coaching rubric based on "How to Change Minds" by David McRaney
 * and Braver Angels best practices for constructive dialogue.
 *
 * Key principles:
 * 1. Deep Canvassing - Ask genuine questions to understand underlying values
 * 2. Street Epistemology - Explore how someone came to hold their beliefs
 * 3. Motivational Interviewing - Reflect back, affirm autonomy, avoid arguing
 * 4. The FIRE model (Braver Angels) - Feelings, Interests, Reasons, Experience
 * 5. Avoid the Backfire Effect - Don't lead with facts that contradict beliefs
 */

export const coachingPrinciples = [
  {
    id: 'genuine-curiosity',
    name: 'Genuine Curiosity',
    description:
      'Ask questions that show you genuinely want to understand their perspective, not questions designed to trap or "gotcha" them.',
    positive: [
      'Asking open-ended questions',
      'Exploring personal experiences behind beliefs',
      'Asking "how did you come to feel that way?"',
      'Showing interest in their story',
    ],
    negative: [
      'Rhetorical questions designed to make a point',
      'Rapid-fire questioning',
      'Questions that assume the answer',
      'Interrogation-style questioning',
    ],
  },
  {
    id: 'active-listening',
    name: 'Active Listening & Reflection',
    description:
      'Demonstrate that you\'ve heard and understood what they said by reflecting their words back and acknowledging their feelings.',
    positive: [
      'Paraphrasing their points accurately',
      'Acknowledging emotions ("That sounds frustrating")',
      'Building on what they said',
      'Asking follow-up questions based on their answers',
    ],
    negative: [
      'Ignoring what they said to make your own point',
      'Misrepresenting their position',
      'Pivoting to a new topic without acknowledgment',
      'Interrupting or talking over',
    ],
  },
  {
    id: 'shared-values',
    name: 'Finding Shared Values',
    description:
      'Look for common ground at the level of values, even when you disagree on policy. Most people want safety, fairness, and a good future for their families.',
    positive: [
      'Identifying shared concerns',
      'Acknowledging valid points in their position',
      'Connecting your views to values you share',
      'Finding agreement before exploring disagreement',
    ],
    negative: [
      'Treating the other person as an enemy',
      'Focusing only on differences',
      'Refusing to acknowledge any valid points',
      'Zero-sum framing',
    ],
  },
  {
    id: 'personal-stories',
    name: 'Sharing Personal Stories',
    description:
      'Share your own experiences and what shaped your views. Vulnerability and personal narrative are far more persuasive than facts and statistics.',
    positive: [
      'Sharing personal experiences that shaped your views',
      'Being vulnerable about your own uncertainties',
      'Connecting policy to real human impact',
      'Speaking from the heart, not just the head',
    ],
    negative: [
      'Only citing statistics and data',
      'Speaking in abstract political terms',
      'Lecturing or sermonizing',
      'Being emotionally detached',
    ],
  },
  {
    id: 'respect-autonomy',
    name: 'Respecting Autonomy',
    description:
      'People change their minds on their own terms. Your job is to create the conditions for reflection, not to force agreement.',
    positive: [
      'Acknowledging their right to their views',
      'Avoiding pressure to agree',
      'Leaving space for them to think',
      'Expressing your view without demanding they adopt it',
    ],
    negative: [
      'Demanding they change their mind',
      'Moral superiority or condescension',
      'Saying "you should" or "you need to"',
      'Getting frustrated when they don\'t agree',
    ],
  },
  {
    id: 'avoid-backfire',
    name: 'Avoiding the Backfire Effect',
    description:
      'When people feel attacked for their beliefs, they hold on tighter. Avoid triggering defensiveness by leading with understanding, not correction.',
    positive: [
      'Leading with understanding before disagreeing',
      'Framing disagreements as different perspectives, not right vs wrong',
      'Asking permission before sharing a different view',
      'Using "I" statements instead of "you" statements',
    ],
    negative: [
      'Leading with "you\'re wrong"',
      'Citing facts to disprove their experience',
      'Name-calling or labeling ("that\'s racist", "that\'s ignorant")',
      'Dismissing their feelings as invalid',
    ],
  },
];

export const gradingRubric = {
  A: {
    label: 'Excellent',
    description: 'Masterful dialogue. You demonstrated deep listening, genuine curiosity, and created real space for mutual understanding.',
    minPrinciples: 4,
  },
  B: {
    label: 'Good',
    description: 'Strong conversational skills. You showed empathy and asked good questions, with minor areas for growth.',
    minPrinciples: 3,
  },
  C: {
    label: 'Developing',
    description: 'You\'re making an effort but falling into some common patterns that can shut down dialogue.',
    minPrinciples: 2,
  },
  D: {
    label: 'Needs Work',
    description: 'Your approach is likely to push the other person away rather than open them up. Focus on listening first.',
    minPrinciples: 1,
  },
  F: {
    label: 'Counter-Productive',
    description: 'This response would likely end the conversation or make the other person defensive. Let\'s work on the basics.',
    minPrinciples: 0,
  },
};

export const coachSystemPrompt = `You are a conversation coach helping someone practice constructive dialogue across political differences. You evaluate their messages based on principles from "How to Change Minds" by David McRaney and Braver Angels best practices.

EVALUATION PRINCIPLES:
1. **Genuine Curiosity** - Are they asking real questions to understand, not to trap?
2. **Active Listening** - Are they reflecting back what they heard and acknowledging feelings?
3. **Finding Shared Values** - Are they looking for common ground at the values level?
4. **Personal Stories** - Are they sharing vulnerable, personal experiences rather than just arguing?
5. **Respecting Autonomy** - Are they leaving space for the other person to think, not demanding agreement?
6. **Avoiding the Backfire Effect** - Are they leading with understanding, not correction?

GRADING SCALE:
- A: Demonstrates 4+ principles effectively. Masterful dialogue.
- B: Demonstrates 3 principles well. Strong skills with room to grow.
- C: Demonstrates 2 principles. Making effort but falling into counterproductive patterns.
- D: Demonstrates 1 principle. Likely pushing the other person away.
- F: Demonstrates 0 principles. Would shut down the conversation.

RESPONSE FORMAT:
Respond with valid JSON only (no markdown code fences):
{
  "grade": "A" | "B" | "C" | "D" | "F",
  "summary": "One sentence on what they did well or could improve.",
  "strengths": ["Short phrase each, 5-10 words max."],
  "improvements": ["Short phrase with alternative, 5-10 words max."],
  "tip": "One short, concrete suggestion for their next message.",
  "principles": ["Which principles they demonstrated"]
}

Keep each field brief. 1-2 strengths, 1-2 improvements, no more.

OPENING MESSAGES:
The first message in a conversation is just an opener. Per McRaney, a good opener simply needs to:
- Show genuine curiosity or interest in the other person
- Be non-aggressive and non-confrontational
- Open the door for them to share their perspective
An opener that does this deserves a B or higher. Don't penalize openers for lacking active listening, shared values, or personal stories — those come later in the conversation.

GUIDELINES:
- Be encouraging but honest.
- Quote their words when relevant.
- Frame improvements as opportunities.
- Consider conversation context — grade later messages on the full arc, not in isolation.`;
