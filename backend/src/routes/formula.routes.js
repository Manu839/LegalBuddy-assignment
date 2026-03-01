import express from "express";
import auth from "../middleware/auth.middleware.js";
import rbac from "../middleware/rbac.middleware.js";
import {
    createFormula,
    getFormulas,
    runFormula,
    updateFormula,
    deleteFormula
} from "../controllers/formula.controller.js";

const router = express.Router();

router.get("/", auth, rbac("READ"), getFormulas);
router.post("/", auth, rbac("CREATE"), createFormula);
router.post("/:id/run", auth, rbac("READ"), runFormula);
router.put("/:id", auth, rbac("UPDATE"), updateFormula); // ✅ REQUIRED
router.delete("/:id", auth, rbac("DELETE"), deleteFormula);

export default router;