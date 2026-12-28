const fs = require("fs");

fs.watch("data.txt", (eventType, filename) => {
  if (eventType === "change") {
    console.log("Save data...");
  }
});
