const sharp = require("sharp");
const fs = require("fs");
const svg = fs.readFileSync("public/icons/icon.svg");
sharp(svg)
  .resize(192, 192)
  .png()
  .toFile("public/icons/icon-192.png", (err) => {
    if (err) console.error(err);
    else console.log("192x192 done");
  });
sharp(svg)
  .resize(512, 512)
  .png()
  .toFile("public/icons/icon-512.png", (err) => {
    if (err) console.error(err);
    else console.log("512x512 done");
  });
