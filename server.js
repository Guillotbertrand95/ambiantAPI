const express = require("express");
const app = express();
const port = 4000;

app.use(express.json());

// Middleware simple pour logger chaque requête reçue
app.use((req, res, next) => {
	console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
	next();
});

app.get("/", (req, res) => {
	console.log("Route / appelée");
	res.send("bienvenur sur ton API perso");
});

// Exemple route POST /analyser
app.post("/analyser", (req, res) => {
	console.log("Requête POST /analyser reçue");
	console.log("Body reçu:", req.body);

	const { texte } = req.body;
	if (!texte) {
		console.log("Erreur: texte manquant dans la requête");
		return res.status(400).json({ erreur: "texte manquant" });
	}

	// Ici, tu peux appeler ta fonction d'analyse...
	const ambiance = "neutre"; // juste pour test rapide

	res.json({
		texte,
		ambiance,
	});
});

app.listen(port, () => {
	console.log(`serveur lancé sur http://localhost:${port}`);
});
