const { exec } = require("child_process");

exec("node -v", (error, stdout, stderr) => {
  if (error) {
    console.error("node virsion is" + error.message);
    return;
  }
  if (stderr) {
    console.error("Command errors:", stderr);
  } else {
    console.log("Command output: ", stdout);
  }
});
