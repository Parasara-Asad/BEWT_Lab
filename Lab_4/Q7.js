const os = require("os");

const freeMom = os.freemem() / 1024 ** 3;
const totalMom = os.totalmem() / 1024 ** 3;

console.log("Free memory: ", freeMom.toFixed(2));
console.log("Total memory: ", totalMom.toFixed(2));
