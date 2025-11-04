const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./config/db");
const path = require("path");

// ✅ Import routes
const authRoutes = require("./routes/auth");
const certificateRoutes = require("./routes/certificates");
const templateRoutes = require("./routes/templates");

const app = express();
const os = require("os");

// 🔐 Enable CORS for frontend dev origins
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://192.168.23.186:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(bodyParser.json());

// 📁 Serve static files (templates and generated PDFs)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Pakai route untuk admin login
app.use("/api/admin", authRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/templates", templateRoutes);

// 🔹 Route: Verifikasi Sertifikat
app.post("/api/verify", async (req, res) => {
  // Ubah skema verifikasi: gunakan verify_code + name + date_of_birth (YYYY-MM-DD)
  let { verify_code, name, date_of_birth } = req.body;

  // Normalisasi input
  verify_code = (verify_code || "").trim();
  name = (name || "").trim();
  date_of_birth = (date_of_birth || "").trim();

  if (!verify_code || !name || !date_of_birth) {
    return res.status(400).json({
      message: "verify_code, name, dan date_of_birth wajib diisi",
    });
  }

  try {
    // Gunakan perbandingan yang lebih toleran: nama case-insensitive, tanggal pakai DATE()
    const [rows] = await db.query(
      "SELECT * FROM certificates WHERE verify_code = ? AND LOWER(TRIM(name)) = LOWER(TRIM(?)) AND DATE(date_of_birth) = DATE(?)",
      [verify_code, name, date_of_birth]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Sertifikat tidak ditemukan" });
    }

    res.json({
      message: "Sertifikat valid",
      certificate: rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Jalankan server
const PORT = 5000;
app.listen(PORT, "0.0.0.0", () => {
  const nets = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) addresses.push(net.address);
    }
  }
  console.log(`Server berjalan di:`);
  console.log(`- http://localhost:${PORT}`);
  addresses.forEach((addr) => console.log(`- http://${addr}:${PORT}`));
});
