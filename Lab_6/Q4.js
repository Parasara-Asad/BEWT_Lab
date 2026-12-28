const fs = require("fs");

fs.appendFile("output.txt", "\n This is Q4", (err) => {
  if (err) {
    console.log("Error: " + err);
  } else {
    console.log("file wirte");
  }
});
