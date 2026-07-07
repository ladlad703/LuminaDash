import { render, screen } from '@testing-library/vue';
import { describe, expect, it, vi } from 'vitest';

import KpiCard from '@/modules/widgets/KpiCard.vue';

vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
  callback(performance.now() + 700);
  return 1;
});

vi.stubGlobal('cancelAnimationFrame', () => undefined);

describe('KpiCard', () => {
  it('renders label, value and trend', () => {
    render(KpiCard, {
      props: {
        label: '实时访问',
        value: 12_300,
        unit: '次',
        trend: 8.2,
        icon: '✦'
      }
    });

    expect(screen.getByText('实时访问')).toBeTruthy();
    expect(screen.getByText('1.2万')).toBeTruthy();
    expect(screen.getByText('+8.2%')).toBeTruthy();
  });
});
