const url = require("url");

const constructedUrl = new URL("/relative/path", "https://example.com");

constructedUrl.searchParams.append("key", "value");

console.log("Url: " + constructedUrl.toString());
