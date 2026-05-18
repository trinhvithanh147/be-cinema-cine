const { BadRequestException } = require("../helpers/error.helper");
const movieModel = require("../models/movie.model");

const movieService = {
  getAll: async () => {
    const data = await movieModel.find();
    return data;
  },

  create: async (newMovie) => {
    const {
      name,
      slug,
      description,
      trailer,
      poster,
      banner,
      duration,
      age,
      releaseDate,
      status,
      genres,
      country,
      producers,
      directors,
      actors,
      rating,
    } = newMovie;
    const existedMovie = await movieModel.findOne({
      slug: slug,
    });
    if (existedMovie) {
      throw new BadRequestException("Phim này đã tồn tại");
    }
    const movie = await movieModel.create(newMovie);
    return movie;
  },
  update: async (req) => {
    const id = req.params.id;
    const newMovie = req.body;
    const updateMovie = await movieModel.updateOne(
      { _id: id },
      { ...newMovie },
    );
    if (updateMovie.matchedCount == 0) {
      throw new BadRequestException("Phim không tồn tại để cập nhật");
    }
    return updateMovie;
  },
  delete: async (req) => {
    const id = req.params.id;
    const deleteMovie = await movieModel.deleteOne({
      _id: id,
    });
    if (deleteMovie.deletedCount == 0) {
      throw new BadRequestException("Phim không tồn tại để xóa");
    }
  },
};
module.exports = movieService;
