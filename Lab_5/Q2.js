const { spawn } = require("child_process");

const ls = spawn("cmd.exe", ["/c", "dir"]);

ls.stdout.on("data", (data) => {
  console.log(`stdout: ${data}`);
});

ls.stderr.on("data", (data) => {
  console.error(`stderr: ${data}`);
});

ls.on("close", (code) => {
  console.log(`Process exited with code: ${code}`);
});