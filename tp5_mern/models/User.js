const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const passwordHash = require("../middlewares/passwordHash");
const { Schema } = mongoose;
const userSchema = new Schema({
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
});
// Middleware exécuté AVANT chaque save() : hache le mot de passe
userSchema.pre("save", passwordHash);
// Méthode d'instance : compare un mot de passe saisi à l'empreinte enregistrée
userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};
const User = mongoose.model("User", userSchema);
module.exports = User;
