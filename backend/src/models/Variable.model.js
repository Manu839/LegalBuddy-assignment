import mongoose from "mongoose";

const variableSchema = new mongoose.Schema(
    {
        tenantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tenant",
            required: true
        },
        name: {
            type: String,
            required: true
        },
        value: {
            type: Number,
            default: 0
        }
    },
    { timestamps: true }
);

export default mongoose.model("Variable", variableSchema);