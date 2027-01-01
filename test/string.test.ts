import { describe, expect, test } from '@jest/globals';
import { camelCase, kebabCase, plural, pluralStudly, snakeCase, truncate } from '../src/string';

describe('string helper edge cases', () => {
  test('normalizes empty and punctuation-heavy names', () => {
    expect(kebabCase('')).toBe('');
    expect(kebabCase('Hello, world!')).toBe('hello-world');
    expect(camelCase('hello---world')).toBe('helloWorld');
    expect(snakeCase('hello---world')).toBe('hello_world');
  });

  test('handles unicode input and repeated separators', () => {
    expect(kebabCase('Über Café')).toBe('uber-cafe');
    expect(snakeCase('  hello   world  ')).toBe('hello_world');
    expect(camelCase('hello___world')).toBe('helloWorld');
  });

  test('keeps plural and limit edge cases explicit', () => {
    expect(plural('')).toBe('');
    expect(pluralStudly('')).toBe('');
    expect(truncate('', { length: 4 })).toBe('');
    expect(truncate('abcdefgh', { length: 4 })).toBe('a...');
  });
});
