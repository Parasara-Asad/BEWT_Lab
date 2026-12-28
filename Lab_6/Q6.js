const fs = require("fs");

fs.mkdir("show", (err) => {
  if (err) {
    if (err.code === "EEXIST") {
      console.log("Folder already exists!");
    } else {
      console.error("Error creating folder:", err.message);
    }
  } else {
    console.log("Folder Make");
  }
});
