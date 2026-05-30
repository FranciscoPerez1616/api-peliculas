import express from "express";
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import verifyToken from "./middlewares/authMiddleware.js";

const app = express();

app.use(express.json());

// ===== LOGGER =====
const logger = (req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
};

app.use(logger);

// ===== RUTAS =====
app.use("/auth", authRoutes);

// proteger API con token
app.use("/api", verifyToken, movieRoutes);

// ===== SERVIDOR =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});