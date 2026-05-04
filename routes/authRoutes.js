import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

const SECRET = "mi_secreto";

// LOGIN
router.post("/login", (req, res) => {
  const { user, password } = req.body;

  // usuario falso (puedes cambiarlo)
  if (user === "admin" && password === "1234") {
    const token = jwt.sign({ user }, SECRET, { expiresIn: "1h" });

    res.json({ token });
  } else {
    res.status(401).json({ error: "Credenciales incorrectas" });
  }
});

export default router;