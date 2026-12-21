const path = require("path");

const oldPath = "//folder//subfolder////file.txt";

const newPath = path.normalize(oldPath);

console.log("New Normalize path is: " + newPath);
