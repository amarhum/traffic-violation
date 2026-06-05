require("dotenv").config();

const http =
  require("http");

const app =
  require("./src/app");

const {
  initSocket
} = require(
  "./src/websocket/socket"
);

const PORT =
  process.env.PORT || 3000;

const server =
  http.createServer(app);

const io =
  initSocket(server);

server.listen(
  PORT,
  () => {

    console.log(
      `Server running on ${PORT}`
    );
  }
);