<script setup lang="ts">
import { CanvasRenderer } from 'echarts/renderers';
import { LineChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { use } from 'echarts/core';
import type { EChartsOption } from 'echarts';
import { computed } from 'vue';
import VChart from 'vue-echarts';

import type { TrendPoint } from '@/services/datasource/types';

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent, LegendComponent]);

const props = defineProps<{
  data: TrendPoint[];
}>();

const option = computed<EChartsOption>(() => ({
  color: ['#00e5ff', '#8b5cf6'],
  tooltip: { trigger: 'axis' },
  legend: {
    right: 12,
    top: 0,
    textStyle: { color: '#9db4d7' }
  },
  grid: { left: 42, right: 24, top: 48, bottom: 32 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: props.data.map((item) => item.time),
    axisLine: { lineStyle: { color: '#24446f' } },
    axisLabel: { color: '#9db4d7' }
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: 'rgba(82, 168, 255, 0.12)' } },
    axisLabel: { color: '#9db4d7' }
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      smooth: true,
      data: props.data.map((item) => item.visits),
      areaStyle: { opacity: 0.16 },
      symbolSize: 7
    },
    {
      name: '转化量',
      type: 'line',
      smooth: true,
      data: props.data.map((item) => item.conversion),
      areaStyle: { opacity: 0.12 },
      symbolSize: 7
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
  height: 100%;
  min-height: 260px;
}
</style>
