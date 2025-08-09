const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware pour lire les JSON dans les requêtes
app.use(bodyParser.json());

// Charger les données depuis le fichier
function getCharacters() {
    const data = fs.readFileSync("characters.json");
    return JSON.parse(data).characters;
}

// Sauvegarder les données dans le fichier
function saveCharacters(characters) {
    fs.writeFileSync("characters.json", JSON.stringify({ characters }, null, 2));
}

// ---------------------- ROUTES ----------------------

// GET : récupérer tous les personnages
app.get("/characters", (req, res) => {
    const characters = getCharacters();
    res.status(200).json(characters);
});

// GET : récupérer un personnage par son id
app.get("/characters/:id", (req, res) => {
    const characters = getCharacters();
    const id = parseInt(req.params.id);
    const character = characters.find(c => c.id === id);

    if (!character) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }
    res.status(200).json(character);
});

// POST : ajouter un personnage
app.post("/characters", (req, res) => {
    const characters = getCharacters();
    const newCharacter = req.body;

    // générer un nouvel id
    newCharacter.id = characters.length > 0 ? characters[characters.length - 1].id + 1 : 1;
    characters.push(newCharacter);

    saveCharacters(characters);

    res.status(201).json({ message: "Personnage ajouté avec succès", character: newCharacter });
});

// PUT : mettre à jour un personnage
app.put("/characters/:id", (req, res) => {
    const characters = getCharacters();
    const id = parseInt(req.params.id);
    const index = characters.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }

    characters[index] = { ...characters[index], ...req.body, id };
    saveCharacters(characters);

    res.status(200).json({ message: "Personnage mis à jour", character: characters[index] });
});

// DELETE : supprimer un personnage
app.delete("/characters/:id", (req, res) => {
    let characters = getCharacters();
    const id = parseInt(req.params.id);
    const newCharacters = characters.filter(c => c.id !== id);

    if (newCharacters.length === characters.length) {
        return res.status(404).json({ message: "Personnage non trouvé" });
    }

    saveCharacters(newCharacters);

    res.status(200).json({ message: "Personnage supprimé" });
});

// -----------------------------------------------------

// Lancer le serveur
app.listen(PORT);

