const express = require("express");
const userRouter = require("./user.router");
const movieRouter = require("./movie.router");
const rootRouter = express.Router();

rootRouter.use("/users", userRouter);
rootRouter.use("/movies", movieRouter);
module.exports = rootRouter;
