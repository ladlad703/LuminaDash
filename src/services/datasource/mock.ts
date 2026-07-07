import {
  categoryData,
  kpiData,
  realtimeData,
  regionData,
  shareData,
  trendData
} from '@/mock/dashboard.data';
import type {
  CategoryPoint,
  DashboardDataSource,
  Kpi,
  RealtimeMetric,
  RegionPoint,
  SharePoint,
  TrendPoint
} from '@/services/datasource/types';

function delay<T>(data: T, ms = 120): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(structuredClone(data)), ms);
  });
}

export class MockDataSource implements DashboardDataSource {
  readonly kind = 'mock' as const;

  getKpis(): Promise<Kpi[]> {
    return delay(kpiData);
  }

  getTrend(): Promise<TrendPoint[]> {
    return delay(trendData);
  }

  getCategory(): Promise<CategoryPoint[]> {
    return delay(categoryData);
  }

  getShare(): Promise<SharePoint[]> {
    return delay(shareData);
  }

  getRealtime(): Promise<RealtimeMetric> {
    const dynamic = {
      ...realtimeData,
      completionRate: Math.min(98, realtimeData.completionRate + Math.round(Math.random() * 6)),
      activeUsers: realtimeData.activeUsers + Math.round(Math.random() * 1800),
      pulseDelta: Math.round(90 + Math.random() * 150)
    };

    return delay(dynamic);
  }

  getRegions(): Promise<RegionPoint[]> {
    return delay(regionData);
  }
}
