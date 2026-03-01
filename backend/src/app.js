import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import variableRoutes from "./routes/variable.routes.js";
import formulaRoutes from "./routes/formula.routes.js";

import User from "./models/User.model.js";
import Tenant from "./models/Tenant.model.js";
import bcrypt from "bcryptjs";

dotenv.config();

const app = express();

/* ✅ CORS */
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);

/* ✅ BODY PARSER — MUST BE BEFORE ROUTES */
app.use(express.json());

/* ✅ ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/variables", variableRoutes);
app.use("/api/formulas", formulaRoutes);

/* ⚠️ SAFE SEED (IDEMPOTENT) */
app.get("/seed-users", async (req, res) => {
    try {
        let tenant = await Tenant.findOne({ name: "Techbuddy" });
        if (!tenant) {
            tenant = await Tenant.create({ name: "Techbuddy" });
        }

        const usersToSeed = [
            {
                email: "admin@techbuddy.com",
                password: "123456",
                role: "ADMIN"
            },
            {
                email: "editor@techbuddy.com",
                password: "123456",
                role: "EDITOR"
            },
            {
                email: "viewer@techbuddy.com",
                password: "123456",
                role: "VIEWER"
            }
        ];

        const createdUsers = [];

        for (const u of usersToSeed) {
            let user = await User.findOne({ email: u.email });

            if (!user) {
                user = await User.create({
                    tenantId: tenant._id,
                    email: u.email,
                    password: await bcrypt.hash(u.password, 10),
                    role: u.role
                });
            }

            createdUsers.push({
                email: user.email,
                role: user.role
            });
        }

        res.json({
            message: "Users ready",
            tenant: tenant.name,
            users: createdUsers
        });
    } catch (error) {
        console.error("SEED ERROR:", error);
        res.status(500).json({ message: "Seed failed" });
    }
});

/* ✅ CONNECT DB LAST */
connectDB();

export default app;