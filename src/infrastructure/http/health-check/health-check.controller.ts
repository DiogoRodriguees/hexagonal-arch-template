import { Request, Response } from "express";

export class HealthCheckController {
  constructor() {}

  healthCheck(req: Request, res: Response) {
    return res.status(200).send("Health check");
  }
}
