import express from "express";
import movieRoutes from "./routes/movieRoutes.js";

const app = express();

app.use(express.json());

const logger = (req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
};

const apiKey = (req, res, next) => {
  const key = req.query.key;

  if (key === "12345") {
    next();
  } else {
    res.status(403).json({ error: "API Key inválida" });
  }
};

app.use(logger);
app.use("/api", apiKey, movieRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});