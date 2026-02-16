import { personas, starterPrompts, getPersona, getStarterPrompts } from '@/data/personas';

describe('Personas', () => {
  it('should have exactly 4 personas', () => {
    expect(personas).toHaveLength(4);
  });

  it('should have unique persona IDs', () => {
    const ids = personas.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each persona should have all required fields', () => {
    personas.forEach(persona => {
      expect(persona.id).toBeTruthy();
      expect(persona.name).toBeTruthy();
      expect(persona.age).toBeGreaterThan(0);
      expect(persona.occupation).toBeTruthy();
      expect(persona.location).toBeTruthy();
      expect(persona.avatar).toBeTruthy();
      expect(persona.shortBio).toBeTruthy();
      expect(persona.description).toBeTruthy();
      expect(persona.beliefs.length).toBeGreaterThan(0);
      expect(persona.communicationStyle).toBeTruthy();
      expect(persona.systemPrompt).toBeTruthy();
    });
  });

  it('getPersona should return correct persona by ID', () => {
    const dale = getPersona('rural-conservative');
    expect(dale).toBeDefined();
    expect(dale?.name).toBe('Dale Mitchell');
  });

  it('getPersona should return undefined for invalid ID', () => {
    const result = getPersona('non-existent');
    expect(result).toBeUndefined();
  });
});

describe('Starter Prompts', () => {
  it('should have at least 3 prompts per persona', () => {
    personas.forEach(persona => {
      const prompts = getStarterPrompts(persona.id);
      expect(prompts.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('each prompt should have all required fields', () => {
    starterPrompts.forEach(prompt => {
      expect(prompt.id).toBeTruthy();
      expect(prompt.personaId).toBeTruthy();
      expect(prompt.topic).toBeTruthy();
      expect(prompt.prompt).toBeTruthy();
      expect(prompt.description).toBeTruthy();
    });
  });

  it('all prompt personaIds should reference valid personas', () => {
    starterPrompts.forEach(prompt => {
      const persona = getPersona(prompt.personaId);
      expect(persona).toBeDefined();
    });
  });

  it('getStarterPrompts should return empty array for invalid persona', () => {
    const prompts = getStarterPrompts('non-existent');
    expect(prompts).toEqual([]);
  });
});
