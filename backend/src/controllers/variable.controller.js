import Variable from "../models/Variable.model.js";

export const createVariable = async (req, res) => {
    try {
        const variable = await Variable.create({
            tenantId: req.user.tenantId,
            name: req.body.name
        });

        res.status(201).json(variable);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getVariables = async (req, res) => {
    try {
        const variables = await Variable.find({
            tenantId: req.user.tenantId
        });

        res.json(variables);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const deleteVariable = async (req, res) => {
    try {
        const variable = await Variable.findOneAndDelete({
            _id: req.params.id,
            tenantId: req.user.tenantId
        });

        if (!variable) {
            return res.status(404).json({ message: "Variable not found" });
        }

        res.json({ message: "Variable deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};