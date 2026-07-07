<script setup lang="ts">
import { GaugeChart as EchartsGaugeChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsOption } from 'echarts';
import { computed } from 'vue';
import VChart from 'vue-echarts';

use([CanvasRenderer, EchartsGaugeChart, TooltipComponent]);

const props = defineProps<{
  value: number;
}>();

const option = computed<EChartsOption>(() => ({
  tooltip: { formatter: '{a}: {c}%' },
  series: [
    {
      name: '完成率',
      type: 'gauge',
      min: 0,
      max: 100,
      radius: '94%',
      progress: {
        show: true,
        width: 14
      },
      axisLine: {
        lineStyle: {
          width: 14,
          color: [[1, 'rgba(0, 229, 255, 0.16)']]
        }
      },
      axisTick: { show: false },
      splitLine: { distance: 0, length: 8, lineStyle: { color: '#2f5f8f' } },
      axisLabel: { color: '#9db4d7' },
      pointer: { width: 5 },
      detail: {
        valueAnimation: true,
        formatter: '{value}%',
        color: '#e8f7ff',
        fontSize: 32,
        offsetCenter: [0, '62%']
      },
      data: [{ value: props.value }]
    }
  ]
}));
</script>

<template>
  <VChart class="chart" :option="option" autoresize />
</template>

<style scoped>
.chart {
  width: 100%;
  height: calc(100% - 40px);
  min-height: 180px;
}
</style>
