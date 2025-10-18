import { container } from "tsyringe";
import { HealthCheckController } from "../http/health-check/health-check.controller.js";
import { HealthCheckRoutesBuilder } from "../routes/health-check/health-check-routes-build.routes.js";

export class InstanceManager {
  start() {
    this.registerRepositories();
    this.registerUseCases();
    this.registerControllers();
    this.registerRoutes();
  }

  registerRepositories() {}

  registerUseCases() {}

  registerControllers() {
    container.register(HealthCheckController.name, { useClass: HealthCheckController });
  }

  registerRoutes() {
    container.register(HealthCheckRoutesBuilder.name, { useClass: HealthCheckRoutesBuilder });
  }
}
