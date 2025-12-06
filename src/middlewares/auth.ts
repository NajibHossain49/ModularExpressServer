import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

const auth = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Get token from header
      const token = req.headers.authorization;

      // If no token, deny access
      if (!token) {
        return res.status(401).json({
          message: "Sorry Bro Can't Access, You're Unauthorized",
        });
      }

      // Verify token
      const decoded = jwt.verify(
        token,
        config.jwtSecret as string
      ) as JwtPayload;

      console.log(decoded);

      // Attach user data to request
      (req as any).user = decoded as JwtPayload;

      // Check Authorizations
      if (roles.length > 0 && roles.includes(decoded.role as string)) {
        return res.status(403).json({
          message: "Forbidden: Insufficient permissions",
        });
      }

      // Go to next middleware
      next();
    } catch (error) {
      // If token is invalid or expired
      return res.status(401).json({
        message: "Sorry Bro Can't Access, You're Unauthorized",
      });
    }
  };
};

export default auth;
