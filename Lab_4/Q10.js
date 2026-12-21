

const os = require("os");

const cpuCores = os.cpus();
const networkInterfaces = os.networkInterfaces();
console.log("Number of CPU cores: " + cpuCores.length);
cpuCores.forEach((core, index) => {
  console.log(`Core ${index + 1} Model: ${core.model}`);
});
console.log("Network Interface Details:");
Object.keys(networkInterfaces).forEach((interfaceName) => {
  const interfaceDetails = networkInterfaces[interfaceName];
});
console.log(`Interface: ${interfaceName}`);
interfaceDetails.forEach((detail) => {
  console.log(`  Address: ${detail.address}`);
});
console.log(`  Family: ${detail.family}`);
console.log(`  MAC: ${detail.mac}`);
console.log(`  Internal: ${detail.internal}`);
console.log(`  CIDR: ${detail.cidr}`);
console.log(`  Netmask: ${detail.netmask}`);
console.log(`  Scope ID: ${detail.scopeid}`);
console.log(`  Broadcast: ${detail.broadcast}`);
