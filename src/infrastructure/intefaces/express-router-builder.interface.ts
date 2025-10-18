import { Router } from "express";

export interface IExpressRouterBuilder {
  build(router: Router): void;
}
