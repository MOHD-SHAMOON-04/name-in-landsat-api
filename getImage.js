const baseUrl = `https://science.nasa.gov/specials/your-name-in-landsat`;
const characterAmount = require("./data/characterAmount");
const imageDesc = require("./data/imageDesc");

function getImageCode(char) {
  char = char.toLowerCase();
  if (char < "a" || char > "z")
    return null;

  const currCharArr = characterAmount[char];
  if (!currCharArr)
    return null;

  const charIdx = Math.floor(Math.random() * currCharArr.length);
  const imageString = `${char}_${charIdx}`;
  return imageString;
}

function getImageForChar(char) {
  const imageCode = getImageCode(char);
  if (!imageCode)
    return null;

  const imageUrl = `${baseUrl}/images/${imageCode}.jpg`;
  const description = imageDesc[imageCode];
  return { char, imageUrl, description };
}

function getImagesForString(str) {
  if (typeof str !== "string" || str.length === 0 || str.length > 50)
    return null;
  if (!/^[a-zA-Z]+$/.test(str))
    return null;

  const images = [];

  for (const char of str) {
    const imageData = getImageForChar(char);
    if (!imageData)
      return null;

    images.push(imageData);
  }
  return images;
}

module.exports = { getImageForChar, getImagesForString };
