const express = require("express");
const movieController = require("../controllers/movie.controller");
const movieRouter = express.Router();

movieRouter.get("/getAll", movieController.getAll);
movieRouter.post("/create", movieController.create);
movieRouter.put("/update/:id", movieController.update);
movieRouter.delete("/delete/:id", movieController.delete);
module.exports = movieRouter;
