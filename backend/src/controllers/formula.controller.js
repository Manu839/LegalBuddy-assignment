import Formula from "../models/Formula.model.js";

export const createFormula = async (req, res) => {
    try {
        const { name, operation, targetType, targetVariableId } = req.body;

        if (!name || !operation || !targetType) {
            return res.status(400).json({
                message: "name, operation and targetType are required"
            });
        }

        const formula = await Formula.create({
            tenantId: req.user.tenantId,
            name,
            operation,
            targetType,
            targetVariableId: targetType === "VARIABLE" ? targetVariableId : null
        });

        res.status(201).json(formula);
    } catch (err) {
        console.error("CREATE FORMULA ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};

export const runFormula = async (req, res) => {
    const { inputs } = req.body;

    const formula = await Formula.findOne({
        _id: req.params.id,
        tenantId: req.user.tenantId
    });

    if (!formula) return res.status(404).json({ message: "Formula not found" });

    let result;
    if (formula.operation === "SUM") {
        result = inputs.reduce((a, b) => a + b, 0);
    } else if (formula.operation === "MULTIPLY") {
        result = inputs.reduce((a, b) => a * b, 1);
    }
    res.json({ result });
};

export const deleteFormula = async (req, res) => {
    try {
        const formula = await Formula.findOneAndDelete({
            _id: req.params.id,
            tenantId: req.user.tenantId
        });

        if (!formula) {
            return res.status(404).json({ message: "Formula not found" });
        }

        res.json({ message: "Formula deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getFormulas = async (req, res) => {
    try {
        const formulas = await Formula.find({
            tenantId: req.user.tenantId
        });

        res.json(formulas);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateFormula = async (req, res) => {
    try {
        const { operation, inputs, targetType, targetVariableId } = req.body;

        const formula = await Formula.findOneAndUpdate(
            {
                _id: req.params.id,
                tenantId: req.user.tenantId
            },
            {
                operation,
                inputs,
                targetType,
                targetVariableId
            },
            { new: true }
        );

        if (!formula) {
            return res.status(404).json({ message: "Formula not found" });
        }

        res.json(formula);
    } catch (err) {
        console.error("UPDATE FORMULA ERROR:", err);
        res.status(500).json({ error: err.message });
    }
};