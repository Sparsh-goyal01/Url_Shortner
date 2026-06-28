const express = require("express");
const router = express.Router();
const { generateShortUrl, getShortUrl, renderhome } = require("../controllers/url");
router.get("/", renderhome);
router.post("/", generateShortUrl);
router.get("/:shortId", getShortUrl);

module.exports = router;
