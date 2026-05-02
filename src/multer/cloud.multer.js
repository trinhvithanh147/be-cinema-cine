const multer = require("multer");

// multer.memoryStorage(): lưu tạm file upload vào RAM dưới dạng buffer.
// Sau đó mình dùng buffer này để upload lên Cloudinary.
// Khi request/API kết thúc, buffer không còn được giữ bởi multer nữa và RAM sẽ được Node.js giải phóng dần.
const uploadCloud = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
});
module.exports = uploadCloud;
