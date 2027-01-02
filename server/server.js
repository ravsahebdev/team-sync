require("dotenv").config();
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/config/db");
const { initSocketServer } = require("./src/socket/socketServer");

connectDB();

const port = process.env.PORT || 4000;
const server = http.createServer(app);

initSocketServer(server);

server.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
