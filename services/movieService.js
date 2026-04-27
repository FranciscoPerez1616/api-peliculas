import Movie from "../models/movie.js";

const getAll = () => Movie.findAll();

const getById = (id) => Movie.findByPk(id);

const create = (data) => Movie.create(data);

const update = async (id, data) => {
  const movie = await Movie.findByPk(id);
  if (!movie) return null;
  return movie.update(data);
};

const remove = async (id) => {
  const movie = await Movie.findByPk(id);
  if (!movie) return null;
  await movie.destroy();
  return true;
};

export default { getAll, getById, create, update, remove };