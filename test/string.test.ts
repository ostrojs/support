import { describe, test, expect } from "@jest/globals";
import {
    after,
    camel,
    camelCase,
    finish,
    isString,
    kebabCase,
    lower,
    pascal,
    plural,
    pluralStudly,
    replaceAll,
    replaceAllArray,
    replaceArray,
    replaceFirst,
    singular,
    snake,
    snakeCase,
    startCase,
    studly,
    truncate,
    ucfirst,
    uper,
} from '../src/string';

describe('string: an omitted argument behaves like an empty string', () => {
    test('each helper with a default returns an empty string', () => {
        expect(lower()).toBe('');
        expect(uper()).toBe('');
        expect(ucfirst()).toBe('');
        expect(pascal()).toBe('');
        expect(finish()).toBe('');
        expect(after()).toBe('');
        expect(replaceFirst()).toBe('');
        expect(replaceAll()).toBe('');
        expect(replaceArray()).toBe('');
        expect(replaceAllArray()).toBe('');
        expect(pluralStudly()).toBe('');
    });
});

describe('string: camel', () => {
    test('an empty string stays empty', () => {
        expect(camel('')).toBe('');
        expect(camel()).toBe('');
    });

    test('consecutive, leading and trailing separators do not survive', () => {
        expect(camel('--foo-bar--')).toBe('fooBar');
        expect(camel('foo___bar')).toBe('fooBar');
        expect(camel('foo_bar baz-qaz')).toBe('fooBarBazQaz');
    });

    test('a word in capitals keeps its inner capitals', () => {
        expect(camel('XMLHttpRequest')).toBe('xmlHttpRequest');
    });

    test('accented letters are folded', () => {
        expect(camel('déjà vu')).toBe('dejaVu');
    });

    test('a number becomes a string', () => {
        expect(camel(123)).toBe('123');
    });

    test('camelCase is the same helper', () => {
        expect(camelCase('foo bar')).toBe('fooBar');
    });
});

describe('string: snake', () => {
    test('an empty string stays empty', () => {
        expect(snake('')).toBe('');
        expect(snake()).toBe('');
    });

    test('consecutive, leading and trailing separators collapse to one underscore', () => {
        expect(snake('--FOO-BAR--')).toBe('foo_bar');
        expect(snake('a..b')).toBe('a_b');
    });

    test('camelCase and acronyms are split at the word boundary', () => {
        expect(snake('fooBar')).toBe('foo_bar');
        expect(snake('XMLHttpRequest')).toBe('xml_http_request');
    });

    test('snakeCase is the same helper', () => {
        expect(snakeCase('foo bar')).toBe('foo_bar');
    });
});

describe('string: pascal and studly', () => {
    test('an empty string stays empty', () => {
        expect(pascal('')).toBe('');
        expect(studly('')).toBe('');
    });

    test('each word is capitalized and separators are dropped', () => {
        expect(pascal('foo bar')).toBe('FooBar');
        expect(studly('foo_bar')).toBe('FooBar');
    });

    test('accented letters are folded', () => {
        expect(pascal('déjà-vu test')).toBe('DejaVuTest');
    });
});

describe('string: the slug-shaped and limit-shaped helpers', () => {
    // The issue names slug() and limit(), which this package does not have; kebabCase() and
    // truncate() are the helpers that exist for those two jobs.
    test('kebabCase turns words and capitals into one dashed slug', () => {
        expect(kebabCase('fooBar Baz')).toBe('foo-bar-baz');
    });

    test('truncate keeps a string that is shorter than the limit', () => {
        expect(truncate('hello', { length: 10 })).toBe('hello');
    });

    test('truncate cuts at the limit and counts the omission', () => {
        expect(truncate('hello world', { length: 8 })).toBe('hello...');
        expect(truncate('hello world', { length: 8, omission: '…' })).toBe('hello w…');
    });

    test('an empty string stays empty', () => {
        expect(truncate('')).toBe('');
    });
});

describe('string: plural and singular', () => {
    test('an empty string stays empty', () => {
        expect(plural('')).toBe('');
        expect(singular('')).toBe('');
    });

    test('a count of one gives the singular and any other count the plural', () => {
        expect(plural('cat', 1)).toBe('cat');
        expect(plural('cat', 2)).toBe('cats');
        expect(plural('cat', 0)).toBe('cats');
    });

    test('no count keeps the plural form', () => {
        expect(plural('cat')).toBe('cats');
    });

    test('inclusive puts the count in front', () => {
        expect(plural('cat', 1, true)).toBe('1 cat');
        expect(plural('cat', 3, true)).toBe('3 cats');
    });

    test('a word that does not change stays as it is', () => {
        expect(plural('sheep')).toBe('sheep');
    });

    test('a capitalised irregular word keeps its own plural', () => {
        expect(plural('Child')).toBe('Children');
        expect(plural('child', 1)).toBe('child');
    });

    test('singular gives the singular of a regular plural', () => {
        expect(singular('cats')).toBe('cat');
        expect(singular('categories')).toBe('category');
    });

    test('startCase and the small helpers handle an empty string', () => {
        expect(startCase('foo_bar baz')).toBe('Foo Bar Baz');
        expect(startCase('')).toBe('');
        expect(ucfirst('')).toBe('');
        expect(ucfirst('hello')).toBe('Hello');
        expect(lower(null)).toBe('null');
        expect(isString('')).toBe(true);
        expect(isString(0)).toBe(false);
        expect(finish('a.txt', '.txt')).toBe('a.txt');
        expect(finish('a', '.txt')).toBe('a.txt');
    });
});

describe('string: replaceFirst and replaceAll escape RegExp metacharacters', () => {
    test('replaceFirst treats string patterns with metacharacters literally', () => {
        expect(replaceFirst('a.b.c', '.', '-')).toBe('a-b.c');
        expect(replaceFirst('1+1=2+2', '+', '-')).toBe('1-1=2+2');
        expect(replaceFirst('why?how?', '?', '!')).toBe('why!how?');
        expect(replaceFirst('(a)(b)', '(a)', '[x]')).toBe('[x](b)');
        expect(replaceFirst('[a][b]', '[a]', 'x')).toBe('x[b]');
        expect(replaceFirst('cost $5 and $5', '$5', '$10')).toBe('cost $10 and $5');
        expect(replaceFirst('a*b^c{1}|d\\e', '*b^c{1}|d\\e', 'Z')).toBe('aZ');
    });

    test('replaceFirst leaves RegExp patterns untouched', () => {
        expect(replaceFirst('a.b.c', /./, '-')).toBe('-.b.c');
        expect(replaceFirst('foo bar foo', /FOO/i, 'baz')).toBe('baz bar foo');
    });

    test('replaceAll treats string patterns and arrays with metacharacters literally', () => {
        expect(replaceAll('a.b.c', '.', '-')).toBe('a-b-c');
        expect(replaceAll('a+b+c', '+', '-')).toBe('a-b-c');
        expect(replaceAll('a?b?c', '?', '!')).toBe('a!b!c');
        expect(replaceAll('(x) and (x)', '(x)', 'y')).toBe('y and y');
        expect(replaceAll('[0] and [0]', '[0]', '[1]')).toBe('[1] and [1]');
        expect(replaceAll('$5 + $5', '$5', '$9')).toBe('$9 + $9');
        expect(replaceAll('a.b+c?d[0](e)$', ['.', '+', '?', '[0]', '(e)', '$'], '-')).toBe('a-b-c-d---');
    });

    test('replaceAll leaves RegExp patterns untouched', () => {
        expect(replaceAll('a.b.c', /./g, '-')).toBe('-----');
        expect(replaceAll('a1b2c', [/\d/], '#')).toBe('a#b#c');
    });
});
