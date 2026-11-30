const { createServer } = require("node:http");
const next = require("next");

const app = next({ dev: false });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = createServer((request, response) => {
      response.setHeader("X-AMAFH-Release", process.env.AMAFH_RELEASE || "local");
      return handle(request, response);
    });
    // Passenger hooks into listen(); a numeric port is used for ordinary Node hosting.
    const port = Number.parseInt(process.env.PORT || "3000", 10);
    if (!Number.isInteger(port) || port < 1 || port > 65535)
      throw new Error("Invalid application port.");
    server.listen(port, process.env.HOSTNAME || "127.0.0.1");
  })
  .catch((error) => {
    console.error("Application startup failed.", error);
    process.exit(1);
  });
