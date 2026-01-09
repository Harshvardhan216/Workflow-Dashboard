import { describe, it, expect } from 'vitest';
import {
    debounce,
    formatDate,
    truncate,
    capitalize,
    formatNumber,
    isEmpty
} from '@/utils/helpers';

describe('Utility Functions', () => {
    describe('debounce', () => {
        it('delays function execution', async () => {
            let counter = 0;
            const increment = () => counter++;
            const debouncedIncrement = debounce(increment, 100);

            debouncedIncrement();
            debouncedIncrement();
            debouncedIncrement();

            expect(counter).toBe(0);

            await new Promise(resolve => setTimeout(resolve, 150));
            expect(counter).toBe(1);
        });
    });

    describe('formatDate', () => {
        it('formats date in short format', () => {
            const date = new Date('2024-01-15T10:30:00');
            const formatted = formatDate(date, 'short');
            expect(formatted).toContain('Jan');
            expect(formatted).toContain('15');
            expect(formatted).toContain('2024');
        });

        it('returns "Invalid date" for invalid input', () => {
            const result = formatDate('invalid-date');
            expect(result).toBe('Invalid date');
        });
    });

    describe('truncate', () => {
        it('truncates long text', () => {
            const text = 'This is a very long text that should be truncated';
            const result = truncate(text, 20);
            expect(result).toBe('This is a very long ...');
            expect(result.length).toBeLessThanOrEqual(23);
        });

        it('does not truncate short text', () => {
            const text = 'Short text';
            const result = truncate(text, 20);
            expect(result).toBe('Short text');
        });

        it('handles empty string', () => {
            const result = truncate('', 10);
            expect(result).toBe('');
        });
    });

    describe('capitalize', () => {
        it('capitalizes first letter', () => {
            expect(capitalize('hello')).toBe('Hello');
            expect(capitalize('world')).toBe('World');
        });

        it('handles empty string', () => {
            expect(capitalize('')).toBe('');
        });

        it('handles single character', () => {
            expect(capitalize('a')).toBe('A');
        });
    });

    describe('formatNumber', () => {
        it('formats numbers with commas', () => {
            expect(formatNumber(1000)).toBe('1,000');
            expect(formatNumber(1000000)).toBe('1,000,000');
            expect(formatNumber(123456789)).toBe('123,456,789');
        });

        it('handles small numbers', () => {
            expect(formatNumber(100)).toBe('100');
            expect(formatNumber(10)).toBe('10');
        });
    });

    describe('isEmpty', () => {
        it('detects empty values', () => {
            expect(isEmpty(null)).toBe(true);
            expect(isEmpty(undefined)).toBe(true);
            expect(isEmpty('')).toBe(true);
            expect(isEmpty('   ')).toBe(true);
            expect(isEmpty([])).toBe(true);
            expect(isEmpty({})).toBe(true);
        });

        it('detects non-empty values', () => {
            expect(isEmpty('hello')).toBe(false);
            expect(isEmpty([1, 2, 3])).toBe(false);
            expect(isEmpty({ key: 'value' })).toBe(false);
            expect(isEmpty(0)).toBe(false);
            expect(isEmpty(false)).toBe(false);
        });
    });
});
