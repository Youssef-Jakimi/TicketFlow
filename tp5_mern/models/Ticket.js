const mongoose = require("mongoose");
const { Schema } = mongoose;
const ticketSchema = new Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        category: {
            type: String, required: true,
            enum: ["informatique", "reseau", "materiel", "administratif"],
        },
        priority: {
            type: String, default: "normale",
            enum: ["basse", "normale", "haute", "urgente"],
        },
        status: {
            type: String, default: "ouvert",
            enum: ["ouvert", "en-cours", "resolu", "ferme"],
        },
    },
    { timestamps: true } // ajoute createdAt et updatedAt automatiquement
);
const Ticket = mongoose.model("Ticket", ticketSchema);
module.exports = Ticket;
