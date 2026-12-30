import { describe, it, expect } from 'vitest';
import { toStars } from '@/utils/normalization';

describe('toStars', () => {
	it('fills as many stars as the rounded rating', () => {
		expect(toStars(3)).toBe('★★★☆☆');
	});

	it('rounds to the nearest star', () => {
		expect(toStars(4.6)).toBe('★★★★★');
		expect(toStars(4.4)).toBe('★★★★☆');
	});

	it('keeps the result between 0 and 5 stars', () => {
		expect(toStars(-2)).toBe('☆☆☆☆☆');
		expect(toStars(9)).toBe('★★★★★');
	});
});
