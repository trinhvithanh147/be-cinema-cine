const { responseSuccess } = require("../helpers/response.helper");
const userService = require("../services/user.service");

const userController = {
  getAll: async (req, res, next) => {
    try {
      const data = await userService.getAll();
      const response = responseSuccess(data, "Lấy tất cả user thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  getById: async (req, res, next) => {
    try {
      const data = await userService.getById(req);
      const response = responseSuccess(data, "Lấy user id thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  create: async (req, res, next) => {
    const newUser = req.body;
    try {
      const data = await userService.create(newUser);
      const response = responseSuccess(data, "Tạo user thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  login: async (req, res, next) => {
    try {
      const data = await userService.login(req);
      const response = responseSuccess(data, "Đăng nhập thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  update: async (req, res, next) => {
    try {
      const data = await userService.update(req);
      const response = responseSuccess(data, "Cập nhật user thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  delete: async (req, res, next) => {
    try {
      const data = await userService.delete(req);
      const response = responseSuccess(data, "Xóa user thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  refreshToken: async (req, res, next) => {
    try {
      const data = await userService.refreshToken(req.body);
      const response = responseSuccess(data, "Refresh token thành công", 200);
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  uploadCloud: async (req, res, next) => {
    try {
      const data = await userService.uploadCloud(req);
      const response = responseSuccess(
        data,
        "UpLoad hình ảnh lên Cloud thành công",
        200,
      );
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  uploadLocal: async (req, res, next) => {
    try {
      const data = await userService.uploadLocal(req);
      const response = responseSuccess(
        data,
        "UpLoad hình ảnh lên Local thành công",
        200,
      );
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
};
module.exports = userController;
