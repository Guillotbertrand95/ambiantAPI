const Sentiment = require("sentiment");
const sentiment = new Sentiment();

const result = sentiment.analyze("merci pour ton super travail");
console.log(result);
