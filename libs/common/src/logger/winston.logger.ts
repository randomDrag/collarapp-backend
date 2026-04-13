import { createLogger, format, transports, Logger } from 'winston';

const { combine, timestamp, printf, colorize, errors } = format;

const logFormat = printf(({ level, message, timestamp, context, stack }) => {
  return `${timestamp} [${context || 'App'}] ${level}: ${message}${stack ? '\n' + stack : ''}`;
});

const logger: Logger = createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    logFormat,
  ),
  transports: [
    new transports.Console({
      format: combine(colorize(), logFormat),
    }),
    new transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

export class WinstonLogger {
  static log(message: string, context?: string) {
    logger.info(message, { context });
  }
  static error(message: string, stack?: string, context?: string) {
    logger.error(message, { context, stack });
  }
  static warn(message: string, context?: string) {
    logger.warn(message, { context });
  }
  static debug(message: string, context?: string) {
    logger.debug(message, { context });
  }
}

export default logger;
