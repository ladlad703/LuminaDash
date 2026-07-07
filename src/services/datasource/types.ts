export interface Kpi {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: number;
  icon: string;
}

export interface TrendPoint {
  time: string;
  visits: number;
  conversion: number;
}

export interface CategoryPoint {
  name: string;
  value: number;
}

export interface SharePoint {
  name: string;
  value: number;
}

export interface RegionPoint {
  name: string;
  x: number;
  y: number;
  value: number;
}

export interface RealtimeMetric {
  completionRate: number;
  activeUsers: number;
  pulseDelta: number;
}

export interface DashboardDataSource {
  readonly kind: 'mock' | 'api';
  getKpis(): Promise<Kpi[]>;
  getTrend(): Promise<TrendPoint[]>;
  getCategory(): Promise<CategoryPoint[]>;
  getShare(): Promise<SharePoint[]>;
  getRealtime(): Promise<RealtimeMetric>;
  getRegions(): Promise<RegionPoint[]>;
}
