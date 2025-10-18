interface ILogger {
  log(data: any): void;
}

export class Logger {
  private static output: ILogger = console;

  constructor() {}

  static log(data: any) {
    this.output.log(`[SERVER] - ${new Date().toISOString()} - [LOG] ${data}`);
  }
}
