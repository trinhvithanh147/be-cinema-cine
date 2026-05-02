const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./src/configs/mongoose.config");
const { PORT } = require("./src/constant/app.constant");
const { handleError } = require("./src/helpers/error.helper");
const rootRouter = require("./src/routes/root.router");

app.use(express.json());
app.use(cors());

connectDB();

app.use("/", rootRouter);

app.use(handleError);
app.listen(PORT, () => {
  console.log("Server at http://localhost:3000");
});
