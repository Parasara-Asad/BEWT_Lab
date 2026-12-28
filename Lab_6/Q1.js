const fs = require("fs");


console.log("1")

fs.readFile("data.txt", (err, data) => {
    if (data) {
        console.log(data.toLocaleString());
    } else {
        console.log("Error: " + err);
    }
});

console.log("2")