import User from "../models/User.model.js";
import Tenant from "../models/Tenant.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
    try {
        const { tenantName, email, password, role } = req.body;

        let tenant = await Tenant.findOne({ name: tenantName });
        if (!tenant) {
            tenant = await Tenant.create({ name: tenantName });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            tenantId: tenant._id,
            email,
            password: hashedPassword,
            role
        });

        res.status(201).json({ message: "User registered", userId: user._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            {
                userId: user._id,
                tenantId: user.tenantId,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            role: user.role
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};