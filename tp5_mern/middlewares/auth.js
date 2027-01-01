const jwt = require("jsonwebtoken");
const auth = (req, res, next) => {
    const header = req.header("Authorization");
    const bearerMatch = header?.match(/^Bearer\s+(\S+)$/i);
    const token = bearerMatch?.[1];

    if (!token || token === "null") {
        return res.status(401).json({ success: false, message: "Non authentifié" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (typeof decoded === "string" || !decoded.user?.id) {
            return res.status(401).json({ success: false, message: "Jeton invalide" });
        }
        req.user = decoded.user;
        return next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Jeton invalide ou expiré" });
    }
};
module.exports = auth;
