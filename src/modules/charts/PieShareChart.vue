<script setup lang="ts">
import { PieChart } from 'echarts/charts';
import { LegendComponent, TooltipComponent } from 'echarts/components';
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsOption } from 'echarts';
import { computed } from 'vue';
import VChart from 'vue-echarts';

import type { SharePoint } from '@/services/datasource/types';

use([CanvasRenderer, PieChart, TooltipComponent, LegendComponent]);

const props = defineProps<{
  data: SharePoint[];
}>();

const option = computed<EChartsOption>(() => ({
  color: ['#00e5ff', '#8b5cf6', '#22c55e', '#f59e0b'],
  tooltip: { trigger: 'item' },
  legend: {
    bottom: 0,
    textStyle: { color: '#9db4d7' }
  },
  series: [
    {
      name: '占比',
      type: 'pie',
      radius: ['48%', '72%'],
      center: ['50%', '44%'],
      data: props.data,
      label: { color: '#d8e7ff' },
      itemStyle: {
        borderColor: '#081428',
        borderWidth: 3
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
  height: calc(100% - 40px);
  min-height: 180px;
}
</style>
