const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const multer = require("multer");

// Создаем папки для постов и товаров
const POSTS_UPLOAD_DIR = path.join(__dirname, "..", "public", "uploads", "posts");
const PRODUCTS_UPLOAD_DIR = path.join(__dirname, "..", "public", "uploads", "products");
fs.mkdirSync(POSTS_UPLOAD_DIR, { recursive: true });
fs.mkdirSync(PRODUCTS_UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Если роут товара - шлем в products, иначе в posts
    const isProduct = req.path.includes("product");
    cb(null, isProduct ? PRODUCTS_UPLOAD_DIR : POSTS_UPLOAD_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().slice(1);
    const base = path.basename(file.originalname, path.extname(file.originalname)).replace(/[^\w.\-]+/g, "_").slice(0, 40) || "img";
    const uniq = crypto.randomBytes(4).toString("hex");
    cb(null, `${base}_${uniq}.${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().slice(1);
    if (!["png", "jpg", "jpeg", "gif", "webp"].includes(ext)) {
      return cb(new Error("Разрешены только png, jpg, jpeg, gif, webp"));
    }
    cb(null, true);
  },
});

module.exports = { upload, POSTS_UPLOAD_DIR, PRODUCTS_UPLOAD_DIR };