const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function renderhome(req, res) {
  const allUrls = await URL.find({});
  const generatedId = req.query.id || null;
  return res.render("home", {
    urls: allUrls,
    id: generatedId,
  });
}

async function generateShortUrl(req, res) {
  const body = req.body;
  if (!body || !body.url) return res.status(400).json({ err: "URL required" });

  const shortId = nanoid(8);
  await URL.create({
    shortId: shortId,
    redirectedUrl: body.url,
    visitHistory: [],
  });

  return res.redirect("/url?id=" + shortId);
}


async function getShortUrl(req, res) {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { returnDocument: "after" },
  );
  if (!entry) {
    return res.status(400).json({
      error: "short url not found",
    });
  }
  res.redirect(entry.redirectedUrl);
}

module.exports = {
    renderhome,
  generateShortUrl,
  getShortUrl,
};
