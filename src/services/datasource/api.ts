import { env } from '@/core/config/env';
import { createLogger } from '@/core/logger';
import type {
  CategoryPoint,
  DashboardDataSource,
  Kpi,
  RealtimeMetric,
  RegionPoint,
  SharePoint,
  TrendPoint
} from '@/services/datasource/types';

const logger = createLogger('api-datasource');

async function requestJson<T>(path: string): Promise<T> {
  const endpoint = `${env.apiBaseUrl}${path}`;
  const response = await fetch(endpoint, {
    headers: {
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    logger.error('API request failed', { endpoint, status: response.status });
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export class ApiDataSource implements DashboardDataSource {
  readonly kind = 'api' as const;

  getKpis(): Promise<Kpi[]> {
    return requestJson<Kpi[]>('/kpis');
  }

  getTrend(): Promise<TrendPoint[]> {
    return requestJson<TrendPoint[]>('/trend');
  }

  getCategory(): Promise<CategoryPoint[]> {
    return requestJson<CategoryPoint[]>('/category');
  }

  getShare(): Promise<SharePoint[]> {
    return requestJson<SharePoint[]>('/share');
  }

  getRealtime(): Promise<RealtimeMetric> {
    return requestJson<RealtimeMetric>('/realtime');
  }

  getRegions(): Promise<RegionPoint[]> {
    return requestJson<RegionPoint[]>('/regions');
  }
}
