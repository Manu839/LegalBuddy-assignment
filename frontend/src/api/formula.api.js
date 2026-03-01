
const API_URL = "http://localhost:5000/api";

export const fetchVariables = async (token) => {
    const res = await fetch(`${API_URL}/variables`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.json();
};

export const createFormula = async (data, token) => {
    const res = await fetch("http://localhost:5000/api/formulas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            name: data.name,
            operation: data.operation,
            targetType: data.targetType,
            targetVariableId: data.targetType === "VARIABLE"
                ? data.targetVariableId
                : null
        })
    });

    return res.json();
};
export const runFormula = async (id, inputs, token) => {
    const res = await fetch(
        `http://localhost:5000/api/formulas/${id}/run`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ inputs }) // 🔥 REQUIRED
        }
    );

    return res.json();
};
export const fetchFormulas = async (token) => {
    const res = await fetch("http://localhost:5000/api/formulas", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return res.json();
};
export const deleteFormula = async (id, token) => {
    await fetch(`http://localhost:5000/api/formulas/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};
export const updateFormula = async (id, data, token) => {
    const res = await fetch(`http://localhost:5000/api/formulas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            operation: data.operation,
            inputs: data.inputs,
            targetType: data.targetType,
            targetVariableId: data.targetVariableId
        })
    });

    return res.json();
};