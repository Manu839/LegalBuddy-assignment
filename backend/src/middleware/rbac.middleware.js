const rolePermissions = {
    ADMIN: ["CREATE", "READ", "UPDATE", "DELETE"],
    EDITOR: ["CREATE", "READ", "UPDATE"],
    VIEWER: ["READ"]
};

const rbacMiddleware = (requiredPermission) => {
    return (req, res, next) => {
        const userRole = req.user.role;

        if (!rolePermissions[userRole]?.includes(requiredPermission)) {
            return res.status(403).json({ message: "Access denied" });
        }

        next();
    };
};

export default rbacMiddleware;