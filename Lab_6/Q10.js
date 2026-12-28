const fs = require("fs");

fs.watch("data.txt", (eventType, filename) => {
  if (eventType === "change") {
    console.log("Save data...");
    const read = fs.readFile("data.txt", "utf-8", (err, data) => {
      if (data) {
        console.log(data.toString());
      } else {
        console.log("Error: " + err);
      }
    });
  }
});
