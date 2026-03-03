const http = require("node:http");

const server = http.createServer((req, res) => {
  const timestamp = new Date().toISOString();
  console.log(`${req.method} ${req.url} ${timestamp}`);

  const { pathname, searchParams } = new URL(req.url, "http://localhost:8080");

  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("Welcome. You are connected to my Node HTTP server.");
  }

  if (req.method === "GET" && pathname === "/api/joke") {
    const joke = {
      setup: "Why do programmers prefer dark mode?",
      punchline: "Because light attracts bugs.",
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(joke));
  }

  if (req.method === "GET" && pathname === "/api/rollDie") {
    let quantity = parseInt(searchParams.get("quantity"));

    if (isNaN(quantity) || quantity <= 0) {
      quantity = 1;
    }

    const rolls = [];

    for (let i = 0; i < quantity; i++) {
      const roll = Math.floor(Math.random() * 6) + 1;
      rolls.push(roll);
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ rolls }));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  return res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(8080, () => {
  console.log("Server listening on http://localhost:8080");
});
