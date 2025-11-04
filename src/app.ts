import express from "express";
import type { Request, Response, Express, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

const app: Express = express();


// Health Check Endpoint
app.get("/health", (req: Request, res: Response, next: NextFunction) => {
  res.status(StatusCodes.OK).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "Jewelry Backend",
  });
});

export default app;