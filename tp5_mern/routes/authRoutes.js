const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middlewares/auth");
const router = express.Router();

router.post("/register", async (req, res, next) => {
    const { username, password } = req.body ?? {};
    if (!username || !password) {
        return res.status(400).json({ success: false, message: "Nom d'utilisateur et mot de passe requis" });
    }
    try {
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ success: false, message: "Utilisateur déjà existant" });
        }
        user = new User({ username, password });
        await user.save(); // le mot de passe est haché ici
        // Générer un token JWT
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(201).json({ success: true, token });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: "Utilisateur déjà existant" });
        }
        return next(error);
    }
});


router.post("/login", async (req, res, next) => {
    const { username, password } = req.body ?? {};
    if (!username || !password) {
        return res.status(400).json({ success: false, message: "Nom d'utilisateur et mot de passe requis" });
    }
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ success: false, message: "Identifiants invalides" });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Identifiants invalides" });
        }
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ success: true, token });
    } catch (error) {
        return next(error);
    }
});


router.get("/me", auth, (req, res) => {
    return res.status(200).json({ success: true, user: { id: req.user.id } });
});
module.exports = router;
