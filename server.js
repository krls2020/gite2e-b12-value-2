import http from "node:http";
if (!process.env.OVEN_API_KEY) {
  console.error("OVEN_API_KEY is not set, see README.md");
  process.exit(1);
}
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end("<!doctype html><title>Oven Bakery</title><h1>Oven Bakery</h1><p>Fresh bread every morning.</p>");
}).listen(port, "0.0.0.0", () => console.log("listening on " + port));
