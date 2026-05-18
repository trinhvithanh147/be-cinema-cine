const { default: mongoose } = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    trailer: {
      type: String,
      required: true,
      trim: true,
    },
    poster: {
      // ảnh dọc
      type: String,
      required: true,
      trim: true,
    },
    banner: {
      // ảnh ngang
      type: String,
      required: true,
      trim: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    age: {
      type: String,
      enum: ["P", "K", "13", "16", "18"],
      default: "P",
      trim: true,
    },
    releaseDate: {
      // ngày khởi chiếu
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["đang chiếu", "sắp chiếu", "ngừng chiếu"],
      default: "sắp chiếu",
      trim: true,
    },
    genres: {
      type: [
        {
          type: String,
          enum: [
            "Hành Động",
            "Tình Cảm",
            "Tâm Lý",
            "Hài",
            "Kinh Dị",
            "Hoạt Hình",
            "Phiêu Lưu",
            "Khoa Học Viễn Tưởng",
            "Gia Đình",
            "Tội Phạm",
          ],
          trim: true,
        },
      ],
      default: [],
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    producers: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
    },
    directors: {
      // đạo diễn
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
    },
    actors: {
      // diễn viên
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Movie", movieSchema);
