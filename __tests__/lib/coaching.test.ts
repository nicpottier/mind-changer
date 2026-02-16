import { coachingPrinciples, gradingRubric, coachSystemPrompt } from '@/data/coaching';

describe('Coaching Principles', () => {
  it('should have 6 coaching principles', () => {
    expect(coachingPrinciples).toHaveLength(6);
  });

  it('each principle should have required fields', () => {
    coachingPrinciples.forEach(principle => {
      expect(principle.id).toBeTruthy();
      expect(principle.name).toBeTruthy();
      expect(principle.description).toBeTruthy();
      expect(principle.positive.length).toBeGreaterThan(0);
      expect(principle.negative.length).toBeGreaterThan(0);
    });
  });

  it('each principle should have unique IDs', () => {
    const ids = coachingPrinciples.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Grading Rubric', () => {
  it('should have all grades A through F', () => {
    expect(gradingRubric.A).toBeDefined();
    expect(gradingRubric.B).toBeDefined();
    expect(gradingRubric.C).toBeDefined();
    expect(gradingRubric.D).toBeDefined();
    expect(gradingRubric.F).toBeDefined();
  });

  it('each grade should have label and description', () => {
    const grades = Object.values(gradingRubric);
    grades.forEach(grade => {
      expect(grade.label).toBeTruthy();
      expect(grade.description).toBeTruthy();
      expect(typeof grade.minPrinciples).toBe('number');
    });
  });

  it('grades should have descending principle requirements', () => {
    expect(gradingRubric.A.minPrinciples).toBeGreaterThan(gradingRubric.B.minPrinciples);
    expect(gradingRubric.B.minPrinciples).toBeGreaterThan(gradingRubric.C.minPrinciples);
    expect(gradingRubric.C.minPrinciples).toBeGreaterThan(gradingRubric.D.minPrinciples);
    expect(gradingRubric.D.minPrinciples).toBeGreaterThan(gradingRubric.F.minPrinciples);
  });
});

describe('Coach System Prompt', () => {
  it('should include key principles', () => {
    expect(coachSystemPrompt).toContain('Genuine Curiosity');
    expect(coachSystemPrompt).toContain('Active Listening');
    expect(coachSystemPrompt).toContain('Shared Values');
    expect(coachSystemPrompt).toContain('Personal Stories');
    expect(coachSystemPrompt).toContain('Respecting Autonomy');
    expect(coachSystemPrompt).toContain('Backfire Effect');
  });

  it('should include grading scale', () => {
    expect(coachSystemPrompt).toContain('A:');
    expect(coachSystemPrompt).toContain('B:');
    expect(coachSystemPrompt).toContain('C:');
    expect(coachSystemPrompt).toContain('D:');
    expect(coachSystemPrompt).toContain('F:');
  });

  it('should specify JSON response format', () => {
    expect(coachSystemPrompt).toContain('JSON');
    expect(coachSystemPrompt).toContain('grade');
    expect(coachSystemPrompt).toContain('summary');
    expect(coachSystemPrompt).toContain('strengths');
    expect(coachSystemPrompt).toContain('improvements');
  });
});
