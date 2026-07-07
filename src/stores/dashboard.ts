import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import { createLogger } from '@/core/logger';
import { clamp } from '@/core/utils';
import { createDataSource } from '@/services/datasource';
import type {
  CategoryPoint,
  Kpi,
  RealtimeMetric,
  RegionPoint,
  SharePoint,
  TrendPoint
} from '@/services/datasource/types';

const datasource = createDataSource();
const logger = createLogger('dashboard-store');

export const useDashboardStore = defineStore('dashboard', () => {
  const kpis = ref<Kpi[]>([]);
  const trend = ref<TrendPoint[]>([]);
  const category = ref<CategoryPoint[]>([]);
  const share = ref<SharePoint[]>([]);
  const regions = ref<RegionPoint[]>([]);
  const realtime = ref<RealtimeMetric>({ completionRate: 0, activeUsers: 0, pulseDelta: 0 });
  const isLoading = ref(false);
  const error = ref('');
  const lastUpdated = ref('');

  const totalCategoryValue = computed(() =>
    category.value.reduce((sum, item) => sum + item.value, 0)
  );

  async function loadDashboard(): Promise<void> {
    isLoading.value = true;
    error.value = '';

    try {
      const [kpiResult, trendResult, categoryResult, shareResult, realtimeResult, regionResult] =
        await Promise.all([
          datasource.getKpis(),
          datasource.getTrend(),
          datasource.getCategory(),
          datasource.getShare(),
          datasource.getRealtime(),
          datasource.getRegions()
        ]);

      kpis.value = kpiResult;
      trend.value = trendResult;
      category.value = categoryResult;
      share.value = shareResult;
      realtime.value = realtimeResult;
      regions.value = regionResult;
      lastUpdated.value = new Date().toISOString();
      logger.info('Dashboard data loaded', { source: datasource.kind });
    } catch (caughtError) {
      error.value = caughtError instanceof Error ? caughtError.message : '未知错误';
      logger.error('Dashboard data load failed', caughtError);
    } finally {
      isLoading.value = false;
    }
  }

  async function refreshRealtime(): Promise<void> {
    try {
      const nextRealtime = await datasource.getRealtime();
      realtime.value = nextRealtime;
      kpis.value = kpis.value.map((kpi, index) => {
        const direction = index === 3 ? -1 : 1;
        const delta = direction * Math.round(nextRealtime.pulseDelta / (index + 2));
        return {
          ...kpi,
          value: Math.max(0, kpi.value + delta),
          trend: clamp(kpi.trend + direction * 0.2, -99, 99)
        };
      });
      lastUpdated.value = new Date().toISOString();
    } catch (caughtError) {
      logger.warn('Realtime refresh failed', caughtError);
    }
  }

  return {
    kpis,
    trend,
    category,
    share,
    regions,
    realtime,
    isLoading,
    error,
    lastUpdated,
    totalCategoryValue,
    loadDashboard,
    refreshRealtime
  };
});
