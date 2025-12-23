const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const userRouter = require("./routes/user.route");
const carRouter = require("./routes/car.route");
const customerRouter = require("./routes/customer.route");



const setupSwagger = require("./swagger/swagger");
const cors = require("cors");
dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

app.use("/api", carRouter);
app.use("/api", customerRouter);
app.use("/api", userRouter);

setupSwagger(app);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
