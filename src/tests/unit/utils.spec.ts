import { describe, expect, it } from 'vitest';

import { clamp, formatCompactNumber } from '@/core/utils';

describe('core utils', () => {
  it('clamps numbers into a closed range', () => {
    expect(clamp(12, 0, 10)).toBe(10);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(6, 0, 10)).toBe(6);
  });

  it('formats large numbers with chinese units', () => {
    expect(formatCompactNumber(12_300)).toBe('1.2万');
    expect(formatCompactNumber(128_000_000)).toBe('1.3亿');
  });
});
