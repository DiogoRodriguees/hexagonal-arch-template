import { Router } from "express";
import { container } from "tsyringe";
import { HealthCheckController } from "../../http/health-check/health-check.controller.js";
import { IExpressRouterBuilder } from "../../intefaces/express-router-builder.interface.js";

export class HealthCheckRoutesBuilder implements IExpressRouterBuilder {
  constructor() {}

  build(router: Router): void {
    const healthCheclController = container.resolve<HealthCheckController>(HealthCheckController.name);
    router.get("/health-check", healthCheclController.healthCheck);
  }
}
