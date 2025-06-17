const { analyseSimple } = require("../utils/analyseHelper");
test("Texte positif", () => {
	expect(analyseSimple("merci beaucoup").ambiance).toBe("positive");
});

test("Texte négatif", () => {
	expect(analyseSimple("c'est nul, il y a un problème").ambiance).toBe(
		"négative"
	);
});
// Tests supplémentaires pour vérifier le score
test("Score positif", () => {
	expect(analyseSimple("merci beaucoup").sentimentScore).toBe(1);
});

test("Score négatif", () => {
	expect(analyseSimple("c'est nul, il y a un problème").sentimentScore).toBe(
		-1
	);
});
