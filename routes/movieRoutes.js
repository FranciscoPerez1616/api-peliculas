import express from "express";
import service from "../services/movieService.js";

const router = express.Router();

router.get('/peliculas', async (req, res) => {
  const data = await service.getAll();
  res.json(data);
});

router.get('/peliculas/:id', async (req, res) => {
  const data = await service.getById(req.params.id);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json(data);
});

router.post('/peliculas', async (req, res) => {
  const data = await service.create(req.body);
  res.json(data);
});

router.put('/peliculas/:id', async (req, res) => {
  const data = await service.update(req.params.id, req.body);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json(data);
});

router.delete('/peliculas/:id', async (req, res) => {
  const data = await service.remove(req.params.id);
  if (!data) return res.status(404).json({ error: 'No encontrada' });
  res.json({ mensaje: 'Eliminada' });
});

export default router;