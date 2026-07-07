import { render, screen } from '@testing-library/vue';
import { describe, expect, it, vi } from 'vitest';

import LineTrendChart from '@/modules/charts/LineTrendChart.vue';

vi.mock('vue-echarts', () => ({
  default: {
    name: 'VChart',
    props: ['option', 'autoresize'],
    template: '<canvas data-testid="echart-canvas"></canvas>'
  }
}));

describe('LineTrendChart', () => {
  it('renders chart canvas wrapper', () => {
    render(LineTrendChart, {
      props: {
        data: [
          { time: '00:00', visits: 100, conversion: 20 },
          { time: '01:00', visits: 150, conversion: 30 }
        ]
      }
    });

    expect(screen.getByTestId('echart-canvas')).toBeTruthy();
  });
});
