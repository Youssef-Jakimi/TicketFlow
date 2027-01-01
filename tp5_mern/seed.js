require("dotenv").config();
const mongoose = require("mongoose");
const Ticket = require("./models/Ticket");
const tickets = [
    {
        title: "Impossible de se connecter au Wi-Fi",
        description: "La connexion Wi-Fi se déconnecte régulièrement dans la salle de réunion.",
        category: "reseau",
        priority: "haute",
        status: "ouvert",
    },
    {
        title: "Ordinateur lent au démarrage",
        description: "Le poste de travail met plus de dix minutes à démarrer depuis la dernière mise à jour.",
        category: "materiel",
        priority: "normale",
        status: "en-cours",
    },
    {
        title: "Accès à la messagerie bloqué",
        description: "Je ne peux plus accéder à ma boîte mail professionnelle.",
        category: "informatique",
        priority: "urgente",
        status: "ouvert",
    },
    {
        title: "Demande d’attestation de travail",
        description: "Merci de préparer une attestation de travail pour une démarche administrative.",
        category: "administratif",
        priority: "basse",
        status: "resolu",
    },
    {
        title: "Installation d’un logiciel de visioconférence",
        description: "Installer le logiciel de visioconférence approuvé sur le poste du service commercial.",
        category: "informatique",
        priority: "normale",
        status: "ouvert",
    },
];
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connexion à MongoDB établie.");
        return Ticket.deleteMany({}).then(() => Ticket.insertMany(tickets));
    })
    .then(() => {
        console.log("Données insérées.");
    })
    .catch((error) => {
        console.error("Erreur :", error);
    })
    .finally(async () => {
        await mongoose.connection.close();
    });
