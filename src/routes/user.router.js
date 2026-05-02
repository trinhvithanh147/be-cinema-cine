const express = require("express");
const userController = require("../controllers/user.controller");
const uploadCloud = require("../multer/cloud.multer");
const protect = require("../middlewares/protect.middleware");
const uploadLocal = require("../multer/local.multer");

const userRouter = express.Router();

userRouter.get("/getAll", userController.getAll);
userRouter.get("/getById/:id", userController.getById);
userRouter.post("/create", userController.create);
userRouter.post("/login", userController.login);
userRouter.put("/update/:id", userController.update);
userRouter.delete("/delete/:id", userController.delete);
userRouter.post("/refresh-token", userController.refreshToken);
userRouter.patch(
  "/:id/avatar-cloud",
  protect,
  uploadCloud.single("avatar"),
  userController.uploadCloud,
);
userRouter.patch(
  "/:id/avatar-local",
  protect,
  uploadLocal.single("avatar"),
  userController.uploadLocal,
);
module.exports = userRouter;
