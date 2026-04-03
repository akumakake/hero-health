import { sortHeroesByHealth } from '../src/sort';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const input = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];
    
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    
    expect(sortHeroesByHealth(input)).toEqual(expected);
  });
  
  test('should handle heroes with same health', () => {
    const input = [
      { name: 'воин', health: 50 },
      { name: 'маг', health: 100 },
      { name: 'жрец', health: 50 },
      { name: 'лучник', health: 80 },
    ];
    
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'воин', health: 50 },
      { name: 'жрец', health: 50 },
    ];
    
    expect(sortHeroesByHealth(input)).toEqual(expected);
  });
  
  test('should handle single hero', () => {
    const input = [{ name: 'мечник', health: 10 }];
    const expected = [{ name: 'мечник', health: 10 }];
    
    expect(sortHeroesByHealth(input)).toEqual(expected);
  });
  
  test('should handle empty array', () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });
  
  test('should not mutate original array', () => {
    const input = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ];
    const originalCopy = [...input];
    
    sortHeroesByHealth(input);
    
    expect(input).toEqual(originalCopy);
  });
  
  test('should throw error for non-array input', () => {
    expect(() => sortHeroesByHealth(null)).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth('string')).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth(123)).toThrow('Input must be an array');
    expect(() => sortHeroesByHealth({})).toThrow('Input must be an array');
  });
});