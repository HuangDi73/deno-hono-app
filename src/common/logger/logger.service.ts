import { injectable } from "@needle-di/core";
import { ConsoleHandler, getLogger, Logger, LogRecord, setup } from "@std/log";
import { ILoggerService } from "../interfaces/logger.service.interface.ts";

@injectable()
export class LoggerService implements ILoggerService {
  private logger: Logger;

  constructor() {
    setup({
      handlers: {
        console: new ConsoleHandler("INFO", {
          formatter: (record: LogRecord) =>
            `${record.datetime.toISOString()}  ${record.levelName}  ${record.msg}`,
        }),
      },

      loggers: {
        default: {
          level: "INFO",
          handlers: ["console"],
        },
      },
    });
    this.logger = getLogger();
  }

  public log(...args: unknown[]): void {
    const [msg, ...rest] = args;
    this.logger.info(msg, ...rest);
  }

  public warn(...args: unknown[]): void {
    const [msg, ...rest] = args;
    this.logger.warn(msg, ...rest);
  }

  public error(...args: unknown[]): void {
    const [msg, ...rest] = args;
    this.logger.error(msg, ...rest);
  }
}
