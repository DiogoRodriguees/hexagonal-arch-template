import express from "express";
import { Logger } from "../../common/util/logger/logger.js";
import { ExpressRouterBuilder } from "../routes/express-router-build.routes.js";
import { HealthCheckRoutesBuilder } from "../routes/health-check/health-check-routes-build.routes.js";

export class HttpServer {
  private static PORT: number = process.env.SERVER_PORT ? Number(process.env.SERVER_PORT) : 3000;

  constructor(private readonly http: express.Express, private readonly expressRouterBuilder: ExpressRouterBuilder) {}

  public run() {
    this.expressRouterBuilder.build(this.http.router, [HealthCheckRoutesBuilder.name]);
    this.expressRouterBuilder.printRoutes(this.http.router);
    this.http.listen(HttpServer.PORT, () => Logger.log(`Server running on port ${HttpServer.PORT}`));
  }
}
