import { describe, expect, it } from 'vitest';

import { createDataSource } from '@/services/datasource';

describe('datasource factory', () => {
  it('creates mock datasource when mode is mock', () => {
    const datasource = createDataSource('mock');
    expect(datasource.kind).toBe('mock');
  });

  it('creates api datasource when mode is api', () => {
    const datasource = createDataSource('api');
    expect(datasource.kind).toBe('api');
  });
});
