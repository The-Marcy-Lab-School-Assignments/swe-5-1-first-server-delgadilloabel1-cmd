# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

When a server is “listening,” it means a Node.js process is actively waiting for incoming network requests on a specific port. The **host** identifies the machine running the server, while the **port** identifies the specific communication channel on that machine. Multiple services can run on the same host, but each must use a unique port number to avoid conflicts. **localhost** refers to the local machine (typically `127.0.0.1`), meaning the server is only accessible from that computer when we call `server.listen(8080)`.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

In `http.createServer((req, res) => { ... })`, `req` is the request object that contains information about the incoming HTTP request, and `res` is the response object used to send data back to the client. For example, `req.method` tells us the HTTP method (such as GET), and `req.url` contains the requested path and query string. On the response side, `res.writeHead(statusCode, headers)` sets the HTTP status code and response headers like `Content-Type`. The method `res.end(body)` sends the response body and closes the connection, completing the HTTP response cycle.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

Routing is the process of determining how a server responds based on the request’s HTTP method and URL path. In `node:http`, routing is implemented manually by checking `req.method` and parsing `req.url` (often using the `URL` constructor) inside the request listener. Conditional statements such as `if` and `else if` are used to match specific routes and send the correct response. It is important to use `return` after calling `res.end()` because it stops further execution and prevents errors like attempting to send multiple responses.
