<script setup lang="ts">
import { EffectScatterChart, ScatterChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, VisualMapComponent } from 'echarts/components';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsOption } from 'echarts';
import { computed } from 'vue';
import VChart from 'vue-echarts';

import type { RegionPoint } from '@/services/datasource/types';

use([CanvasRenderer, ScatterChart, EffectScatterChart, GridComponent, TooltipComponent, VisualMapComponent]);

const props = defineProps<{
  data: RegionPoint[];
}>();

const option = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'item',
    formatter: (params) => {
      const data = params.data as [number, number, number, string];
      return `${data[3]}：${data[2]}`;
    }
  },
  grid: { left: 12, right: 12, top: 14, bottom: 14 },
  xAxis: {
    type: 'value',
    min: 20,
    max: 90,
    show: false
  },
  yAxis: {
    type: 'value',
    min: 20,
    max: 90,
    show: false
  },
  visualMap: {
    min: 40,
    max: 100,
    show: false,
    inRange: { color: ['#2563eb', '#00e5ff', '#22c55e'] }
  },
  series: [
    {
      name: '区域强度',
      type: 'scatter',
      symbolSize: (value) => Number(value[2]) / 2.4,
      data: props.data.map((item) => [item.x, item.y, item.value, item.name]),
      label: {
        show: true,
        formatter: (params) => {
          const data = params.data as [number, number, number, string];
          return data[3];
        },
        color: '#d8e7ff',
        position: 'right'
      },
      itemStyle: {
        shadowBlur: 20,
        shadowColor: 'rgba(0, 229, 255, 0.42)'
      }
    },
    {
      name: '流光脉冲',
      type: 'effectScatter',
      symbolSize: (value) => Number(value[2]) / 2.8,
      rippleEffect: { brushType: 'stroke', scale: 4 },
      data: props.data
        .filter((item) => item.value >= 80)
        .map((item) => [item.x, item.y, item.value, item.name])
    }
  ],
  graphic: [
    {
      type: 'rect',
      left: '8%',
      top: '8%',
      shape: { width: 760, height: 250 },
      style: {
        fill: 'rgba(0, 229, 255, 0.04)',
        stroke: 'rgba(0, 229, 255, 0.12)',
        lineWidth: 1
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
  height: 100%;
  min-height: 260px;
}
</style>
