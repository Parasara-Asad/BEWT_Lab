
const path = require('path');

const file = __filename;

const dirName = path.dirname(file);
const fileName = path.basename(file);
const extName = path.extname(file);

console.log("DirName: ", dirName);
console.log("fileName: ", fileName);
console.log("extName: ", extName);
