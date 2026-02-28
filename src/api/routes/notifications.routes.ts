import { Router } from "express";

export const notificationsRouter = Router();

notificationsRouter.get("/", async (_req, res) => {
  res.json([{ id: "n1", type: "EMAIL", to: "user@example.com", status: "SENT" }]);
});