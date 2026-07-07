import type {
  CategoryPoint,
  Kpi,
  RealtimeMetric,
  RegionPoint,
  SharePoint,
  TrendPoint
} from '@/services/datasource/types';

export const kpiData: Kpi[] = [
  { id: 'traffic', label: '实时访问', value: 128_430, unit: '次', trend: 12.8, icon: '✦' },
  { id: 'orders', label: '今日订单', value: 8_642, unit: '单', trend: 8.1, icon: '◆' },
  { id: 'revenue', label: '交易流水', value: 3_926_000, unit: '元', trend: 16.4, icon: '◈' },
  { id: 'latency', label: '平均延迟', value: 42, unit: 'ms', trend: -5.6, icon: '⬢' }
];

export const trendData: TrendPoint[] = [
  { time: '00:00', visits: 9200, conversion: 4200 },
  { time: '02:00', visits: 8300, conversion: 3900 },
  { time: '04:00', visits: 7600, conversion: 3500 },
  { time: '06:00', visits: 11200, conversion: 5100 },
  { time: '08:00', visits: 18400, conversion: 8600 },
  { time: '10:00', visits: 23800, conversion: 11200 },
  { time: '12:00', visits: 26600, conversion: 13200 },
  { time: '14:00', visits: 30100, conversion: 15600 },
  { time: '16:00', visits: 28700, conversion: 14900 },
  { time: '18:00', visits: 33400, conversion: 17300 },
  { time: '20:00', visits: 36200, conversion: 18900 },
  { time: '22:00', visits: 31800, conversion: 16600 }
];

export const categoryData: CategoryPoint[] = [
  { name: '智能中台', value: 86 },
  { name: '增长引擎', value: 72 },
  { name: '风控系统', value: 64 },
  { name: '数据资产', value: 92 },
  { name: '运营工具', value: 58 }
];

export const shareData: SharePoint[] = [
  { name: '自然流量', value: 38 },
  { name: '活动投放', value: 26 },
  { name: '搜索渠道', value: 21 },
  { name: '合作生态', value: 15 }
];

export const realtimeData: RealtimeMetric = {
  completionRate: 78,
  activeUsers: 31_406,
  pulseDelta: 128
};

export const regionData: RegionPoint[] = [
  { name: '北京', x: 72, y: 28, value: 95 },
  { name: '上海', x: 78, y: 58, value: 86 },
  { name: '广州', x: 66, y: 78, value: 76 },
  { name: '深圳', x: 70, y: 82, value: 90 },
  { name: '成都', x: 42, y: 62, value: 68 },
  { name: '杭州', x: 76, y: 62, value: 82 },
  { name: '武汉', x: 58, y: 60, value: 61 },
  { name: '西安', x: 45, y: 45, value: 52 }
];
