const { responseSuccess } = require("../helpers/response.helper");
const movieService = require("../services/movie.service");

const movieController = {
  getAll: async (req, res, next) => {
    try {
      const data = await movieService.getAll();
      const response = responseSuccess(data, "Lấy tất cả movie thành công");
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    const newMovie = req.body;
    try {
      const data = await movieService.create(newMovie);
      const response = responseSuccess(data, "Lấy tất cả movie thành công");
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  update: async (req, res, next) => {
    try {
      const data = await movieService.update(req);
      const response = responseSuccess(data, "Lấy tất cả movie thành công");
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
  delete: async (req, res, next) => {
    try {
      const data = await movieService.delete(req);
      const response = responseSuccess(data, "Lấy tất cả movie thành công");
      res.status(response.code).json(response);
    } catch (err) {
      next(err);
    }
  },
};
module.exports = movieController;
