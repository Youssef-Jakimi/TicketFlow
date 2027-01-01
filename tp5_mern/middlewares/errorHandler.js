const errorHandler = (err, req, res, next) => {
    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Erreur interne du serveur";

    if (err.name === "ValidationError" || err.name === "CastError") {
        statusCode = 400;
    } else if (err.code === 11000) {
        statusCode = 409;
        message = "Une valeur unique existe déjà";
    }

    if (process.env.NODE_ENV === "production" && statusCode >= 500) {
        message = "Erreur interne du serveur";
    }
    res.status(statusCode).json({ success: false, error: message });
};
module.exports = errorHandler;
