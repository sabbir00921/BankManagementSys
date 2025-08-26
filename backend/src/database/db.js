const chalk = require("chalk");
const mongoose = require("mongoose");

exports.dtatbaseConnection = async () => {
  try {
    const dbConnect = await mongoose
      .connect(process.env.MONGODB_URL)
      .then(() => {
        console.log(chalk.bgBlue("Database Connection succesfull"));
      });
  } catch (error) {
    console.log(chalk.bgBlue("Database Connection Faield!!", error));
  }
};
