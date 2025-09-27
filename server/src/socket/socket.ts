import { Server as SocketIOServer } from "socket.io";
import { Server as HttpServer } from "http";
export const setupSocket = (server: HttpServer) => {
  const io = new SocketIOServer(server, {
    cors: {
      origin: "*",
      credentials: true,
    },
  });
  return io;
};
