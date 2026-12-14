import { Router } from "express";
import {
  createConnection,
  getAllConnections,
  getConnectionById,
  updateConnection,
  deleteConnection,
} from "../controllers/connections.controller.js";
import { validate } from "../middleware/validate.js";
import { validateIdParam } from "../middleware/validateId.js";
import {
  createConnectionSchema,
  updateConnectionSchema,
} from "../schemas/connection.schema.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

router.param("id", validateIdParam);

router.get("/", getAllConnections);
router.get("/:id", getConnectionById);
router.post(
  "/",
  requireAdmin,
  validate(createConnectionSchema),
  createConnection,
);
router.patch(
  "/:id",
  requireAdmin,
  validate(updateConnectionSchema),
  updateConnection,
);
router.delete("/:id", requireAdmin, deleteConnection);

export default router;
