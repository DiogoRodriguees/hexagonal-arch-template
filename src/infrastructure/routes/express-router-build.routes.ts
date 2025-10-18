import { Router } from "express";
import { container } from "tsyringe";
import { Logger } from "../../common/util/logger/logger.js";
import { IExpressRouterBuilder } from "../intefaces/express-router-builder.interface.js";

export class ExpressRouterBuilder {
  build(router: Router, routesManagers: string[]) {
    for (const routeManager of routesManagers) {
      const expressRoute = container.resolve<IExpressRouterBuilder>(routeManager);
      expressRoute.build(router);
    }
  }

  printRoutes(router: Router) {
    router.stack.forEach((middleware: any) => {
      if (middleware.route) {
        Logger.log(`${Object.keys(middleware.route.methods).join(", ").toUpperCase()} ${middleware.route.path}`);
        return;
      }
      if (middleware.name === "router") {
        for (const handler of middleware.handle.stack) {
          const route = handler.route;
          route && Logger.log(`${Object.keys(route.methods).join(", ").toUpperCase()} ${route.path}`);
        }
      }
    });
  }
}
