exports.asyccHandler = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res);
    } catch (error) {
      // console.log("From as async handler");
      next(error);
    }
  };
};
