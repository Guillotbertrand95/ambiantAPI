const express = require("express");
const router = express.Router();
const { analyserTexte } = require("../controllers/analyserController");

router.post("/", analyserTexte);

module.exports = router;
