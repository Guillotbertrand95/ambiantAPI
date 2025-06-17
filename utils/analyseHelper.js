const Sentiment = require("sentiment");
const sentiment = new Sentiment();

function analyseSimple(texte) {
	const t = texte.toLowerCase();
	const positifs = ["merci", "génial", "bravo", "félicitation"];
	const négatifs = ["problème", "nul", "retard", "erreur"];

	const estPositif = positifs.some((mot) => t.includes(mot));
	const estNégatif = négatifs.some((mot) => t.includes(mot));

	let ambiance = "neutre";
	if (estPositif && !estNégatif) ambiance = "positive";
	else if (estNégatif && !estPositif) ambiance = "négative";
	else if (estPositif && estNégatif) ambiance = "mitigé";

	// Ici tu peux aussi mettre un score basique (par ex, +1 pour positif, -1 pour négatif)
	const sentimentScore = estPositif ? 1 : estNégatif ? -1 : 0;

	return { ambiance, sentimentScore };
}

module.exports = { analyseSimple };
