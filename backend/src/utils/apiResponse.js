class apiResponse {
  constructor(message, statusCode, data) {
    this.message = message;
    this.statusCode = statusCode;
    this.status = statusCode >= 200 && statusCode < 300 ? "ok" : "Error";
    this.data = data;
  }
  static sendSuccess(res, statusCode, message, data) {
    res.status(statusCode).json(new apiResponse(message, statusCode, data));
  }
}

module.exports = apiResponse;
