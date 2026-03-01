import mongoose from "mongoose";

const formulaSchema = new mongoose.Schema({
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant", required: true },
    name: { type: String, required: true },
    operation: { type: String, enum: ["SUM", "MULTIPLY"], required: true },
    targetType: { type: String, enum: ["VALUE", "VARIABLE"], required: true },
    targetVariableId: { type: mongoose.Schema.Types.ObjectId, ref: "Variable" }
});

export default mongoose.model("Formula", formulaSchema);