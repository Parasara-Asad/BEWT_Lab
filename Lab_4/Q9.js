
const os = require("os");

const uptimeInSeconds = os.uptime();
const uptimeInHours = uptimeInSeconds / 3600;

console.log("Uptime (seconds): " + uptimeInSeconds);
console.log("Uptime (hours): " + uptimeInHours);