import { describe, expect, test } from '@jest/globals';
import { mask, squish } from '../src/string';

describe('mask and squish', () => {
  test('masks positive and negative slices', () => {
    expect(mask('1234567890', '*', 2, 4)).toBe('12****7890');
    expect(mask('1234567890', '#', -4)).toBe('123456####');
    expect(mask('', '*', 0, 2)).toBe('');
  });

  test('normalizes whitespace', () => {
    expect(squish('  hello\tworld\n again  ')).toBe('hello world again');
    expect(squish('')).toBe('');
  });
});
