const path = require("path");

const inputPath1 = "c://users/arjun";
const inputPath2 = "/users/arjun";
const inputPath3 = "users/arjun";

if (path.isAbsolute(inputPath1)) {
    console.log("Absolute")
}else{
    console.log("Not Absolute")
}
if (path.isAbsolute(inputPath2)) {
    console.log("Absolute")
}else{
    console.log("Not Absolute")
}
if (path.isAbsolute(inputPath3)) {
    console.log("Absolute")
}else{
    console.log("Not Absolute")
}