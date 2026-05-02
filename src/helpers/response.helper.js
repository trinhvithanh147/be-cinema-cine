const responseSuccess = (metaData = null, message = "OK", code = 200) => {
  if (typeof code !== "number") code = 200;
  return {
    message: message,
    code: code,
    metaData: metaData,
  };
};

const responseError = (
  message = "Internal Server Error",
  code = 500,
  stack = null,
) => {
  if (typeof code !== "number") code = 500;
  return {
    status: "error",
    message,
    code,
    stack,
  };
};
module.exports = { responseError, responseSuccess };
