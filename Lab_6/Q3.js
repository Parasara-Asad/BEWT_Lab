const fs = require("fs");

fs.writeFile("output.txt", "Hello World form output.txt", (err) => {
  if (err) {
    console.log("Error: " + err);
  } else {
    console.log("File wirte sussesful");
  }
});
