const express = require("express");
const { asyccHandler } = require("./utils/asyncHandler");
const apiResponse = require("./utils/apiResponse");
const { globalErrorHandler } = require("./helper/globalErrorHandler");
const { customError } = require("./helper/customError");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes  define
app.get(
  "/",
  asyccHandler((req, res) => {
    if (true) {
      apiResponse.sendSuccess(res, 200, "Done all");
    } else {
      throw new customError(400, "Data fetch faield");
    }
  })
);

// global error handleing, Should be at the last
app.use(globalErrorHandler);
module.exports = app;
