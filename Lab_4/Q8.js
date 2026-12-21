
const os = require('os');

const currentUser = os.userInfo();


console.log("Username       :" + currentUser.username);
console.log("User ID (UID)  :" + currentUser.uid);
console.log("Group ID (GID) :" + currentUser.gid);
console.log("Home Directory :" + currentUser.homedir);
console.log("Default Shell  :" + currentUser.shell);
