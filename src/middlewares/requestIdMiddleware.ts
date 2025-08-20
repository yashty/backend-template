import { v4 as uuid } from "uuid";
import { Request, Response, NextFunction } from "express";

export const requestIdMiddleware = (
  req: Request & { requestId?: string },
  res: Response,
  next: NextFunction
) => {
  const requestId = uuid();
  req.requestId = requestId;
  res.setHeader("X-Request-ID", requestId);
  next();
};
