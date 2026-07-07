export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levelWeight: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40
};

const levelColor: Record<LogLevel, string> = {
  debug: '#7dd3fc',
  info: '#67e8f9',
  warn: '#facc15',
  error: '#fb7185'
};

export interface Logger {
  debug(message: string, ...payload: unknown[]): void;
  info(message: string, ...payload: unknown[]): void;
  warn(message: string, ...payload: unknown[]): void;
  error(message: string, ...payload: unknown[]): void;
  report(level: LogLevel, message: string, payload?: unknown): void;
}

function shouldPrint(level: LogLevel, minLevel: LogLevel): boolean {
  return levelWeight[level] >= levelWeight[minLevel];
}

function formatPrefix(namespace: string, level: LogLevel): string {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}] [${namespace}]`;
}

export function createLogger(namespace: string, minLevel: LogLevel = 'debug'): Logger {
  const print = (level: LogLevel, message: string, payload: unknown[]): void => {
    if (!shouldPrint(level, minLevel)) {
      return;
    }

    const prefix = formatPrefix(namespace, level);
    const color = levelColor[level];
    const method = level === 'debug' ? 'debug' : level;
    console[method](`%c${prefix}`, `color:${color};font-weight:bold`, message, ...payload);
  };

  return {
    debug: (message, ...payload) => print('debug', message, payload),
    info: (message, ...payload) => print('info', message, payload),
    warn: (message, ...payload) => print('warn', message, payload),
    error: (message, ...payload) => print('error', message, payload),
    report: (level, message, payload) => {
      print(level, message, payload === undefined ? [] : [payload]);
      // TODO: 接入远程日志平台，例如 Sentry、OpenTelemetry Collector 或自研日志 API。
    }
  };
}
