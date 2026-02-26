const express = require("express");
const cors = require("cors");
const path = require("path");

// Importera routes
const electricityRoutes = require("./routes/electricity.routes");
const smhiRoutes = require("./routes/smhi.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API-routes
app.use("/api/electricity", electricityRoutes);
app.use("/api", smhiRoutes);

// Root-endpoint
app.get("/", (req, res) => {
  res.json({
    message: "API is running. Use /api/electricity or /api/smhi-forecast"
  });
});

// Starta servern
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
