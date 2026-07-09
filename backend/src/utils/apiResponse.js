export const sendResponse = (res, {
  statusCode = 200,
  success = true,
  message = "",
  data = null
}) => {
  return res.status(statusCode).json({
    success,
    message,
    data
  });
};

export const sendError = (res, {
  statusCode = 500,
  message = "Something went wrong",
  errors = null
}) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};
