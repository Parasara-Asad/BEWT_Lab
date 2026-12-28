const fs = require("fs");

const check = fs.existsSync("config.json");

if (check) {
  console.log("Yes this file has exit");
} else {
  console.log("No this file has exit");
}
