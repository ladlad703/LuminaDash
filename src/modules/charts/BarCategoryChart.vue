<script setup lang="ts">
import { BarChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsOption } from 'echarts';
import { computed } from 'vue';
import VChart from 'vue-echarts';

import type { CategoryPoint } from '@/services/datasource/types';

use([CanvasRenderer, BarChart, GridComponent, TooltipComponent]);

const props = defineProps<{
  data: CategoryPoint[];
}>();

const option = computed<EChartsOption>(() => ({
  color: ['#00e5ff'],
  tooltip: { trigger: 'axis' },
  grid: { left: 38, right: 16, top: 24, bottom: 34 },
  xAxis: {
    type: 'category',
    data: props.data.map((item) => item.name),
    axisLabel: { color: '#9db4d7', interval: 0 },
    axisLine: { lineStyle: { color: '#24446f' } }
  },
  yAxis: {
    type: 'value',
    max: 100,
    splitLine: { lineStyle: { color: 'rgba(82, 168, 255, 0.12)' } },
    axisLabel: { color: '#9db4d7' }
  },
  series: [
    {
      name: '指数',
      type: 'bar',
      barWidth: 18,
      data: props.data.map((item) => item.value),
      itemStyle: {
        borderRadius: [9, 9, 0, 0]
      }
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
  height: calc(100% - 52px);
  min-height: 260px;
}
</style>
