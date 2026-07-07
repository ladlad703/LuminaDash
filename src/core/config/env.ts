export type DataSourceMode = 'mock' | 'api';

function normalizeDataSource(value: string | undefined): DataSourceMode {
  return value === 'api' ? 'api' : 'mock';
}

export const env = Object.freeze({
  dataSource: normalizeDataSource(import.meta.env.VITE_DATA_SOURCE),
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? ''
});
