require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const ticketRoutes = require("./routes/ticketRoutes"); // import des routes des tickets
const auth = require("./middlewares/auth");
const errorHandler = require("./middlewares/errorHandler");

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
}));
app.use(express.json());   // lit le corps JSON des requêtes (req.body)

app.get("/", (req, res) => {
    res.status(200).json({ success: true, message: "TicketFlow API is running" });
});

app.use("/api", authRoutes);

app.use("/api/tickets", auth, ticketRoutes);

app.use((req, res, next) => {
    const err = new Error("Route introuvable");
    err.statusCode = 404;
    next(err);
});
app.use(errorHandler);


const port = process.env.PORT || 5000;
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("connexion à mongodb établie.");
        app.listen(port, () => {
            console.log(`serveur démarré sur le port ${port}`);
        });
    })
    .catch((error) => {
        console.error("connexion à mongodb échouée.", error);
    });
