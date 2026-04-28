const express = require("express");
const { getImageForChar, getImagesForString } = require("./getImage");

const app = express();
const PORT = 3000;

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

app.listen(PORT, () => {
  console.log(`[Server]: http://localhost:${PORT}/`);
});
