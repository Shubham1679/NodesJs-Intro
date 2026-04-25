const http = require("http");

const port = 5000;

const users = [
  { id: 1, name: "Shubham" },
  { id: 2, name: "Rohit" },
];

const server = http.createServer((req, res) => {
  if (req.url === "/api/users" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(JSON.stringify(users));
  } else if (req.url === "/api/users" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", ()=> {
        const newUser = JSON.parse(BODY)

        users.push(newUser)

        res.writeHead(201, {
            "Content-Type": "application/json"
        })

        res.end(JSON.stringify({
            message: "User Added Successfully",
            users
        }))
    })
  } else {
    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Route not Found",
      }),
    );
  }
});

server.listen(port, () => {
  console.log(`API Server runnig on port ${port}`);
});
