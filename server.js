const express = require("express");
const PORT = 1800;

const path = require("path");
const homeRouter = require("./router/homeRouter");
const userRouter = require("./router/userRouter");

const server = express();

server.use(express.urlencoded({ extended: true }));
server.use(express.json());

server.set("view engine", "ejs");
server.set("views", "view");

server.use(express.static(path.join(__dirname, "public")));
// console.log(path.join(__dirname, "public"))



server.use(homeRouter)
server.use(userRouter)
server.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});
