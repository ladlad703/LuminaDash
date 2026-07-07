import type { DataSourceMode } from '@/core/config/env';
import { env } from '@/core/config/env';
import { ApiDataSource } from '@/services/datasource/api';
import { MockDataSource } from '@/services/datasource/mock';
import type { DashboardDataSource } from '@/services/datasource/types';

export function createDataSource(mode: DataSourceMode = env.dataSource): DashboardDataSource {
  return mode === 'api' ? new ApiDataSource() : new MockDataSource();
}

export type { DashboardDataSource } from './types';
