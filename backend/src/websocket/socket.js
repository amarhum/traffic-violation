const { Server } =
  require("socket.io");

function initSocket(server) {

  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on(
    "connection",
    socket => {

      console.log(
        "client connected"
      );

      socket.on(
        "disconnect",
        () => {

          console.log(
            "client disconnected"
          );
        }
      );
    }
  );

  return io;
}

module.exports = {
  initSocket,
};