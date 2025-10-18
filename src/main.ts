import express from "express";
import "reflect-metadata";
import { HttpServer } from "./infrastructure/http/server-http.js";
import { InstanceManager } from "./infrastructure/instance-manager/instance-manager.js";
import { ExpressRouterBuilder } from "./infrastructure/routes/express-router-build.routes.js";

const instaceManager = new InstanceManager();
instaceManager.start();

const expressServer = express();
const expressRoutes = new ExpressRouterBuilder();

const httpServer = new HttpServer(expressServer, expressRoutes);
httpServer.run();
