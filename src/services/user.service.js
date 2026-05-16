const jwt = require("jsonwebtoken");
const {
  ConflictException,
  BadRequestException,
  UnauthorizedError,
} = require("../helpers/error.helper");
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const cloudinary = require("../configs/cloudinary.config");
const {
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_EXPIRED,
  REFRESH_TOKEN_SECRET,
  REFRESH_TOKEN_EXPIRED,
} = require("../constant/app.constant");

const userService = {
  getAll: async () => {
    const data = await userModel.find();
    return data;
  },
  getById: async (req) => {
    const id = req.params.id;
    if (!id)
      throw new BadRequestException("Vui lòng nhập id user muốn tìm kiếm");
    const data = await userModel.findById({ _id: id });
    if (!data) throw new BadRequestException("User không tồn tại");
    return data;
  },
  create: async (newUser) => {
    const { email, password, full_name } = newUser;
    const exsiting = await userModel.findOne({ email });
    if (exsiting) throw new ConflictException("Email đã tồn tại");
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      ...newUser,
      password: hashPassword,
    });
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const accessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRED,
    });
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, {
      expiresIn: REFRESH_TOKEN_EXPIRED,
    });
    user.refreshToken = refreshToken;
    await user.save();

    const userObj = user.toObject();
    delete userObj.password;
    delete userObj.refreshToken;
    return {
      userObj,
      accessToken,
      refreshToken,
    };
  },
  login: async (req) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({
      email: email,
    });
    if (!user) {
      throw new BadRequestException("Email không tồn tại");
    }
    const comfirmPassword = await bcrypt.compare(password, user.password);
    if (!comfirmPassword) {
      throw new BadRequestException("Bạn đã nhập sai mật khẩu");
    }
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const accessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRED,
    });
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, {
      expiresIn: REFRESH_TOKEN_EXPIRED,
    });
    user.refreshToken = refreshToken;
    await user.save();
    const userObject = user.toObject();
    delete userObject.password;
    delete userObject.refreshToken;

    return {
      userObject,
      accessToken,
      refreshToken,
    };
  },
  update: async (req) => {
    const id = req.params.id;
    const data = req.body;
    if (!id)
      throw new BadRequestException("Vui lòng nhập id user muốn cập nhật");
    const updateUser = {
      full_name: data.full_name,
      email: data.email,
    };
    if (data.password) {
      updateUser.password = await bcrypt.hash(data.password, 10);
    }
    const updateData = await userModel.updateOne(
      {
        _id: id,
      },
      {
        ...updateUser,
      },
    );
    if (updateData.matchedCount === 0)
      throw new BadRequestException("User không tồn tại");
    return updateData;
  },
  delete: async (req) => {
    const id = req.params.id;
    if (!id) throw new BadRequestException("Vui lòng cung cấp id để xóa");
    const deleteUser = await userModel.deleteOne({
      _id: id,
    });
    if (deleteUser.deletedCount === 0)
      throw new BadRequestException("User không tồn tại");
    return deleteUser;
  },
  refreshToken: async (body) => {
    const { refreshToken } = body;
    if (!refreshToken)
      throw new BadRequestException("Vui lòng cung cấp refreshToken");
    const decode = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    const user = await userModel.findById(decode.id);
    if (!user) {
      throw new UnauthorizedError("User không tồn tại");
    }
    if (user.refreshToken !== refreshToken) {
      throw new UnauthorizedError("Refresh không hợp lệ");
    }
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const newAccessToken = jwt.sign(payload, ACCESS_TOKEN_SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRED,
    });
    return {
      accessToken: newAccessToken,
    };
  },
  uploadCloud: async (req) => {
    const file = req.file;
    const id = req.params.id;
    const userId = req.user._id;

    if (!file) {
      throw new BadRequestException(
        "Vui lòng gửi hình ảnh thông qua key(form-data)",
      );
    }
    if (!id) {
      throw new BadRequestException("Thiếu id user cần cập nhật avatar");
    }
    if (!file.mimetype.startsWith("image/"))
      throw new BadRequestException("File tải lên phải là hình ảnh");
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: `nuoc-hoa/users/${id}/avatar` },
          (err, result) => {
            if (err) return reject(err);
            resolve(result);
          },
        )
        .end(file.buffer);
    });
    console.log(uploadResult);
    await userModel.updateOne(
      { _id: id },
      {
        avatar: {
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
        },
      },
    );
    return {
      folder: uploadResult.asset_folder,
      filename: uploadResult.original_filename,
      imgURL: uploadResult.secure_url,
    };
  },
  uploadLocal: async (req) => {
    const file = req.file;
    console.log(file);
    const id = req.params.id;
    const userId = req.user._id;
    if (!file) {
      throw new BadRequestException(
        "Vui lòng gửi hình ảnh thông qua key(form-data)",
      );
    }
    if (!id) {
      throw new BadRequestException("Thiếu id user cần cập nhật avatar");
    }
    if (!file.mimetype.startsWith("image/")) {
      throw new BadRequestException("File tải lên là hình ảnh");
    }

    await userModel.updateOne(
      {
        _id: id,
      },
      {
        avatar: {
          url: `/images/${file.filename}`,
          public_id: "",
        },
      },
    );
    return {
      folder: "images",
      filename: file.filename,
      imgURL: `images/${file.filename}`,
    };
  },
};

module.exports = userService;
