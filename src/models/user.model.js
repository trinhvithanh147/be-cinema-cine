const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  full_name: { type: String, required: true },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  avatar: {
    url: { type: String, default: "" },
    public_id: { type: String, default: "" },
  },

  refreshToken: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("User", userSchema);
