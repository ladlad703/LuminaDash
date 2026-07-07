<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

import { createLogger } from '@/core/logger';
import { formatDateTime } from '@/core/utils';
import BarCategoryChart from '@/modules/charts/BarCategoryChart.vue';
import GaugeChart from '@/modules/charts/GaugeChart.vue';
import LineTrendChart from '@/modules/charts/LineTrendChart.vue';
import MapChart from '@/modules/charts/MapChart.vue';
import PieShareChart from '@/modules/charts/PieShareChart.vue';
import ScreenContainer from '@/modules/layout/ScreenContainer.vue';
import KpiCard from '@/modules/widgets/KpiCard.vue';
import PanelHeader from '@/modules/widgets/PanelHeader.vue';
import { useDashboardStore } from '@/stores/dashboard';

const logger = createLogger('app');
const store = useDashboardStore();
const now = ref(new Date());

let clockTimer = 0;
let refreshTimer = 0;

const displayTime = computed(() => formatDateTime(now.value));
const statusText = computed(() => (store.error ? '数据异常' : store.isLoading ? '同步中' : '运行中'));

onMounted(async () => {
  await store.loadDashboard();
  logger.info('LuminaDash mounted');

  clockTimer = window.setInterval(() => {
    now.value = new Date();
  }, 1000);

  refreshTimer = window.setInterval(() => {
    void store.refreshRealtime();
  }, 8000);
});

onBeforeUnmount(() => {
  window.clearInterval(clockTimer);
  window.clearInterval(refreshTimer);
});
</script>

<template>
  <ScreenContainer>
    <header class="dash-header">
      <div>
        <p class="eyebrow">Lumina Intelligence Command Center</p>
        <h1>流光大屏 <span>LuminaDash</span></h1>
      </div>
      <div class="header-meta">
        <div class="status-pill">
          <span class="status-dot" />
          {{ statusText }}
        </div>
        <time>{{ displayTime }}</time>
      </div>
    </header>

    <main class="dash-grid">
      <section class="left-column">
        <KpiCard
          v-for="kpi in store.kpis"
          :key="kpi.id"
          :label="kpi.label"
          :value="kpi.value"
          :unit="kpi.unit"
          :trend="kpi.trend"
          :icon="kpi.icon"
        />
      </section>

      <section class="center-column">
        <article class="panel panel-large">
          <PanelHeader title="趋势走势" subtitle="近 12 小时访问与转化趋势" />
          <LineTrendChart :data="store.trend" />
        </article>

        <article class="panel panel-map">
          <PanelHeader title="区域热力" subtitle="核心城市业务流量分布" />
          <MapChart :data="store.regions" />
        </article>
      </section>

      <section class="right-column">
        <article class="panel">
          <PanelHeader title="分类对比" subtitle="产品线数据贡献" />
          <BarCategoryChart :data="store.category" />
        </article>

        <article class="panel split-panel">
          <div class="split-item">
            <PanelHeader title="占比构成" subtitle="渠道来源" compact />
            <PieShareChart :data="store.share" />
          </div>
          <div class="split-item">
            <PanelHeader title="完成率" subtitle="实时目标" compact />
            <GaugeChart :value="store.realtime.completionRate" />
          </div>
        </article>
      </section>
    </main>
  </ScreenContainer>
</template>

<style scoped>
.dash-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 96px;
  padding: 0 28px;
  border: 1px solid rgb(102 240 255 / 22%);
  border-radius: 28px;
  background: linear-gradient(135deg, rgb(18 32 68 / 88%), rgb(9 18 38 / 72%));
  box-shadow: 0 0 40px rgb(40 220 255 / 14%), inset 0 0 28px rgb(123 92 255 / 10%);
}

.eyebrow {
  margin: 0 0 6px;
  color: var(--color-text-muted);
  font-size: 14px;
  letter-spacing: 4px;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  color: var(--color-text);
  font-size: 40px;
  letter-spacing: 4px;
  text-shadow: 0 0 22px rgb(0 229 255 / 58%);
}

h1 span {
  color: var(--color-primary);
}

.header-meta {
  display: flex;
  align-items: center;
  gap: 18px;
  color: var(--color-text);
  font-size: 18px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border: 1px solid rgb(80 255 206 / 26%);
  border-radius: 999px;
  background: rgb(12 35 56 / 68%);
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-success);
  box-shadow: 0 0 16px var(--color-success);
  animation: pulse 1.8s infinite;
}

.dash-grid {
  display: grid;
  grid-template-columns: 390px 1fr 500px;
  gap: 22px;
  height: calc(100% - 118px);
  margin-top: 22px;
}

.left-column,
.center-column,
.right-column {
  display: grid;
  gap: 22px;
  min-height: 0;
}

.left-column {
  grid-template-rows: repeat(4, 1fr);
}

.center-column {
  grid-template-rows: 1.05fr 0.95fr;
}

.right-column {
  grid-template-rows: 0.94fr 1.06fr;
}

.panel {
  position: relative;
  min-height: 0;
  padding: 20px;
  overflow: hidden;
  border: 1px solid rgb(91 235 255 / 20%);
  border-radius: 26px;
  background: linear-gradient(145deg, rgb(14 27 59 / 86%), rgb(7 13 31 / 88%));
  box-shadow: var(--shadow-panel);
}

.panel::before {
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(120deg, transparent, rgb(0 229 255 / 46%), transparent, rgb(140 84 255 / 44%));
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  content: '';
  animation: borderFlow 8s linear infinite;
  pointer-events: none;
}

.panel-large,
.panel-map {
  display: flex;
  flex-direction: column;
}

.split-panel {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
}

.split-item {
  min-height: 0;
}

@media (max-width: 1180px) {
  .dash-grid {
    grid-template-columns: 1fr;
    height: auto;
  }

  .left-column {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto;
  }

  .center-column,
  .right-column {
    grid-template-rows: 420px 420px;
  }
}
</style>
