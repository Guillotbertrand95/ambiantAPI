const { analyseSimple } = require("../utils/analyseHelper");

function analyserTexte(req, res) {
	const { texte } = req.body;

	if (!texte) {
		return res.status(400).json({ erreur: "texte manquant" });
	}

	const ambiance = analyseSimple(texte);

	res.json({
		texte,
		ambiance,
	});
}

module.exports = {
	analyserTexte,
};
