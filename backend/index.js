const app = require("./src/app");
require("dotenv").config();
const chalk = require("chalk");
const { dtatbaseConnection } = require("./src/database/db");

const port = process.env.PORT || 3000;

dtatbaseConnection()
  .then(() => {
    app.listen(port, () => {
      console.log(
        chalk.black.bgYellow(`Example app listening on port ${port}`)
      );
    });
  })
  .catch((err) => {
    console.log(chalk.bgRed("Database Connection Faield!! from index.js", err));
  });
