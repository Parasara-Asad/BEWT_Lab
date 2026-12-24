const url = require("url");

const sampleUrl = "https://example.com:8080/api/users?role=admin&active=true";

const newUrl = new URL(sampleUrl);

console.log("Host: " + newUrl.host);
console.log("Protocol: " + newUrl.protocol);
console.log("Pathname: " + newUrl.pathname);
console.log("Search Params: " + newUrl.searchParams);
