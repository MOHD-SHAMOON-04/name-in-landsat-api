const express = require("express");
const dotenv = require("dotenv");
dotenv.config({ quiet: true });

const { rateLimit } = require("express-rate-limit");
const { getImageForChar, getImagesForString } = require("./getImage");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  ipv6Subnet: 56,
})

app.use(limiter);

app.get("/image/:char", (req, res) => {
  const char = req.params.char;
  const imageData = getImageForChar(char);

  if (!imageData)
    return res.status(404).json({ error: "Image not found" });

  res.json(imageData);
});

app.get("/images/:string", (req, res) => {
  const str = req.params.string;
  const imagesData = getImagesForString(str);

  if (!imagesData)
    return res.status(400).json({ error: "Invalid input string" });

  res.json(imagesData);
});

app.listen(PORT, HOST, () => {
  console.log(`[Server]: http://${HOST}:${PORT}/`);
});
