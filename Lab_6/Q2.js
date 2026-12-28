const fs = require("fs");

console.log("1");

try {
  const data = fs.readFileSync("data.txt", "utf8");
  console.log(data);
} catch (err) {
  console.log("Error: " + err);
}

console.log("2");