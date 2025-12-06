import { NextFunction, Request, Response } from "express";

// Simple request logger
const logger = (req: Request, res: Response, next: NextFunction) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
};

export default logger;
