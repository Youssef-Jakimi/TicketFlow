const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

router.get("/", async (req, res, next) => {
    try {
        const tickets = await Ticket.find();
        res.json({ success: true, data: tickets });
    } catch (error) {
        next(error);
    }
});

router.get("/:id", async (req, res, next) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            const error = new Error("Ticket introuvable");
            error.statusCode = 404;
            return next(error);
        }
        res.json({ success: true, data: ticket });
    } catch (error) {
        return next(error);
    }
});

router.post("/", async (req, res, next) => {
    try {
        const newTicket = new Ticket(req.body);
        await newTicket.save();
        res.status(201).json({ success: true, data: newTicket });
    } catch (error) {
        return next(error);
    }
});

router.put("/:id", async (req, res, next) => {
    try {
        const updatedTicket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedTicket) {
            const error = new Error("Ticket introuvable");
            error.statusCode = 404;
            return next(error);
        }
        res.json({ success: true, data: updatedTicket });
    } catch (error) {
        return next(error);
    }
});

router.delete("/:id", async (req, res, next) => {
    try {
        const deletedTicket = await Ticket.findByIdAndDelete(req.params.id);
        if (!deletedTicket) {
            const err = new Error("Ticket introuvable");
            err.statusCode = 404;
            return next(err); // appelle automatiquement errorHandler
        }
        res.json({ success: true, message: "Ticket supprimé" });
    } catch (err) {
        next(err); // errorHandler
    }
});

module.exports = router;
