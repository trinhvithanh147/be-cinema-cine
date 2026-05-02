const jwt = require("jsonwebtoken");
const {
  BadRequestException,
  UnauthorizedError,
} = require("../helpers/error.helper");

const userModel = require("../models/user.model");
const { ACCESS_TOKEN_SECRET } = require("../constant/app.constant");

const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new BadRequestException(
        "Vui lòng cung cấp accessToken chính xác để sử dụng",
      );
    }
    const accessToken = authorization.split(" ")[1];
    const decode = jwt.verify(accessToken, ACCESS_TOKEN_SECRET);
    const user = await userModel.findById(decode.id);
    if (!user) {
      throw new UnauthorizedError("User không tồn tại");
    }
    req.user = user;

    next();
  } catch (err) {
    next(err);
  }
};
module.exports = protect;
