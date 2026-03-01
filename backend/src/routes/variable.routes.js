import express from "express";
import auth from "../middleware/auth.middleware.js";
import rbac from "../middleware/rbac.middleware.js";
import {
    createVariable,
    getVariables,
    deleteVariable
} from "../controllers/variable.controller.js";

const router = express.Router();

router.post("/", auth, rbac("CREATE"), createVariable);
router.get("/", auth, rbac("READ"), getVariables);
router.delete("/:id", auth, rbac("DELETE"), deleteVariable);

export default router;