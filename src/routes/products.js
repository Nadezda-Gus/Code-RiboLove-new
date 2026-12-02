const express = require("express");
const admin = require("firebase-admin");
const { getDb } = require("../db");
const { upload } = require("../upload");
const { requireAuth } = require("../auth");
const router = express.Router();

router.post("/api/products/add", requireAuth, upload.single("image"), async (req, res) => {
  const db = getDb();
  if (!db) return res.status(503).json({ error: "Database unavailable" });

  const { name, price, description } = req.body;
  if (!name || !price) return res.status(400).json({ error: "Нужно название и цена" });

  let imageUrl = "";
  if (req.file) {
    imageUrl = `/static/uploads/products/${req.file.filename}`;
  }

  try {
    await db.collection("products").add({
      name,
      price: Number(price),
      description: description || "",
      image_url: imageUrl,
      authorId: req.session.user.uid,
      authorName: req.session.user.displayName,
      created_at: admin.firestore.FieldValue.serverTimestamp(),
    });
    res.status(201).json({ status: "success" });
  } catch (e) {
    res.status(500).json({ error: "Ошибка добавления" });
  }
});

module.exports = router;