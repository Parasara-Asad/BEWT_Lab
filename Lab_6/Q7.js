const fs = require("fs");

fs.readdir("document", (err, file) => {
  if (err) {
    console.log("Error: " + err);
  } else {
    console.log("File in dirctry is: " + file);
  }
});
