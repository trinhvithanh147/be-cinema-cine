const jwt = require("jsonwebtoken");
const multer = require("multer");
const { responseError } = require("./response.helper");
const handleError = (err, req, res, next) => {
  if (err instanceof jwt.TokenExpiredError) {
    err.code = 403;
    err.message = "Token hết hạn";
  } else if (err instanceof jwt.JsonWebTokenError) {
    err.code = 401;
    err.message = "Token không hợp lệ";
  } else if (err instanceof multer.MulterError) {
    err.code = 400;
    err.message = "Sai format hoặc sai dữ liệu";
  }
  const code = err.code || 500;
  const message = err.message || "Lỗi server";
  const response = responseError(message, code, err.stack);
  return res.status(code).json(response);
};

/**
 * - Thiếu email/password
- Email sai định dạng
- Upload file sai field
- Dữ liệu gửi lên không hợp lệ
- Body request thiếu dữ liệu bắt buộc
 */
class BadRequestException extends Error {
  constructor(message = "BadRequestException") {
    super(message);
    this.code = 400;
  }
}

class ForbiddenException extends Error {
  constructor(message = "ForbiddenException") {
    super(message);
    this.code = 403; // Đã đăng nhập nhưng không có quyền
  }
}

class UnauthorizedError extends Error {
  constructor(message = "UnauthorizedError") {
    super(message);
    this.code = 401; // Chưa đăng nhập // token sai
  }
}
class ConflictException extends Error {
  constructor(message = "ConflictException") {
    super(message);
    this.code = 409; // dữ liệu bị trùng // xung đột
  }
}

module.exports = {
  handleError,
  BadRequestException,
  ForbiddenException,
  UnauthorizedError,
  ConflictException,
};
