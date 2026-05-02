const mongoose = require("mongoose");
const { MONGO_URL } = require("../constant/app.constant");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Kết nối MongoDB thành công");
  } catch (err) {
    console.log("Kết nối MongoDB thất bại", err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
