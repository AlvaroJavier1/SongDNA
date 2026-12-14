import { createHash, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const expected = process.env.ADMIN_API_KEY;

  if (!expected) {
    return res
      .status(503)
      .json({ error: "La escritura está deshabilitada en este servidor" });
  }

  const header = req.get("authorization") ?? "";
  const [scheme, token] = header.split(" ");
  const valid =
    scheme === "Bearer" &&
    token !== undefined &&
    timingSafeEqual(sha256(token), sha256(expected));

  if (!valid) {
    res.set("WWW-Aunthenticate", "Bearer");
    return res.status(401).json({ error: "No autorizado" });
  }

  next();
}
